#!/usr/bin/env node
/**
 * 头版 FrontPage · 叙事层：调知乎直答为每条规则生成报纸文案，写入 js/data/narratives.js
 *
 * 用法：
 *   node scripts/generate-narratives.mjs --dry-run   # 只打印提示词
 *   node scripts/generate-narratives.mjs             # 只生成还没有的规则
 *   node scripts/generate-narratives.mjs --force     # 全部重写
 *   node scripts/generate-narratives.mjs --only=ID-01,DE-02
 *
 * 密钥：ZHIHU_ACCESS_SECRET（环境变量或 .env）
 */

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const RULES_FILE = path.join(ROOT, "js", "data", "rules.js");
const OUT_FILE = path.join(ROOT, "js", "data", "narratives.js");
const API = process.env.FP_LLM_BASE || "https://developer.zhihu.com/v1/chat/completions";
const MODEL = process.env.FP_LLM_MODEL || "zhida-fast-1p5";
const MIN_GAP_MS = Number(process.env.FP_MIN_GAP_MS || 3000);
const MAX_ATTEMPTS = 3;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------------- 参数 ---------------- */

function parseArgs(argv) {
  const out = { force: false, only: null, dryRun: false };
  argv.slice(2).forEach((arg) => {
    if (arg === "--force") out.force = true;
    else if (arg === "--dry-run") out.dryRun = true;
    else if (arg.startsWith("--only=")) {
      out.only = arg.slice(7).split(",").map((s) => s.trim()).filter(Boolean);
    } else if (arg === "--help" || arg === "-h") {
      console.log("用法：node scripts/generate-narratives.mjs [--force] [--dry-run] [--only=ID-01,DE-02]");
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
        if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
          v = v.slice(1, -1);
        }
        if (!(m[1] in out)) out[m[1]] = v;
      });
  }
  return out;
}

function resolve(name) {
  if (process.env[name] && process.env[name].trim()) return process.env[name].trim();
  return (readDotEnv()[name] || "").trim();
}

/* ---------------- 规则 ---------------- */

function loadRules() {
  const sandbox = { window: {} };
  vm.runInNewContext(readFileSync(RULES_FILE, "utf8"), sandbox, { filename: RULES_FILE });
  return sandbox.window.FP_RULES || [];
}

function loadCountries() {
  const sandbox = { window: {} };
  vm.runInNewContext(readFileSync(RULES_FILE, "utf8"), sandbox, { filename: RULES_FILE });
  return sandbox.window.FP_COUNTRIES || {};
}

/* 编辑部档案：报头、版面、语言以档案为准（newsroom.js 是单一来源） */
function loadNewsroom() {
  const file = path.join(ROOT, "js", "data", "newsroom.js");
  if (!existsSync(file)) return {};
  const sandbox = { window: {} };
  vm.runInNewContext(readFileSync(file, "utf8"), sandbox, { filename: file });
  return sandbox.window.FP_NEWSROOM || {};
}

function loadExisting() {
  if (!existsSync(OUT_FILE)) return { meta: {}, rules: {} };
  try {
    const sandbox = { window: {} };
    vm.runInNewContext(readFileSync(OUT_FILE, "utf8"), sandbox, { filename: OUT_FILE });
    const data = sandbox.window.FP_NARRATIVES;
    if (!data || !data.rules) return { meta: {}, rules: {} };
    return data;
  } catch (err) {
    console.warn("现有 narratives.js 解析失败，将重写：" + err.message);
    return { meta: {}, rules: {} };
  }
}

/* ---------------- 提示词 ---------------- */

