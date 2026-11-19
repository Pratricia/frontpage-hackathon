#!/usr/bin/env node
/**
 * 头版 FrontPage · 事实层：调 zhihu_search 抓每条规则的依据，写入 js/data/facts.js
 *
 * 用法：
 *   node scripts/fetch-facts.mjs                  # 只抓还没有事实的规则
 *   node scripts/fetch-facts.mjs --force          # 全部重抓
 *   node scripts/fetch-facts.mjs --only=ID-01,SA-02
 *   node scripts/fetch-facts.mjs --count=8        # 每条规则取几条（1–10）
 *
 * 密钥：ZHIHU_ACCESS_SECRET 环境变量，或项目根目录 .env 文件
 */

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const RULES_FILE = path.join(ROOT, "js", "data", "rules.js");
const FACTS_FILE = path.join(ROOT, "js", "data", "facts.js");
const API = process.env.FP_API_BASE || "https://developer.zhihu.com/api/v1/content/zhihu_search";
const MIN_GAP_MS = 320;

/* ---------------- 参数 ---------------- */

function parseArgs(argv) {
  const out = { force: false, only: null, count: 8, countriesOnly: false };
  argv.slice(2).forEach((arg) => {
    if (arg === "--force") out.force = true;
    else if (arg === "--countries-only") out.countriesOnly = true;
    else if (arg.startsWith("--only=")) {
      out.only = arg
        .slice(7)
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    } else if (arg.startsWith("--count=")) {
      const n = Number(arg.slice(8));
      if (Number.isFinite(n) && n >= 1 && n <= 10) out.count = Math.floor(n);
    } else if (arg === "--help" || arg === "-h") {
      console.log(
        [
          "用法：node scripts/fetch-facts.mjs [--force] [--only=ID-01,SA-02] [--count=8] [--countries-only]",
          "",
          "密钥：环境变量 ZHIHU_ACCESS_SECRET，或项目根目录 .env 中的同名键。",
        ].join("\n")
      );
      process.exit(0);
    }
  });
  return out;
}

/* ---------------- 密钥 ---------------- */

/* .env 可放在 frontpage/ 或项目根 zhihu-s3/；后者不会被静态服务器读到 */
function envFiles() {
  return [path.join(ROOT, ".env"), path.resolve(ROOT, "..", ".env")];
}

function readDotEnv() {
  const out = {};
  for (const file of envFiles()) {
    if (!existsSync(file)) continue;
    readFileSync(file, "utf8")
      .split(/\r?\n/)
      .forEach((line) => {
        const m = line.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*)\s*$/);
        if (!m) return;
        let v = m[2].trim();
        if (
          (v.startsWith('"') && v.endsWith('"')) ||
          (v.startsWith("'") && v.endsWith("'"))
        ) {
          v = v.slice(1, -1);
        }
        if (!(m[1] in out)) out[m[1]] = v;
      });
  }
  return out;
}

function resolveSecret() {
  if (process.env.ZHIHU_ACCESS_SECRET && process.env.ZHIHU_ACCESS_SECRET.trim()) {
    return process.env.ZHIHU_ACCESS_SECRET.trim();
  }
  const env = readDotEnv();
  if (env.ZHIHU_ACCESS_SECRET && env.ZHIHU_ACCESS_SECRET.trim()) {
    return env.ZHIHU_ACCESS_SECRET.trim();
  }
  return "";
}

/* ---------------- 规则与事实 ---------------- */

function loadRules() {
  const AUTO = path.join(ROOT, "js", "data", "rules-auto.js");
  const code =
    readFileSync(RULES_FILE, "utf8") +
    (existsSync(AUTO) ? "\n" + readFileSync(AUTO, "utf8") : "");
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox, { filename: RULES_FILE });
  const rules = sandbox.window.FP_RULES;
  if (!Array.isArray(rules) || !rules.length) {
    throw new Error("没有从 js/data/rules.js 读到 FP_RULES");
  }
  return rules;
}

