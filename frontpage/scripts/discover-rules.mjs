#!/usr/bin/env node
/**
 * 头版 FrontPage · 规则发现管线
 *
 * 用知乎直答为某个市场“提议”新的本地禁忌规则，校验后写入 js/data/rules-auto.js。
 * 与手写规则分文件存放：手写规则保持可审阅，自动规则可随时重跑、删除、再生成。
 *
 * 用法：
 *   node scripts/discover-rules.mjs --country=ID --count=5
 *   node scripts/discover-rules.mjs --all --count=5
 *   node scripts/discover-rules.mjs --all --count=5 --dry-run
 *
 * 密钥：ZHIHU_ACCESS_SECRET（环境变量或 .env）
 */

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const RULES_FILE = path.join(ROOT, "js", "data", "rules.js");
const AUTO_FILE = path.join(ROOT, "js", "data", "rules-auto.js");
const API = process.env.FP_LLM_BASE || "https://developer.zhihu.com/v1/chat/completions";
const MODEL = process.env.FP_LLM_MODEL || "zhida-fast-1p5";
const GAP_MS = 1200;
const CATEGORIES = [
  "gesture", "modesty", "religion", "politics", "symbol",
  "child", "legal", "tone", "time", "language",
];
const LEGAL = /(§|UWG|StGB|\bGG\b|\bBGB\b|\bAct\b|\bArticle\s+\d|第\s*\d+\s*条|\bloi\b|\bGesetz\b|\bCódigo\b|\bToubon\b|\b법\b|\b법률\b)/;
const AGENCY = /(UOKiK|\bFTC\b|COPPA|\bFDA\b|\bSEC\b|\bASA\b|BPJPH|\bMUI\b|\bCMA\b|ACCC|\bGDPR\b)/i;
const LATIN = /[A-Za-z]/;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function parseArgs(argv) {
  const out = { countries: [], count: 20, dryRun: false, from: "", focus: [] };
  argv.slice(2).forEach((a) => {
    if (a === "--all") out.all = true;
    else if (a.startsWith("--country=")) out.countries = a.slice(10).split(",").map((s) => s.trim().toUpperCase()).filter(Boolean);
    else if (a.startsWith("--from=")) out.from = path.resolve(a.slice(7));
    else if (a.startsWith("--focus=")) out.focus = a.slice(8).split(",").map((s) => s.trim()).filter(Boolean);
    else if (a.startsWith("--count=")) {
      const n = Number(a.slice(8));
      if (Number.isFinite(n) && n >= 1 && n <= 200) out.count = Math.floor(n);
    } else if (a === "--dry-run") out.dryRun = true;
    else if (a === "--help" || a === "-h") {
      console.log("用法：node scripts/discover-rules.mjs --all|--country=ID,SA [--count=20] [--dry-run]");
      process.exit(0);
    }
  });
  return out;
}