const SYSTEM_PROMPT = [
  "你在为「头版 FrontPage」生成虚构的演示报纸内容：一份目标国报纸，报道某条出海文案在当地引发的舆论。",
  "硬规则：",
  "1. 只做文体转换，不新增事实。不引用具体法律条款编号（除非用户给出），不编造统计数字、调查结果、机构名。",
  "   禁止出现 § 符号，以及 UWG / StGB / BGB / GG / Act / Article 5 / 第 5 条 这类法条编号或法律缩写。",
  "2. 不出现任何真实媒体、真实品牌、真实人物、真实监管机构的名字。报纸名、评论者都是虚构的。",
  "   监管机构统一写成「监管机构 / regulator / 当局」，不要写 FTC、UOKiK、BPJPH 这类缩写。",
  "3. 评论者名字用该国最常见的普通人名，不要出现 @ 账号、不要用中文名。",
  "4. 三条评论必须是不同立场：愤怒（anger）、辩护（defend）、旁观（observe，提供在地经验或转折）。语气像本地人随手写的，不要像客服或公关稿。",
  "5. 评论必须有人味，像社交平台下面的真实留言：",
  "   - 长度不齐：一条可以只有 6–10 个词，另一条 25–35 个词；不要三条一样长。",
  "   - 允许口语、省略、反问、重复、轻微的语法松散；不要每条都用完整书面句。",
  "   - 至少一条带具体生活细节（某次经历、某个场合、某个城市），但不得捏造统计数字、调查或机构。",
  "   - 开头不要都用同一种句式，也不要每条都先提品牌名。",
  "   - 愤怒可以冲一点、辩护可以护短、旁观可以冷幽默或自嘲；不要三条都是“理性分析”。",
  "   - 情绪要写出来：质问、感叹、反问、嘲讽都可以；宁可过火一点，也不要像客服回复。",
  "6. 只输出一个 JSON 对象，不要 markdown 代码块，不要任何解释文字。",
].join("\n");

function buildUserPrompt(rule, country, newsroom) {
  const edition = Object.assign({}, (newsroom && newsroom.default) || {}, (newsroom && newsroom[rule.country]) || {});
  const lang = country.langLabel || "当地语言";
  const langName = (country.en || rule.country) + "（" + lang + "）";
  return [
    "国家：" + country.name + "（" + rule.country + "）",
    "虚构报纸：" + (edition.mastheadName || "") + "，版面：" + (edition.section || ""),
    "输出语言：" + langName + "。headline / lede / comments[].text 必须全部使用这种语言，不要换成其他语言。",
    (country.lang === "en" ? "注意：这是一份英文报纸，不要输出阿拉伯语或中文正文。" : ""),
    "风险规则：" + rule.title + "（severity " + rule.severity + "，1 提示 / 3 引爆）",
    "触发词：" + (rule.keywords || []).join("、"),
    "为什么是雷：" + rule.why,
    "正确做法：" + rule.fix,
    "",
    "真实炎上报道的结构：原始发布 → 被截图/放大 → 品牌回应状态（未回应 / 已下架 / 已致歉）。",
    "标题以品牌开头，第二个成分写已经发生的动作（道歉 / 回应 / 下架 / 遭批评），后半句写后果或一句短引语；不要用“被批评”这种被动开头。",
    "导语第一句先给当前状态，再补经过；status 必须与导语一致：导语写未回应就选 unanswered，写已下架选 removed，写已道歉选 apologized。",
    "不要编造具体日期、转发量、点赞数、媒体名或监管机构名。",
    "",
    "参考风格（人工撰写，可改写，但信息量不要变少）：",
    "标题：" + rule.headline,
    "导语：" + rule.lede,
    "",
    "请输出 JSON，字段如下：",
    "{",
    '  "headline": "报纸标题，' + lang + '，不超过 16 个词/字，可用一句引语",',
    '  "headlineZh": "标题的中文对照，不超过 40 字",',
    '  "lede": "导语，' + lang + '，35–60 个词，最多 3 句：①发生了什么+当前状态 ②哪个细节引爆 ③品牌回应/下一步；不要在导语里解释文化背景，也不要重复两次‘截至发稿未回应’",',
    '  "ledeZh": "导语的中文对照，不超过 90 字",',
    '  "status": "unanswered | removed | apologized 三选一，必须和导语里的说法一致",',
    '  "timeline": ["' + lang + '，3 条，各一句：发布 / 被截图扩散 / 当前状态；不要写具体日期和转发量"],',
    '  "comments": [',
    '    {"stance": "anger", "name": "当地人名", "text": "6–16 个词，短反应 / 反问 / 嘲讽 / 直接骂一句，不要写建议", "zh": "中文对照", "likes": 1200},',
    '    {"stance": "defend", "name": "当地人名", "text": "5–14 个词，护短 / 疲惫 / 反问，允许不完整句", "zh": "...", "likes": 240},',
    '    {"stance": "observe", "name": "当地人名", "text": "6–20 个词，亲身经历 / 本地常识 / 看戏 / 玩梗", "zh": "...", "likes": 680}',
    "  ]",
    "}",
    "",
    "likes 用 50–3000 的整数，三条之间要有明显差距。",
    "评论要像真实评论区，不是三篇小社论：三条各用一种语气，至少一条短到 8 个词以内；",
    "允许口语、俚语、反问、省略句；不要三条都给建议，也不要三条都讲同一个道理。",
  ].join("\n");
}