function loadCountries() {
  const code = readFileSync(RULES_FILE, "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox, { filename: RULES_FILE });
  return sandbox.window.FP_COUNTRIES || {};
}

function loadFacts() {
  if (!existsSync(FACTS_FILE)) return { meta: {}, rules: {} };
  try {
    const code = readFileSync(FACTS_FILE, "utf8");
    const sandbox = { window: {} };
    vm.runInNewContext(code, sandbox, { filename: FACTS_FILE });
    const facts = sandbox.window.FP_FACTS;
    if (!facts || typeof facts !== "object" || !facts.rules) {
      return { meta: {}, rules: {} };
    }
    return facts;
  } catch (err) {
    console.warn("现有 facts.js 解析失败，将重写：" + err.message);
    return { meta: {}, rules: {} };
  }
}

/* ---------------- 清洗 ---------------- */

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function plain(text) {
  return String(text || "")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function clip(text, n) {
  const s = plain(text);
  return s.length > n ? s.slice(0, n) + "…" : s;
}

/* 去掉溯源 UTM，只保留可点开的正文链接；非知乎域名一律丢弃 */
function cleanUrl(raw) {
  try {
    const url = new URL(raw);
    if (!/(^|\.)zhihu\.com$/.test(url.hostname)) return "";
    ["utm_medium", "utm_source", "utm_campaign", "utm_term", "utm_content"].forEach(
      (k) => url.searchParams.delete(k)
    );
    return url.toString();
  } catch (err) {
    return "";
  }
}

function normalizeItem(item) {
  const url = cleanUrl(item.Url);
  const title = plain(item.Title);
  if (!url || !title) return null;
  return {
    title: clip(title, 80),
    url,
    excerpt: clip(item.ContentText, 120),
    author: clip(item.AuthorName, 24),
    voteup: Number(item.VoteUpCount) || 0,
    comments: Number(item.CommentCount) || 0,
    type: String(item.ContentType || ""),
    publishedAt: Number(item.EditTime) || 0,
  };
}

/* ---------------- 调接口 ---------------- */

async function search(secret, rule, count) {
  return searchQuery(secret, rule.query || rule.keywords.join(" "), count);
}

async function searchQuery(secret, query, count) {
  const url = new URL(API);
  url.searchParams.set("Query", query);
  url.searchParams.set("Count", String(count));

  const res = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: "Bearer " + secret,
      "X-Request-Timestamp": String(Math.floor(Date.now() / 1000)),
      "Content-Type": "application/json",
    },
  });

  const text = await res.text();
  let body = null;
  try {
    body = JSON.parse(text);
  } catch (err) {
    throw new Error("响应不是 JSON（HTTP " + res.status + "）：" + text.slice(0, 120));
  }

  if (!res.ok) {
    throw new Error("HTTP " + res.status + " · " + (body.Message || "请求失败"));
  }
  if (body.Code !== 0) {
    const hint =
      body.Code === 20001
        ? "（鉴权失败：检查 Access Secret 是否正确、是否已失效）"
        : body.Code === 30001
        ? "（触发频率限制：等一会儿再跑，已抓到的结果会保留）"
        : "";
    throw new Error("业务错误 " + body.Code + " " + (body.Message || "") + hint);
  }

  const data = body.Data || {};
  return (data.Items || []).map(normalizeItem).filter(Boolean);
}

/* ---------------- 写盘 ---------------- */

const TABOO_TERMS = [
  "禁忌", "忌讳", "冒犯", "失礼", "不礼貌", "不尊重", "反感", "讨厌", "礼仪", "习俗", "底线",
  "rude", "taboo", "offend", "disrespect", "etiquette", "insult",
];

/* 市场级结果：按“讲的是不是禁忌/冒犯”排序，而不是按赞同数 */
function tabooScore(it) {
  const text = (it.title || "") + " " + (it.excerpt || "");
  let n = 0;
  TABOO_TERMS.forEach((t) => {
    if (text.indexOf(t) >= 0) n++;
  });
  return n;
}

function rankTaboo(items) {
  const seen = new Set();
  const out = [];
  items.forEach((it) => {
    if (!it || seen.has(it.url)) return;
    seen.add(it.url);
    out.push(it);
  });
  out.sort((a, b) => {
    const sa = tabooScore(a);
    const sb = tabooScore(b);
    if (sa !== sb) return sb - sa;
    return (b.voteup || 0) - (a.voteup || 0);
  });
  return out;
}

function writeFacts(facts) {
  const countries = facts.countries || {};
  const payload = {
    meta: {
      ...facts.meta,
      source: "zhihu_search",
      api: API,
      note: "由 scripts/fetch-facts.mjs 生成；只含公开内容与链接，不含任何密钥。",
      updatedAt: new Date().toISOString(),
      ruleCount: Object.keys(facts.rules).length,
      itemCount: Object.values(facts.rules).reduce((n, list) => n + list.length, 0),
      countryItemCount: Object.values(countries).reduce((n, list) => n + list.length, 0),
    },
    rules: facts.rules,
    countries,
  };
  const out =
    "/* 头版 FrontPage · 事实层缓存（自动生成，勿手改）\n" +
    " * 来源：知乎开放平台 zhihu_search\n" +
    " * 生成时间：" + payload.meta.updatedAt + "\n" +
    " * 重新生成：node scripts/fetch-facts.mjs --force\n" +
    " */\n" +
    "window.FP_FACTS = " +
    JSON.stringify(payload, null, 2) +
    ";\n";
  writeFileSync(FACTS_FILE, out, "utf8");
}

