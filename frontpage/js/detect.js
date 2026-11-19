/* 头版 FrontPage · 检测层：确定性扫描
 * scan(text, country, visualTags) → { hits, sentences, counts, ... }
 * hit.start/end 是原文的字符偏移，画面命中为 null。
 */
(function (global) {
  "use strict";

  const VERSION = "0.1.0";
  const TERMINATORS = "。！？!?；;\n\r";
  const LATIN_RE = /[A-Za-z]/;

  function isTerminator(ch) {
    return TERMINATORS.indexOf(ch) >= 0;
  }

  function isLatinKeyword(kw) {
    return LATIN_RE.test(kw);
  }

  /* 切句：返回 [{ text, start, end }]，start/end 对齐原文 */
  function splitSentences(input) {
    const text = String(input || "");
    const out = [];
    const len = text.length;
    let start = 0;
    let i = 0;

    function push(from, to) {
      let s = from;
      let e = to;
      while (s < e && /\s/.test(text[s])) s++;
      while (e > s && /\s/.test(text[e - 1])) e--;
      if (e > s) out.push({ text: text.slice(s, e), start: s, end: e });
    }

    while (i < len) {
      const ch = text[i];
      let cut = isTerminator(ch);

      if (!cut && ch === ".") {
        const next = text[i + 1];
        const prev = text[i - 1] || "";
        const nextIsBoundary = next === undefined || /\s/.test(next);
        const looksLikeDecimal = /\d/.test(prev) || (next !== undefined && /\d/.test(next));
        if (nextIsBoundary && !looksLikeDecimal) cut = true;
      }

      if (cut) {
        let end = i + 1;
        while (end < len && isTerminator(text[end])) end++;
        push(start, end);
        start = end;
        i = end;
        continue;
      }
      i++;
    }

    if (start < len) push(start, len);
    if (!out.length && text.trim()) out.push({ text: text.trim(), start: 0, end: text.length });
    return out;
  }

  /* 英文关键词命中后向两侧扩到词边界，避免 "wine" 命中 "wineries" 只高亮一半 */
  function expandToWord(text, start, end) {
    const isWord = (c) => c !== undefined && /[A-Za-z0-9'\-]/.test(c);
    let s = start;
    let e = end;
    let guard = 0;
    while (s > 0 && isWord(text[s - 1]) && guard++ < 64) s--;
    guard = 0;
    while (e < text.length && isWord(text[e]) && guard++ < 64) e++;
    return { start: s, end: e };
  }

  function indexOfSentence(sentences, offset) {
    for (let i = 0; i < sentences.length; i++) {
      if (offset >= sentences[i].start && offset < sentences[i].end) return i;
    }
    return sentences.length ? sentences.length - 1 : 0;
  }

  /* 同规则内重叠或紧邻（≤2 字）的命中合并，避免一个短语算成两条 */
  const MERGE_GAP = 2;

  function mergeByRule(hits) {
    const sorted = hits.slice().sort((a, b) => {
      if (a.start !== b.start) return a.start - b.start;
      return b.end - a.end;
    });
    const kept = [];

    sorted.forEach((hit) => {
      let target = null;
      for (let i = kept.length - 1; i >= 0; i--) {
        const k = kept[i];
        if (k.end < hit.start - MERGE_GAP - 1) break;
        if (k.ruleId !== hit.ruleId) continue;
        if (hit.start <= k.end + MERGE_GAP && hit.end >= k.start) {
          target = k;
          break;
        }
      }

      if (!target) {
        kept.push({
          ruleId: hit.ruleId,
          rule: hit.rule,
          keyword: hit.keyword,
          keywords: [hit.keyword],
          start: hit.start,
          end: hit.end,
          severity: hit.severity,
        });
        return;
      }

      target.start = Math.min(target.start, hit.start);
      target.end = Math.max(target.end, hit.end);
      if (target.keywords.indexOf(hit.keyword) < 0) {
        target.keywords.push(hit.keyword);
        target.keyword = target.keywords.join(" + ");
      }
    });

    return kept.sort((a, b) => a.start - b.start);
  }

  function scan(input, country, visualTags) {
    const text = String(input || "");
    const meta = (global.FP_COUNTRIES || {})[country] || null;
    const rules = (global.FP_RULES || []).filter((r) => r.country === country);
    const localTerms = (global.FP_LOCAL_TERMS || {})[country] || [];
    const localByRule = {};
    localTerms.forEach(function (entry) {
      if (entry && entry.ruleId && Array.isArray(entry.terms)) {
        localByRule[entry.ruleId] = entry.terms;
      }
    });
    const sentences = splitSentences(text);
    const lowerText = text.toLowerCase();
    const raw = [];

    rules.forEach((rule) => {
      const keywords = (rule.keywords || [])
        .concat(rule.localKeywords || [])
        .concat(localByRule[rule.id] || []);
      keywords.forEach((kw) => {
        if (!kw) return;
        const latin = isLatinKeyword(kw);
        const haystack = latin ? lowerText : text;
        const needle = latin ? kw.toLowerCase() : kw;

        /* 拉丁字母关键词按“整词”匹配：避免 du 命中 Produkt、Sie 命中 Sehr geehrte */
        if (latin) {
          const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          const re = new RegExp("(^|[^A-Za-z0-9])(" + escaped + ")(?=$|[^A-Za-z0-9])", "g");
          let m;
          while ((m = re.exec(haystack))) {
            const start = m.index + m[1].length;
            raw.push({
              ruleId: rule.id,
              rule,
              keyword: kw,
              start: start,
              end: start + needle.length,
              severity: rule.severity || 1,
            });
            re.lastIndex = start + needle.length;
          }
          return;
        }

        let from = 0;
        while (from <= haystack.length) {
          const idx = haystack.indexOf(needle, from);
          if (idx < 0) break;
          const span = { start: idx, end: idx + needle.length };
          raw.push({
            ruleId: rule.id,
            rule,
            keyword: kw,
            start: span.start,
            end: span.end,
            severity: rule.severity || 1,
          });
          from = idx + needle.length;
        }
      });
    });

    const hits = mergeByRule(raw).map((hit) => ({
      ...hit,
      sources: ["text"],
      sentenceIndex: indexOfSentence(sentences, hit.start),
    }));

    /* 已由文案命中的规则只补来源，不重复计数 */
    const tags = Array.isArray(visualTags) ? visualTags : [];
    const tagSet = new Set(tags.filter(Boolean));
    rules.forEach((rule) => {
      if (!rule.visual || !tagSet.has(rule.visual.tag)) return;
      const existing = hits.find((h) => h.ruleId === rule.id);
      if (existing) {
        if (existing.sources.indexOf("visual") < 0) existing.sources.push("visual");
        return;
      }
      hits.push({
        ruleId: rule.id,
        rule,
        keyword: rule.visual.tag,
        keywords: [rule.visual.tag],
        start: null,
        end: null,
        severity: rule.severity || 1,
        sources: ["visual"],
        sentenceIndex: -1,
      });
    });

    const counts = { 1: 0, 2: 0, 3: 0 };
    hits.forEach((h) => {
      counts[h.severity] = (counts[h.severity] || 0) + 1;
    });

    const maxSeverity = hits.reduce((m, h) => Math.max(m, h.severity), 0);
    const ruleCount = new Set(hits.map((h) => h.ruleId)).size;

    return {
      version: VERSION,
      country,
      meta,
      text,
      sentences,
      hits,
      visualTags: tags,
      counts,
      maxSeverity,
      ruleCount,
      rulePool: rules.length,
    };
  }

  global.FPDetect = { scan, splitSentences, VERSION };
})(window);