/* ---------------- 校验 ---------------- */

function textOk(value, min, max) {
  if (typeof value !== "string") return false;
  const s = value.trim();
  return s.length >= min && s.length <= max;
}

/* 输出语言必须跟报纸一致：英文报不能突然变成阿语/中文 */
function scriptOk(value, lang) {
  const s = String(value || "");
  const CJK = /[\u4E00-\u9FFF]/;
  const HANGUL = /[\uAC00-\uD7AF]/;
  const ARABIC = /[\u0600-\u06FF]/;
  const THAI = /[\u0E00-\u0E7F]/;
  const CYRILLIC = /[\u0400-\u04FF]/;
  if (lang === "ko") return !CJK.test(s) && !ARABIC.test(s) && !THAI.test(s);
  if (lang === "ja") return !HANGUL.test(s) && !ARABIC.test(s) && !THAI.test(s);
  if (lang === "ar") return !CJK.test(s) && !HANGUL.test(s) && !THAI.test(s);
  if (lang === "th") return !CJK.test(s) && !HANGUL.test(s) && !ARABIC.test(s);
  if (lang === "vi" || lang === "pl" || lang === "fr" || lang === "pt") {
    return !CJK.test(s) && !HANGUL.test(s) && !ARABIC.test(s) && !THAI.test(s) && !CYRILLIC.test(s);
  }
  /* 英文报（含泰国/越南的英文报）允许引用当地词，但不允许整段中文/韩文/阿语 */
  return !CJK.test(s) && !HANGUL.test(s) && !ARABIC.test(s);
}

/* 不引用法条：模型爱写「§ 5 UWG」「loi Toubon」这类看起来有出处的东西 */
function noLegalCite(value) {
  return !/(§|UWG|StGB|\bGG\b|\bBGB\b|\bAct\b|\bArticle\s+\d|第\s*\d+\s*条|\bloi\b|\bGesetz\b|\bCódigo\b|\bToubon\b|\b법\b|\b법률\b)/.test(String(value || ""));
}

/* 不点名真实监管机构：统一写成 “监管机构 / regulators” */
function noRealAgency(value) {
  return !/(UOKiK|\bFTC\b|COPPA|\bFDA\b|\bSEC\b|\bASA\b|BPJPH|\bMUI\b|\bCMA\b|ACCC|\bGDPR\b)/i.test(String(value || ""));
}

/* 不出现真实消费品牌（太短的 LG 之类不做，避免误伤普通词） */
function noRealBrand(value) {
  return !/(Żabka|Biedronka|Lidl|Carrefour|Walmart|Amazon|Nike|Adidas|Coca-Cola|McDonald|Starbucks|Uniqlo|Indomaret|Alfamart|Gojek|Grab|Shopee|Tokopedia|Samsung|Hyundai|Toyota|Honda|Sony|Nintendo)/i.test(String(value || ""));
}