/* ---------------- 主流程 ---------------- */

async function main() {
  const args = parseArgs(process.argv);
  const secret = resolveSecret();

  if (!secret) {
    console.error(
      [
        "缺少 Access Secret。两种放法（都不要提交到仓库）：",
        "  1) 环境变量：  ZHIHU_ACCESS_SECRET=xxx  node scripts/fetch-facts.mjs",
        "  2) 项目根目录建 .env，写入一行：ZHIHU_ACCESS_SECRET=xxx",
        "",
        "Access Secret 在 https://developer.zhihu.com/profile 申请。",
      ].join("\n")
    );
    process.exit(2);
  }

  const rules = args.countriesOnly ? [] : loadRules().filter((r) => !args.only || args.only.includes(r.id));
  if (!rules.length && !args.countriesOnly) {
    console.error("没有匹配的规则（检查 --only 的规则 ID）");
    process.exit(2);
  }

  const countries = loadCountries();
  const facts = loadFacts();
  facts.rules = facts.rules || {};
  facts.countries = facts.countries || {};

  const todo = rules.filter((r) => args.force || !facts.rules[r.id] || !facts.rules[r.id].length);
  const todoCountries =
    !args.only || args.force
      ? Object.keys(countries).filter(
          (code) => args.force || !(facts.countries[code] && facts.countries[code].length)
        )
      : [];
  if (!todo.length && !todoCountries.length) {
    console.log("所有规则与市场级参考都已有缓存。要重抓请加 --force。");
    return;
  }

  /* 市场级：不绑定某条规则，凡是当地禁忌/反感/失礼的内容都收进来 */
  for (let i = 0; i < todoCountries.length; i++) {
    const code = todoCountries[i];
    const country = countries[code] || {};
    const queries = country.queries || [];
    if (!queries.length) continue;
    const label = "[市场 " + (i + 1) + "/" + todoCountries.length + "] " + code + " " + (country.name || "");
    const pool = [];
    let broke = false;
    for (let q = 0; q < queries.length; q++) {
      try {
        const items = await searchQuery(secret, queries[q], 20);
        pool.push.apply(pool, items);
      } catch (err) {
        console.error(label + " ✕ " + err.message);
        if (/鉴权失败|频率限制/.test(err.message)) {
          broke = true;
          break;
        }
      }
      await sleep(MIN_GAP_MS);
    }
    const ranked = rankTaboo(pool).slice(0, 24);
    if (ranked.length) {
      facts.countries[code] = ranked;
      writeFacts(facts);
      console.log(label + " → " + ranked.length + " 条当地参考");
    } else {
      console.error(label + " ✕ 没有可用结果");
    }
    if (broke) {
      console.error("停止：后面的市场与规则不再请求。已抓到的结果已保存。");
      break;
    }
  }

  if (todo.length) {
    console.log(
      "开始抓取 " + todo.length + " 条规则（每条取 " + args.count + " 条，间隔 " + MIN_GAP_MS + "ms）"
    );
  }

  let ok = 0;
  let failed = 0;

  for (let i = 0; i < todo.length; i++) {
    const rule = todo[i];
    const label = "[" + (i + 1) + "/" + todo.length + "] " + rule.id + " " + rule.title;
    try {
      const items = await search(secret, rule, args.count);
      facts.rules[rule.id] = items;
      ok++;
      console.log(
        label + " → " + items.length + " 条" + (items.length ? "" : "（空结果，已如实记录）")
      );
      writeFacts(facts);
    } catch (err) {
      failed++;
      console.error(label + " ✗ " + err.message);
      /* 鉴权失败与频率限制都不值得继续打 */
      if (/鉴权失败|频率限制/.test(err.message)) {
        console.error("停止：后面的规则不再请求。已抓到的结果已保存。");
        break;
      }
    }
    if (i < todo.length - 1) await sleep(MIN_GAP_MS);
  }

  writeFacts(facts);
  const total = Object.values(facts.rules).reduce((n, list) => n + list.length, 0);
  const countryTotal = Object.values(facts.countries).reduce((n, list) => n + list.length, 0);
  console.log("");
  console.log(
    "完成：成功 " + ok + " 条规则，失败 " + failed + " 条；累计 " +
      total + " 条规则内容 + " + countryTotal + " 条市场级参考。"
  );
  console.log("输出：" + path.relative(ROOT, FACTS_FILE));
  if (failed) {
    console.log("提示：失败的规则可以再跑一次（已成功的会跳过）。");
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error("脚本异常：" + err.message);
  process.exit(1);
});
