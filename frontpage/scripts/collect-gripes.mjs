#!/usr/bin/env node
/**
 * 头版 FrontPage · 采集“本地人讨厌什么”参考清单
 *
 * 从 Commisceo Global 的国别商务礼仪指南里抽取 Cultural Taboos / Avoid 段落，
 * 生成 js/data/local-gripes.js，供规则库页展示与撰写规则时参考。
 *
 * 用法：node scripts/collect-gripes.mjs
 */
import { writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "js", "data", "local-gripes.js");

const GUIDES = {
  ID: "indonesia",
  SA: "saudi-arabia",
  DE: "germany",
  VN: "vietnam",
  TH: "thailand",
  JP: "japan",
  KR: "south-korea",
  AE: "uae",
  FR: "france",
  BR: "brazil",
  US: "usa",
  IN: "india",
  NG: "nigeria",
  PL: "poland",
  EG: "egypt",
};

function htmlToLines(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<\/(p|li|h[1-6]|div|tr|br)>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&rsquo;/g, "'")
    .replace(/&mdash;/g, "—")
    .split(/\n+/)
    .map((s) => s.replace(/\s+/g, " ").trim())
    .filter(Boolean);
}

function extractTaboos(lines) {
  const out = [];
  const start = lines.findIndex((l) => /cultural taboos|taboos in|things to avoid|what not to do/i.test(l));
  const pool = start >= 0 ? lines.slice(start + 1, start + 80) : lines;
  const push = (line) => {
    if (/photo by|read more|newsletter|cookie|subscribe/i.test(line)) return;
    const clean = line.replace(/^[•\-–\s]+/, "").trim();
    if (clean.length < 12 || clean.length > 260) return;
    const strong = /^(avoid|do not|don't|never|no\s)/i.test(clean);
    const weak = /avoid|do not|don't|never|offensive|rude|impolite|taboo|not acceptable|should not|inappropriate/i.test(clean);
    if (!strong && !weak) return;
    if (out.includes(clean)) return;
    out.push(clean);
  };
  for (const line of pool) {
    push(line);
    if (out.length >= 10) break;
  }
  if (out.length < 3) {
    for (const line of lines) {
      push(line);
      if (out.length >= 8) break;
    }
  }
  return out;
}

async function main() {
  const data = {};
  for (const [code, slug] of Object.entries(GUIDES)) {
    const url = "https://commisceo-global.com/country-guides/" + slug + "-guide/";
    try {
      const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 FrontPageDemo" } });
      if (!res.ok) { console.warn(code + " HTTP " + res.status + " " + slug); continue; }
      const lines = htmlToLines(await res.text());
      const items = extractTaboos(lines);
      data[code] = { source: url, items: items };
      console.log(code, items.length + " 条");
    } catch (err) {
      console.warn(code + " 失败：" + err.message);
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  const payload =
    "/* 头版 FrontPage · “本地人讨厌什么”参考清单（自动采集，勿手改）\n" +
    " * 来源：Commisceo Global 国别商务礼仪指南（原文摘录，非法律意见）\n" +
    " * 生成时间：" + new Date().toISOString() + "\n" +
    " * 重新生成：node scripts/collect-gripes.mjs\n" +
    " */\n" +
    "window.FP_LOCAL_GRIPES = " + JSON.stringify(data, null, 2) + ";\n";
  writeFileSync(OUT, payload, "utf8");
  console.log("写入 " + path.relative(ROOT, OUT));
}

main().catch((e) => { console.error(e); process.exit(1); });