function validate(obj, country) {
  const lang = (country && country.lang) || "en";
  if (!obj || typeof obj !== "object") return "不是对象";
  if (!textOk(obj.headline, 8, 160)) return "headline 长度不合适";
  if (!textOk(obj.headlineZh, 4, 80)) return "headlineZh 长度不合适";
  if (!textOk(obj.lede, 40, 900)) return "lede 长度不合适";
  if (!textOk(obj.ledeZh, 10, 200)) return "ledeZh 长度不合适";
  if (!scriptOk(obj.headline, lang) || !scriptOk(obj.lede, lang)) return "正文语言不是 " + lang;
  if (!noLegalCite(obj.headline) || !noLegalCite(obj.lede)) return "出现了法条引用";
  if (!noRealAgency(obj.headline) || !noRealAgency(obj.lede)) return "出现了真实机构名";
  if (!noRealBrand(obj.headline) || !noRealBrand(obj.lede)) return "出现了真实品牌名";
  if (obj.status != null && ["unanswered", "removed", "apologized"].indexOf(obj.status) < 0) {
    return "status 不合法";
  }
  if (obj.timeline != null) {
    if (!Array.isArray(obj.timeline) || obj.timeline.length !== 3) return "timeline 必须是 3 条";
    for (const x of obj.timeline) {
      if (!textOk(x, 5, 180)) return "timeline 文字长度不合适";
      if (!scriptOk(x, lang)) return "timeline 语言不是 " + lang;
    }
  }
  if (!Array.isArray(obj.comments) || obj.comments.length !== 3) return "comments 必须是 3 条";
  const stances = obj.comments.map((c) => c && c.stance);
  if (stances.slice().sort().join(",") !== "anger,defend,observe") return "comments 立场必须是 anger/defend/observe";
  for (const c of obj.comments) {
    if (!textOk(c.name, 2, 40)) return "评论者名字不合适";
    if (!textOk(c.text, 5, 400)) return "评论文本不合适";
    if (!textOk(c.zh, 2, 200)) return "评论中文对照不合适";
    if (!Number.isFinite(Number(c.likes))) return "likes 不是数字";
    if (!scriptOk(c.text, lang)) return "评论语言不是 " + lang;
    if (!scriptOk(c.name, lang)) return "评论者名字语言不是 " + lang;
    if (!noLegalCite(c.text)) return "评论里出现了法条引用";
    if (!noRealAgency(c.text)) return "评论里出现了真实机构名";
    if (!noRealBrand(c.text)) return "评论里出现了真实品牌名";
  }
  return "";
}

function normalize(obj) {
  const valid = ["unanswered", "removed", "apologized"];
  const out = {
    headline: obj.headline.trim(),
    headlineZh: obj.headlineZh.trim(),
    lede: obj.lede.trim(),
    ledeZh: obj.ledeZh.trim(),
    comments: obj.comments.map((c) => ({
      stance: c.stance,
      name: String(c.name).trim().slice(0, 24),
      text: String(c.text).trim(),
      zh: String(c.zh).trim(),
      likes: Math.max(10, Math.min(9999, Math.round(Number(c.likes) || 100))),
    })),
  };
  if (
    valid.indexOf(obj.status) >= 0 &&
    Array.isArray(obj.timeline) &&
    obj.timeline.length === 3 &&
    obj.timeline.every((x) => typeof x === "string" && x.trim())
  ) {
    out.status = obj.status;
    out.timeline = obj.timeline.map((x) => x.trim().slice(0, 120));
  }
  return out;
}

/* 模型偶尔会包一层 ```json，这里只取第一个完整对象 */
function extractJson(text) {
  const raw = String(text || "").trim();
  const fenced = raw.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const body = fenced ? fenced[1] : raw;
  const start = body.indexOf("{");
  const end = body.lastIndexOf("}");
  if (start < 0 || end <= start) throw new Error("没有找到 JSON 对象");
  return JSON.parse(body.slice(start, end + 1));
}

/* ---------------- 调模型 ---------------- */

async function callModel(secret, rule, country, newsroom) {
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
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: buildUserPrompt(rule, country, newsroom) },
      ],
    }),
  });

  const text = await res.text();
  let body;
  try {
    body = JSON.parse(text);
  } catch (err) {
    throw new Error("响应不是 JSON（HTTP " + res.status + "）：" + text.slice(0, 160));
  }

  if (!res.ok || body.error) {
    const msg = (body.error && body.error.message) || body.Message || "请求失败";
    throw new Error("HTTP " + res.status + " · " + msg);
  }

  const content =
    body.choices && body.choices[0] && body.choices[0].message && body.choices[0].message.content;
  if (!content) throw new Error("响应里没有 choices[0].message.content");

  const obj = extractJson(content);
  const bad = validate(obj, country);
  if (bad) throw new Error("内容不合格：" + bad);
  return normalize(obj);
}

/* ---------------- 写盘 ---------------- */

function writeOut(data) {
  const meta = {
    ...data.meta,
    model: MODEL,
    api: API,
    note: "由 scripts/generate-narratives.mjs 调用知乎直答生成；虚构演示内容，不含任何凭证。",
    updatedAt: new Date().toISOString(),
    ruleCount: Object.keys(data.rules).length,
  };
  const out =
    "/* 头版 FrontPage · 叙事层缓存（自动生成，勿手改）\n" +
    " * 模型：" + MODEL + "（知乎直答）\n" +
    " * 生成时间：" + meta.updatedAt + "\n" +
    " * 重新生成：node scripts/generate-narratives.mjs --force\n" +
    " * 前端拿不到这些数据时会退回规则库里的手写素材。\n" +
    " */\n" +
    "window.FP_NARRATIVES = " +
    JSON.stringify({ meta, rules: data.rules }, null, 2) +
    ";\n";
  writeFileSync(OUT_FILE, out, "utf8");
}

