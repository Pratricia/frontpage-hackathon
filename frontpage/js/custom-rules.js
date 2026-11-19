/* 头版 FrontPage · 企业自定义规则
 *
 * 存在浏览器 localStorage，加载时并入 FP_RULES；也可以导出 JSON 分发给同事。
 * 字段与内置规则兼容：检测层直接吃 keywords，叙事层用 headline/lede，没有评论就不渲染评论区。
 */
(function (g) {
  "use strict";

  const KEY = "frontpage.customRules.v1";

  function read() {
    try {
      const raw = localStorage.getItem(KEY);
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }

  function write(list) {
    try {
      localStorage.setItem(KEY, JSON.stringify(list));
    } catch (e) {
      /* file:// 或隐私模式下忽略 */
    }
  }

  function splitKeywords(value) {
    return String(value || "")
      .split(/[,，、;；|\n]/)
      .map(function (s) { return s.trim(); })
      .filter(Boolean)
      .slice(0, 12);
  }

  function normalize(input) {
    const country = String(input.country || "").toUpperCase();
    const title = String(input.title || "").trim();
    if (!country || !title) throw new Error("国家和规则标题必填");
    const keywords = splitKeywords(input.keywords);
    if (!keywords.length) throw new Error("至少填一个触发词");
    const severity = Math.max(1, Math.min(3, Number(input.severity) || 2));
    return {
      id: "CUS-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 6),
      country: country,
      category: "custom",
      severity: severity,
      keywords: keywords,
      localKeywords: [],
      query: country + " " + title,
      title: title,
      why: String(input.why || "企业手册标注的本地风险点。").trim(),
      fix: String(input.fix || "按企业手册处理。").trim(),
      headline: String(input.headline || title).trim(),
      headlineZh: title,
      lede: String(input.lede || input.why || title).trim(),
      ledeZh: String(input.ledeZh || input.why || title).trim(),
      comments: [],
      custom: true,
      source: { label: "企业自定义规则", url: "" },
    };
  }

  function pushRule(rule) {
    const rules = g.FP_RULES || [];
    if (!rules.some(function (r) { return r.id === rule.id; })) rules.push(rule);
  }

  function mergeInto() {
    read().forEach(pushRule);
  }

  function add(input) {
    const rule = normalize(input);
    const list = read();
    list.push(rule);
    write(list);
    pushRule(rule);
    return rule;
  }

  function remove(id) {
    const list = read().filter(function (r) { return r.id !== id; });
    write(list);
    const rules = g.FP_RULES || [];
    const at = rules.findIndex(function (r) { return r.id === id; });
    if (at >= 0) rules.splice(at, 1);
  }

  function importJson(text) {
    let data;
    try {
      data = JSON.parse(String(text || ""));
    } catch (e) {
      throw new Error("不是合法 JSON");
    }
    const items = Array.isArray(data) ? data : Array.isArray(data.rules) ? data.rules : [];
    if (!items.length) throw new Error("JSON 里没有规则数组");
    let added = 0;
    const failed = [];
    items.forEach(function (item, i) {
      try {
        add(item);
        added++;
      } catch (err) {
        failed.push("第 " + (i + 1) + " 条：" + err.message);
      }
    });
    return { added: added, failed: failed };
  }

  /* 一行一条：国家|标题|触发词|严重度|为什么|怎么改 */
  function importLines(text) {
    const rows = String(text || "").split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
    let added = 0;
    const failed = [];
    rows.forEach(function (line, i) {
      if (line.startsWith("#") || /^国家\s*[|｜]/.test(line)) return;
      const parts = line.split(/[|｜]/).map(function (s) { return s.trim(); });
      if (parts.length < 6) {
        failed.push("第 " + (i + 1) + " 行：需要 6 列");
        return;
      }
      try {
        add({
          country: parts[0],
          title: parts[1],
          keywords: parts[2],
          severity: parts[3],
          why: parts[4],
          fix: parts[5],
        });
        added++;
      } catch (err) {
        failed.push("第 " + (i + 1) + " 行：" + err.message);
      }
    });
    return { added: added, failed: failed };
  }

  function exportJson() {
    return JSON.stringify(read(), null, 2);
  }

  function template() {
    return JSON.stringify([
      {
        country: "ID",
        title: "示例：递名片必须双手",
        keywords: ["递名片", "kartu nama"],
        severity: 2,
        why: "印尼商务场合习惯双手递名片，单手会被认为不重视对方。",
        fix: "改为双手递出，名片正面朝向对方。",
        headline: "Serahkan Kartu Nama dengan Dua Tangan",
        lede: "Panduan internal perusahaan mencatat bahwa kartu nama sebaiknya diserahkan dengan dua tangan.",
      },
    ], null, 2);
  }

  g.FPCustom = {
    list: read,
    add: add,
    remove: remove,
    importJson: importJson,
    importLines: importLines,
    exportJson: exportJson,
    template: template,
    mergeInto: mergeInto,
  };

  mergeInto();
})(window);
