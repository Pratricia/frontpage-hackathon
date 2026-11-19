#!/usr/bin/env node
/**
 * 头版 FrontPage · 数据自检
 *
 * 校验“能不能作为一个开源项目继续维护”，而不只是页面能不能打开：
 * - 每个国家是否有完整身份、编辑部档案、风格包、版面骨架
 * - 规则字段是否齐全、ID 是否唯一、每国是否达到最低条数
 * - 事实/叙事/样例的引用是否有效
 * - 是否出现真实机构/法条
 *
 * 用法：node scripts/self-check.mjs
 */
import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const files = {
  rules: "js/data/rules.js",
  auto: "js/data/rules-auto.js",
  newsroom: "js/data/newsroom.js",
  editionZh: "js/data/edition-zh.js",
  style: "js/data/paper-style.js",
  front: "js/data/front-structure.js",
  samples: "js/data/samples.js",
  facts: "js/data/facts.js",
  narratives: "js/data/narratives.js",
  commentsPolish: "js/data/comments-polish.js",
};

function load() {
  const sandbox = { window: {} };
  const order = ["rules", "auto", "newsroom", "editionZh", "style", "front", "samples", "facts", "narratives", "commentsPolish"];
  for (const key of order) {
    const f = path.join(ROOT, files[key]);
    if (!existsSync(f)) continue;
    vm.runInNewContext(readFileSync(f, "utf8"), sandbox, { filename: f });
  }
  return sandbox.window;
}

const W = load();
const countries = W.FP_COUNTRIES || {};
const rules = W.FP_RULES || [];
const errors = [];
const warns = [];
const MIN_RULES = 6;
const CATS = ["gesture", "modesty", "religion", "politics", "symbol", "child", "legal", "tone", "time", "language", "custom"];
const AGENCY = /(UOKiK|\bFTC\b|COPPA|\bFDA\b|\bSEC\b|\bASA\b|BPJPH|\bMUI\b|\bCMA\b|ACCC|\bGDPR\b)/i;
const LEGAL = /(§|UWG|StGB|\bAct\b|Article\s+\d|第\s*\d+\s*条|\bloi\b|Gesetz|Código)/;

function fail(msg) { errors.push(msg); }
function warn(msg) { warns.push(msg); }

/* ---------- 国家完整度 ---------- */
Object.keys(countries).forEach((code) => {
  const c = countries[code] || {};
  ["name", "en", "region", "lang", "langLabel"].forEach((k) => {
    if (!c[k]) fail(code + " 缺少字段 " + k);
  });
  const n = (W.FP_NEWSROOM || {})[code];
  if (!n) fail(code + " 没有编辑部档案");
  else {
    ["mastheadName", "dateStyle", "section", "pageTag", "pass"].forEach((k) => {
      if (!n[k]) fail(code + " 编辑部档案缺少 " + k);
    });
  }
  if (!(W.FP_PAPER_STYLE || {})[code]) fail(code + " 没有风格包");
  if (!(W.FP_FRONT_STRUCTURE || {})[code]) fail(code + " 没有版面骨架");
  const z = (W.FP_EDITION_ZH || {})[code];
  if (!z) fail(code + " 没有中文对照版档案");
  else {
    ["mastheadName", "city", "section", "pageTag"].forEach((k) => {
      if (!z[k]) fail(code + " 中文版档案缺少 " + k);
    });
  }
});

/* ---------- 规则 ---------- */
const ids = new Set();
const titles = new Map();
const perCountry = {};
rules.forEach((r) => {
  if (!r || !r.id) { fail("存在没有 id 的规则"); return; }
  if (ids.has(r.id)) fail("重复规则 ID：" + r.id);
  ids.add(r.id);
  if (!countries[r.country]) fail(r.id + " 指向未知国家 " + r.country);
  else if (!r.id.startsWith(r.country)) fail(r.id + " 的 ID 前缀与国家不一致");
  if (!CATS.includes(r.category)) fail(r.id + " 分类非法：" + r.category);
  if (![1, 2, 3].includes(Number(r.severity))) fail(r.id + " 严重度非法");
  if (!r.title || !r.why || !r.fix) fail(r.id + " 缺少 title/why/fix");
  if (!Array.isArray(r.keywords) || (!r.keywords.length && !r.visual)) fail(r.id + " 没有关键词");
  if (r.visual && !r.visual.tag) fail(r.id + " 画面规则缺少 tag");
  if (!r.headline || !r.headlineZh || !r.lede || !r.ledeZh) fail(r.id + " 缺少报纸文案");
  if (!Array.isArray(r.comments) || r.comments.length !== 3) fail(r.id + " 评论不是 3 条");
  else {
    const stances = r.comments.map((c) => c && c.stance).sort().join(",");
    if (stances !== "anger,defend,observe") fail(r.id + " 评论立场不完整");
    r.comments.forEach((c) => {
      if (!c || !c.text || !c.zh) fail(r.id + " 有评论缺正文/中文");
    });
  }
  const body = [r.headline, r.lede].concat((r.comments || []).map((c) => c.text)).join(" ");
  if (AGENCY.test(body)) fail(r.id + " 正文出现真实机构名");
  if (LEGAL.test(body)) warn(r.id + " 正文出现疑似法条表述");
  const key = r.country + "|" + String(r.title || "").toLowerCase().replace(/\s+/g, "");
  if (titles.has(key)) fail("同国标题重复：" + r.country + " / " + r.title);
  titles.set(key, r.id);
  perCountry[r.country] = (perCountry[r.country] || 0) + 1;
});