/* ---------------- 主流程 ---------------- */

async function main() {
  const args = parseArgs(process.argv);
  const rules = loadRules().filter((r) => !args.only || args.only.includes(r.id));
  if (!rules.length) {
    console.error("没有匹配的规则（检查 --only）");
    process.exit(2);
  }

  const countries = loadCountries();
  const newsroom = loadNewsroom();

  if (args.dryRun) {
    const rule = rules[0];
    console.log("=== SYSTEM ===\n" + SYSTEM_PROMPT);
    console.log("\n=== USER（" + rule.id + "） ===\n" + buildUserPrompt(rule, countries[rule.country], newsroom));
    console.log(
      "\n（dry-run 结束：共 " + rules.length + " 条规则待生成，未发起网络请求）"
    );
    return;
  }

  const secret = resolve("ZHIHU_ACCESS_SECRET");
  if (!secret) {
    console.error(
      [
        "缺少 Access Secret。放法（都不要提交到仓库）：",
        "  1) 环境变量：ZHIHU_ACCESS_SECRET=xxx  node scripts/generate-narratives.mjs",
        "  2) 项目根目录 .env：ZHIHU_ACCESS_SECRET=xxx",
        "",
        "配额参考：直答 100 次/天，每条规则 1 次调用（失败会重试 1 次）。",
      ].join("\n")
    );
    process.exit(2);
  }

  const data = loadExisting();
  data.rules = data.rules || {};

  const todo = rules.filter((r) => args.force || !data.rules[r.id]);
  if (!todo.length) {
    console.log("所有规则都已有 AI 撰稿缓存。要重写请加 --force。");
    return;
  }

  console.log("开始生成 " + todo.length + " 条规则的报纸内容（模型 " + MODEL + "）");
  let ok = 0;
  let failed = 0;
  let rateHits = 0;

  for (let i = 0; i < todo.length; i++) {
    const rule = todo[i];
    const label = "[" + (i + 1) + "/" + todo.length + "] " + rule.id + " " + rule.title;
    let done = false;
    for (let attempt = 1; attempt <= MAX_ATTEMPTS && !done; attempt++) {
      try {
        const item = await callModel(secret, rule, countries[rule.country] || {}, newsroom);
        data.rules[rule.id] = item;
        writeOut(data);
        ok++;
        rateHits = 0;
        done = true;
        console.log(label + " → ok（" + rule.country + "）" + (attempt > 1 ? " · 重试成功" : ""));
      } catch (err) {
        const rate = /429|rate limit|too many|quota/i.test(err.message);
        if (rate) rateHits++;
        if (attempt === MAX_ATTEMPTS) {
          failed++;
          console.error(label + " ✗ " + err.message + "（保留手写素材兜底）");
          /* --force 且旧稿本身不合格时才删；配额/限流失败要保留旧稿 */
          if (args.force && data.rules[rule.id] && /内容不合格/.test(err.message)) {
            delete data.rules[rule.id];
            writeOut(data);
          }
        } else {
          const wait = rate ? (rateHits > 1 ? 60000 : 30000) : 1500;
          console.log(
            label + " · " + (rate ? "限流" : "失败") + "，等待 " +
            Math.round(wait / 1000) + "s 后重试（" + attempt + "/" + MAX_ATTEMPTS + "）"
          );
          await sleep(wait);
        }
      }
    }
    if (rateHits >= 6) {
      console.error("连续限流，先停。已写入成功部分；稍后重跑会跳过已有缓存。");
      break;
    }
    if (i < todo.length - 1) await sleep(MIN_GAP_MS);
  }

  writeOut(data);
  console.log("");
  console.log("完成：成功 " + ok + " 条，失败 " + failed + " 条（失败的规则继续用手写素材）。");
  console.log("输出：" + path.relative(ROOT, OUT_FILE));
  if (failed) process.exitCode = 1;
}

main().catch((err) => {
  console.error("脚本异常：" + err.message);
  process.exit(1);
});
