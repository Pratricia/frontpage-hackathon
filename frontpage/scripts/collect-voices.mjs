#!/usr/bin/env node
/**
 * 头版 FrontPage · 采集“当地生活者怎么吐槽”
 *
 * 用 zhihu_search 搜每个市场的“生活/工作 受不了/反感/文化冲击”，
 * 把中文原帖标题、摘要、链接落盘成 js/data/local-voices.js。
 *
 * 用法：
 *   node scripts/collect-voices.mjs
 *   node scripts/collect-voices.mjs --country=DE,JP
 *   node scripts/collect-voices.mjs --count=6
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const RULES_FILE = path.join(ROOT, "js", "data", "rules.js");
const OUT_FILE = path.join(ROOT, "js", "data", "local-voices.js");
const API = process.env.FP_API_BASE || "https://developer.zhihu.com/api/v1/content/zhihu_search";
const MIN_GAP = 400;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function parseArgs(argv) {
  const out = { countries: null, count: 6 };
  argv.slice(2).forEach((a) => {
    if (a.startsWith("--country=")) out.countries = a.slice(10).split(",").map((s) => s.trim().toUpperCase()).filter(Boolean);
    else if (a.startsWith("--count=")) {
      const n = Number(a.slice(8));
      if (Number.isFinite(n) && n >= 1 && n <= 12) out.count = Math.floor(n);
    }
  });
  return out;
}

function readDotEnv() {
  const out = {};
  for (const f of [path.join(ROOT, ".env"), path.resolve(ROOT, "..", ".env")]) {
    if (!existsSync(f)) continue;
    readFileSync(f, "utf8").split(/\r?\n/).forEach((line) => {
      const m = line.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*)\s*$/);
      if (!m) return;
      let v = m[2].trim();
      if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
      if (!(m[1] in out)) out[m[1]] = v;
    });
  }
  return out;
}

function secret() {
  if (process.env.ZHIHU_ACCESS_SECRET && process.env.ZHIHU_ACCESS_SECRET.trim()) return process.env.ZHIHU_ACCESS_SECRET.trim();
  return (readDotEnv().ZHIHU_ACCESS_SECRET || "").trim();
}

function loadWorld() {
  const sandbox = { window: {} };
  vm.runInNewContext(readFileSync(RULES_FILE, "utf8"), sandbox, { filename: RULES_FILE });
  return sandbox.window;
}

function cleanUrl(raw) {
  try {
    const u = new URL(raw);
    if (!/(^|\.)zhihu\.com$/.test(u.hostname)) return "";
    ["utm_medium", "utm_source", "utm_psn", "utm_content"].forEach((k) => u.searchParams.delete(k));
    return u.toString();
  } catch {
    return "";
  }
}

function normalize(item) {
  const title = String(item.Title || "").replace(/<[^>]+>/g, "").trim();
  const url = cleanUrl(item.Url);
  if (!title || !url) return null;
  const text = String(item.ContentText || "").replace(/\s+/g, " ").trim();
  return {
    title: title.slice(0, 90),
    url: url,
    excerpt: text.slice(0, 140),
    author: String(item.AuthorName || "知乎用户").slice(0, 24),
    voteup: Number(item.VoteUpCount) || 0,
  };
}

async function search(key, query, count) {
  const u = new URL(API);
  u.searchParams.set("Query", query);
  u.searchParams.set("Count", String(count));
  const res = await fetch(u, {
    headers: {
      Authorization: "Bearer " + key,
      "X-Request-Timestamp": String(Math.floor(Date.now() / 1000)),
      "Content-Type": "application/json",
    },
  });
  const body = await res.json();
  if (!res.ok) throw new Error("HTTP " + res.status);
  if (body.Code !== 0) throw new Error("业务错误 " + body.Code + " " + (body.Message || ""));
  return (body.Data && body.Data.Items || []).map(normalize).filter(Boolean);
}

const GRIPE = /(受不了|反感|讨厌|不习惯|文化冲击|无语|崩溃|奇葩|踩雷|禁忌|忌讳|不礼貌|失礼|歧视|别做|不要做|千万别|不适合|糟糕)/;
const TRAVEL = /(旅游攻略|签证|机票|酒店推荐|购物攻略)/;

function titleKey(title) {
  return String(title).replace(/\s*-\s*知乎.*$/, "").replace(/\s+/g, "");
}

function rank(items) {
  const seenUrl = new Set();
  const seenTitle = new Set();
  const out = [];
  items.forEach((it) => {
    if (seenUrl.has(it.url)) return;
    seenUrl.add(it.url);
    const key = titleKey(it.title);
    if (seenTitle.has(key)) return;
    seenTitle.add(key);
    const strong = GRIPE.test(it.title) ? 3 : 0;
    const weak = GRIPE.test(it.excerpt) ? 1 : 0;
    const travel = TRAVEL.test(it.title) ? -3 : 0;
    out.push({ ...it, score: strong + weak + travel });
  });
  out.sort((a, b) => b.score - a.score || b.voteup - a.voteup);
  const good = out.filter((x) => x.score > 0);
  return (good.length >= 3 ? good : out).map(({ score, ...rest }) => rest);
}

function writeVoices(data) {
  const payload =
    "/* 头版 FrontPage · 当地生活者的吐槽（zhihu_search 采集，自动生成）\n" +
    " * 来源：知乎公开内容；仅标题、摘要与链接，不含全文。\n" +
    " * 生成时间：" + data.meta.updatedAt + "\n" +
    " * 重新生成：node scripts/collect-voices.mjs\n" +
    " */\n" +
    "window.FP_LOCAL_VOICES = " + JSON.stringify(data, null, 2) + ";\n";
  writeFileSync(OUT_FILE, payload, "utf8");
}