Object.keys(countries).forEach((code) => {
  const n = perCountry[code] || 0;
  if (n < MIN_RULES) fail(code + " 只有 " + n + " 条规则（最低 " + MIN_RULES + "）");
});

/* ---------- 覆盖空白 ---------- */
const zero = [];
Object.keys(countries).forEach((code) => {
  CATS.filter((c) => c !== "custom").forEach((cat) => {
    if (!rules.some((r) => r.country === code && r.category === cat)) zero.push(code + "·" + cat);
  });
});
if (zero.length) warn("覆盖矩阵仍有 " + zero.length + " 个空白格");

/* ---------- 事实 ---------- */
const facts = W.FP_FACTS || { rules: {} };
let factItems = 0;
Object.keys(facts.rules || {}).forEach((id) => {
  if (!ids.has(id)) fail("facts 引用了不存在的规则 " + id);
  (facts.rules[id] || []).forEach((f) => {
    factItems++;
    if (!/^https?:\/\/([a-z0-9-]+\.)?zhihu\.com\//.test(f.url || "")) fail("facts 链接不是知乎：" + id);
    if (!f.title) fail("facts 条目缺标题：" + id);
  });
});
if (facts.meta && facts.meta.itemCount !== factItems) {
  fail("facts meta 数量不一致：meta " + facts.meta.itemCount + " / 实际 " + factItems);
}

/* ---------- 叙事 ---------- */
const narr = W.FP_NARRATIVES || { rules: {} };
Object.keys(narr.rules || {}).forEach((id) => {
  if (!ids.has(id)) fail("narratives 引用了不存在的规则 " + id);
  const n = narr.rules[id];
  ["headline", "headlineZh", "lede", "ledeZh"].forEach((k) => {
    if (!n[k]) fail("narratives " + id + " 缺 " + k);
  });
  if (!Array.isArray(n.comments) || n.comments.length !== 3) {
    fail("narratives " + id + " 评论不是 3 条");
  } else {
    const st = n.comments.map((c) => c.stance).sort().join(",");
    if (st !== "anger,defend,observe") fail("narratives " + id + " 立场不完整");
  }
  if (n.status != null) {
    if (["unanswered", "removed", "apologized"].indexOf(n.status) < 0) {
      fail("narratives " + id + " status 不合法：" + n.status);
    }
    if (
      !Array.isArray(n.timeline) ||
      n.timeline.length !== 3 ||
      n.timeline.some((x) => typeof x !== "string" || !x.trim())
    ) {
      fail("narratives " + id + " timeline 必须是 3 条非空文本");
    }
  } else if (n.timeline != null) {
    fail("narratives " + id + " 有 timeline 但没有 status");
  }
  const sentences = String(n.lede || "").split(/[.!?。！？]+/).filter((x) => x.trim()).length;
  if (sentences > 4) warn("narratives " + id + " 导语超过 4 句，像解释文");
  if (String(n.headline || "").length > 110) warn("narratives " + id + " 标题过长");
  if ((String(n.lede || "").match(/Hingga berita ini diturunkan/gi) || []).length > 1) {
    warn("narratives " + id + " 导语重复‘截至发稿’");
  }
});
const narrCount = Object.keys(narr.rules || {}).length;
if (narrCount < rules.length * 0.6) {
  warn("AI 文案只覆盖 " + narrCount + "/" + rules.length + "，其余走手写兜底");
}

/* ---------- 精修评论 ---------- */
const polish = W.FP_COMMENTS_POLISH || {};
Object.keys(polish).forEach((id) => {
  if (!ids.has(id)) fail("comments-polish 指向不存在的规则 " + id);
  const list = polish[id];
  if (!Array.isArray(list) || list.length < 3 || list.length > 4) {
    fail("comments-polish " + id + " 必须是 3–4 条");
    return;
  }
  const stances = list.map((c) => c && c.stance);
  ["anger", "defend", "observe"].forEach((s) => {
    if (stances.indexOf(s) < 0) fail("comments-polish " + id + " 缺少 " + s);
  });
  list.forEach((c) => {
    if (!c || !c.name || !c.text || !c.zh) fail("comments-polish " + id + " 有缺字段的评论");
  });
  if (list.every((c) => String((c && c.text) || "").length > 100)) {
    warn("comments-polish " + id + " 三条都偏长，像社论而不像评论");
  }
});

/* ---------- 样例 ---------- */
const sampleIds = new Set();
(W.FP_SAMPLES || []).forEach((s) => {
  if (sampleIds.has(s.id)) fail("样例 ID 重复：" + s.id);
  sampleIds.add(s.id);
  if (!countries[s.country]) fail("样例 " + s.id + " 指向未知国家");
  if (!s.text || s.text.length < 10) fail("样例 " + s.id + " 文本过短");
});

/* ---------- 输出 ---------- */
const zeroNote = zero.length ? "\n  空白格示例：" + zero.slice(0, 12).join("、") : "";
console.log("规则 " + rules.length + " 条 / 国家 " + Object.keys(countries).length + " 个");
console.log("事实 " + factItems + " 条 / AI 文案 " + narrCount + " 篇 / 样例 " + (W.FP_SAMPLES || []).length + " 个");
console.log("覆盖空白 " + zero.length + " 格" + zeroNote);
if (warns.length) {
  console.log("\n警告 " + warns.length + " 条：");
  warns.forEach((w) => console.log("  ! " + w));
}
if (errors.length) {
  console.log("\n错误 " + errors.length + " 条：");
  errors.forEach((e) => console.log("  ✗ " + e));
  process.exit(1);
}
console.log("\n自检通过。");