function readDotEnv() {
  const files = [path.join(ROOT, ".env"), path.resolve(ROOT, "..", ".env")];
  const out = {};
  for (const f of files) {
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

function resolveSecret() {
  if (process.env.ZHIHU_ACCESS_SECRET && process.env.ZHIHU_ACCESS_SECRET.trim()) {
    return process.env.ZHIHU_ACCESS_SECRET.trim();
  }
  return (readDotEnv().ZHIHU_ACCESS_SECRET || "").trim();
}

function loadSandbox() {
  const sandbox = { window: {} };
  vm.runInNewContext(readFileSync(RULES_FILE, "utf8"), sandbox, { filename: RULES_FILE });
  if (existsSync(AUTO_FILE)) {
    vm.runInNewContext(readFileSync(AUTO_FILE, "utf8"), sandbox, { filename: AUTO_FILE });
  }
  const voicesFile = path.join(ROOT, "js", "data", "local-voices.js");
  if (existsSync(voicesFile)) {
    try {
      vm.runInNewContext(readFileSync(voicesFile, "utf8"), sandbox, { filename: voicesFile });
    } catch {}
  }
  return sandbox.window;
}

function loadAuto() {
  if (!existsSync(AUTO_FILE)) return { meta: {}, rules: [] };
  try {
    const sandbox = { window: {} };
    vm.runInNewContext(readFileSync(AUTO_FILE, "utf8"), sandbox, { filename: AUTO_FILE });
    return { meta: sandbox.window.FP_RULES_AUTO_META || {}, rules: sandbox.window.FP_RULES_AUTO || [] };
  } catch (err) {
    console.warn("现有 rules-auto.js 解析失败，将重写：" + err.message);
    return { meta: {}, rules: [] };
  }
}

function writeAuto(data) {
  const payload = data.rules;
  const out =
    "/* 头版 FrontPage · 自动发现规则（由 scripts/discover-rules.mjs 生成，勿手改）\n" +
    " * 生成时间：" + new Date().toISOString() + "\n" +
    " * 模型：" + MODEL + "\n" +
    " */\n" +
    "(function (g) {\n" +
    "  g.FP_RULES_AUTO = " + JSON.stringify(payload, null, 2) + ";\n" +
    "  g.FP_RULES_AUTO_META = " + JSON.stringify(data.meta, null, 2) + ";\n" +
    "  if (g.FP_RULES) g.FP_RULES.push.apply(g.FP_RULES, g.FP_RULES_AUTO);\n" +
    "})(window);\n";
  writeFileSync(AUTO_FILE, out, "utf8");
}

function textOk(v, min, max) {
  return typeof v === "string" && v.trim().length >= min && v.trim().length <= max;
}

function langOk(s, lang) {
  if (!LATIN.test(lang) && lang !== "ar") {
    /* 日语/韩语允许汉字或韩文，不做严格脚本约束 */
    return true;
  }
  return true;
}

function validateRule(item, country, countryMeta, existingKeys) {
  if (!item || typeof item !== "object") return "不是对象";
  if (!textOk(item.title, 2, 40)) return "title";
  if (!CATEGORIES.includes(item.category)) return "category";
  if (![1, 2, 3].includes(Number(item.severity))) return "severity";
  if (!Array.isArray(item.keywords) || item.keywords.length < 1) return "keywords";
  if (!Array.isArray(item.localKeywords)) item.localKeywords = [];
  if (!textOk(item.why, 8, 200)) return "why";
  if (!textOk(item.fix, 6, 160)) return "fix";
  if (!textOk(item.headline, 6, 180)) return "headline";
  if (!textOk(item.headlineZh, 4, 80)) return "headlineZh";
  if (!textOk(item.lede, 30, 700)) return "lede";
  if (!textOk(item.ledeZh, 10, 200)) return "ledeZh";
  if (!Array.isArray(item.comments) || item.comments.length !== 3) return "comments";
  const stances = item.comments.map((c) => c && c.stance).sort().join(",");
  if (stances !== "anger,defend,observe") return "stances";
  for (const c of item.comments) {
    if (!textOk(c.name, 2, 40)) return "comment.name";
    if (!textOk(c.text, 5, 400)) return "comment.text";
    if (!textOk(c.zh, 2, 200)) return "comment.zh";
    if (!Number.isFinite(Number(c.likes))) return "comment.likes";
  }
  const body = [item.headline, item.lede].concat(item.comments.map((c) => c.text)).join(" ");
  if (LEGAL.test(body)) return "法条";
  if (AGENCY.test(body)) return "真实机构";
  const key = (item.title || "").toLowerCase().replace(/\s+/g, "");
  if (existingKeys.has(key)) return "重复";
  if (countryMeta.lang === "en" && !LATIN.test(item.headline)) return "语言";
  return "";
}

function buildPrompt(country, meta, existing, count, focus, voices) {
  return [
    "你在为「头版 FrontPage」扩充某个市场的本地禁忌规则库。",
    "市场：" + meta.name + "（" + country + "）",
    "报纸语言：" + (meta.langLabel || "当地语言") + "。headline / lede / comments[].text 用这种语言写；中文对照写在 *Zh / zh 字段。",
    focus && focus.length ? "优先覆盖这些空白类目（category 从中选）：" + focus.join("、") : "",
    voices && voices.length ? "当地生活者最近在吐槽（标题，仅作选题线索，不要照抄）：" + voices.join("；") : "",
    "",
    "已有规则标题（避免重复、不要换个说法再写一遍）：",
    existing.slice(0, 80).join(" · "),
    "",
    "请输出一个 JSON 数组，共 " + count + " 条，每条覆盖一个**具体、可拍可写**的本地雷区：",
    "{",
    '  "title": "中文短标题（2–12 字）",',
    '  "category": "gesture|modesty|religion|politics|symbol|child|legal|tone|time|language",',
    '  "severity": 1-3,',
    '  "keywords": ["中文触发词", "..."],',
    '  "localKeywords": ["当地语言触发词", "..."],',
    '  "why": "为什么在当地会惹怒人（中文，40–80 字）",',
    '  "fix": "怎么改（中文，20–60 字）",',
    '  "headline": "当地语言报纸标题",',
    '  "headlineZh": "中文对照（≤40 字）",',
    '  "lede": "当地语言导语，60–100 词",',
    '  "ledeZh": "中文对照（≤90 字）",',
    '  "comments": [',
    '    {"stance":"anger","name":"本地人名","text":"当地语言，情绪化","zh":"中文对照","likes":800},',
    '    {"stance":"defend","name":"...","text":"...","zh":"...","likes":200},',
    '    {"stance":"observe","name":"...","text":"...","zh":"...","likes":400}',
    "  ]",
    "}",
    "",
    "硬约束：",
    "1. 不出现真实媒体、品牌、人物、监管机构；不写具体法条编号或「§」。",
    "2. 不要写空泛的「要尊重文化」，要具体到场景：数字、颜色、动物、身体部位、节日、礼物、称呼、照片、食物、手势。",
    "3. 每条都要能在照片或一句文案里出现。",
    "4. 只输出 JSON 数组，不要 markdown、不要解释。",
  ].join("\n");
}

function extractJson(text) {
  const raw = String(text || "").trim();
  const fenced = raw.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const body = fenced ? fenced[1] : raw;
  const start = body.indexOf("[");
  const end = body.lastIndexOf("]");
  if (start < 0 || end <= start) throw new Error("没有 JSON 数组");
  return JSON.parse(body.slice(start, end + 1));
}

async function callModel(secret, prompt) {
  const res = await fetch(API, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + secret,
      "X-Request-Timestamp": String(Math.floor(Date.now() / 1000)),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: MODEL,
      stream: false,
      messages: [
        { role: "system", content: "你是跨文化营销合规编辑。只输出 JSON。" },
        { role: "user", content: prompt },
      ],
    }),
  });
  const text = await res.text();
  let body = null;
  try { body = JSON.parse(text); } catch (e) { throw new Error("响应不是 JSON（HTTP " + res.status + "）"); }
  if (!res.ok) throw new Error("HTTP " + res.status + " · " + (body.Message || body.error?.message || "请求失败"));
  if (body.Code && body.Code !== 0) throw new Error("业务错误 " + body.Code + " " + (body.Message || ""));
  const content = body.choices && body.choices[0] && body.choices[0].message && body.choices[0].message.content;
  if (!content) throw new Error("没有 choices[0].message.content");
  return content;
}