async function main() {
  const args = parseArgs(process.argv);
  const key = secret();
  if (!key) { console.error("缺少 ZHIHU_ACCESS_SECRET"); process.exit(2); }
  const world = loadWorld();
  const countries = world.FP_COUNTRIES || {};
  const codes = args.countries || Object.keys(countries);
  const old = existsSync(OUT_FILE) ? loadOld() : { meta: {}, countries: {} };

  const data = { meta: { source: "zhihu_search", api: API, updatedAt: new Date().toISOString() }, countries: old.countries || {} };
  let calls = 0;

  for (const code of codes) {
    const meta = countries[code];
    if (!meta) continue;
    const queries = [
      meta.name + " 生活 受不了 当地人",
      meta.name + " 人 讨厌 什么 行为",
      meta.name + " 千万别 做什么",
      meta.name + " 生活 吐槽 当地人",
    ];
    const pool = [];
    let broke = false;
    for (const q of queries) {
      try {
        pool.push.apply(pool, await search(key, q, 10));
        calls++;
      } catch (err) {
        console.error(code + " ✗ " + err.message);
        if (/30001|30002|频率|quota|rate/i.test(err.message)) { broke = true; break; }
      }
      await sleep(MIN_GAP);
    }
    const ranked = rank(pool).slice(0, args.count);
    if (ranked.length) {
      data.countries[code] = ranked;
      writeVoices(data);
      console.log(code + " → " + ranked.length + " 条（累计调用 " + calls + "）");
    }
    if (broke) {
      console.error("触发频率/配额限制，停止；已抓到的已保存。");
      break;
    }
  }

  data.meta.updatedAt = new Date().toISOString();
  data.meta.countries = Object.keys(data.countries).length;
  data.meta.itemCount = Object.values(data.countries).reduce((n, list) => n + list.length, 0);
  writeVoices(data);
  console.log("完成：" + data.meta.countries + " 国 / " + data.meta.itemCount + " 条 → " + path.relative(ROOT, OUT_FILE));
}

function loadOld() {
  try {
    const sandbox = { window: {} };
    vm.runInNewContext(readFileSync(OUT_FILE, "utf8"), sandbox, { filename: OUT_FILE });
    return sandbox.window.FP_LOCAL_VOICES || { meta: {}, countries: {} };
  } catch {
    return { meta: {}, countries: {} };
  }
}

main().catch((e) => { console.error(e.message); process.exit(1); });