async function main() {
  const args = parseArgs(process.argv);
  const world = loadSandbox();
  const countries = world.FP_COUNTRIES || {};
  const rules = world.FP_RULES || [];
  const secret = resolveSecret();
  if (!secret && !args.from) { console.error("缺少 ZHIHU_ACCESS_SECRET（.env 或环境变量）"); process.exit(2); }

  const targets = args.all ? Object.keys(countries) : args.countries;
  if (!targets.length) { console.error("指定 --all 或 --country=ID,SA"); process.exit(2); }

  const auto = loadAuto();
  const fromItems = args.from ? JSON.parse(readFileSync(args.from, "utf8")) : null;
  const existingKeys = new Set(
    rules.concat(auto.rules).map((r) => String(r.title || "").toLowerCase().replace(/\s+/g, ""))
  );
  const counters = {};
  auto.rules.forEach((r) => {
    const m = String(r.id || "").match(/^([A-Z]{2})-X(\d+)$/);
    if (m) counters[m[1]] = Math.max(counters[m[1]] || 0, Number(m[2]));
  });

  for (const code of targets) {
    const meta = countries[code];
    if (!meta) { console.error("未知市场 " + code); continue; }
    const existingTitles = rules.filter((r) => r.country === code).map((r) => r.title);
    const voiceList = (((world.FP_LOCAL_VOICES || {}).countries || {})[code] || []);
    const voices = voiceList.slice(0, 6).map((v) => String(v.title || "").replace(/\s*-\s*知乎.*$/, ""));

    if (args.dryRun) {
      const prompt = buildPrompt(code, meta, existingTitles, Math.min(6, args.count), args.focus, voices);
      console.log("\n=== " + code + " ===\n" + prompt.slice(0, 900));
      continue;
    }

    console.log("[发现] " + code + " " + meta.name + " · 目标 " + args.count + " 条（分批请求）");
    let addedCountry = 0;
    let round = 0;

    while (addedCountry < args.count) {
      round++;
      const batch = Math.min(6, args.count - addedCountry);
      const prompt = buildPrompt(code, meta, existingTitles, batch, args.focus, voices);
      let items;
      try {
        items = fromItems ? fromItems : extractJson(await callModel(secret, prompt));
      } catch (err) {
        console.error("  ✗ " + err.message);
        break;
      }

      let added = 0;
      for (const item of items) {
        const bad = validateRule(item, code, meta, existingKeys);
        if (bad) { console.log("  跳过（" + bad + "）：" + (item.title || "")); continue; }
        counters[code] = (counters[code] || 0) + 1;
        const rule = {
          id: code + "-X" + counters[code],
          country: code,
          category: item.category,
          severity: Number(item.severity),
          keywords: item.keywords.map(String),
          localKeywords: (item.localKeywords || []).map(String),
          query: [meta.name, item.title, "禁忌 广告"].join(" "),
          title: item.title,
          why: item.why,
          fix: item.fix,
          headline: item.headline,
          headlineZh: item.headlineZh,
          lede: item.lede,
          ledeZh: item.ledeZh,
          comments: item.comments.map((c) => ({
            stance: c.stance,
            name: c.name,
            text: c.text,
            zh: c.zh,
            likes: Math.max(50, Math.min(3000, Math.round(Number(c.likes) || 300))),
          })),
          auto: true,
          source: { label: "知乎直答发现", url: "" },
        };
        auto.rules.push(rule);
        existingKeys.add(String(item.title).toLowerCase().replace(/\s+/g, ""));
        existingTitles.push(item.title);
        added++;
      }

      auto.meta = {
        model: MODEL,
        updatedAt: new Date().toISOString(),
        ruleCount: auto.rules.length,
        countries: Array.from(new Set(auto.rules.map((r) => r.country))).sort(),
      };
      writeAuto(auto);

      addedCountry += added;
      console.log("  第 " + round + " 批 +" + added + " 条（本市场 " + addedCountry + "，库内 " + auto.rules.length + "）");

      if (!added) { console.log("  连续无新增，停止该市场"); break; }
      if (fromItems) break;
      if (addedCountry < args.count) await sleep(GAP_MS);
    }

    if (addedCountry) console.log("  完成：" + code + " +" + addedCountry + " 条");
  }
  if (!args.dryRun) writeAuto(auto);
}

main().catch((e) => { console.error("脚本异常：" + e.message); process.exit(1); });
