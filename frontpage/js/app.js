/* 头版 FrontPage · 界面层：投递 → 头版 → 归因 */
(function () {
  "use strict";

  const app = document.getElementById("app");
  const COUNTRIES = window.FP_COUNTRIES || {};
  const RULES = window.FP_RULES || [];
  const SAMPLES = window.FP_SAMPLES || [];
  const FACTS = (window.FP_FACTS && window.FP_FACTS.rules) || {};
  const FACTS_COUNTRIES = (window.FP_FACTS && window.FP_FACTS.countries) || {};
  const FACTS_META = (window.FP_FACTS && window.FP_FACTS.meta) || {};
  const NEWSROOM = window.FP_NEWSROOM || {};

  function newsroomFor(code) {
    return Object.assign({}, NEWSROOM.default || {}, NEWSROOM[code] || {});
  }

  /* 国家清单从数据推导，新增国家只改 rules.js */
  const COUNTRY_ORDER = Object.keys(COUNTRIES);
  const REGION_ORDER = ["东南亚", "中东", "欧洲", "北美", "拉美", "非洲", "其他"];
  const KINDS = [
    { id: "ad", label: "广告语" },
    { id: "title", label: "商品标题" },
    { id: "social", label: "社媒帖" },
    { id: "email", label: "商务邮件" },
  ];
  const SEV_LABEL = { 1: "提示", 2: "警告", 3: "引爆" };
  const DRAFT_KEY = "frontpage.draft.v1";

  const state = {
    screen: "input",
    country: "ID",
    kind: "ad",
    text: "",
    result: null,
    prev: null,
    notice: "",
    files: [],
    imageUrl: "",
    imageName: "",
    imageDims: "",
    tags: [],
    vision: null,
    paperView: "both",
  };

  const GROUP_ORDER = ["gesture", "modesty", "religion", "politics", "symbol", "child"];
  const GROUP_ZH = {
    gesture: "手势与身体",
    modesty: "着装与发型",
    religion: "宗教与饮食",
    politics: "政治与符号",
    symbol: "政治与符号",
    child: "儿童与代言",
    custom: "企业规则",
  };

  const CAT_LABEL = {
    gesture: "身体",
    modesty: "着装",
    religion: "宗教",
    politics: "政治",
    symbol: "符号",
    child: "儿童",
    legal: "宣称",
    tone: "语气",
    time: "时间",
    language: "语言",
  };

  const KIND_ZH = {
    ad: "广告语",
    title: "商品页",
    social: "社媒帖",
    email: "商务邮件",
  };

  const STANCE_ZH = { anger: "愤怒", defend: "辩护", observe: "旁观" };

  const INCIDENT_ZH = {
    head: "事件进展",
    d1: "第一天",
    t1: "品牌在官方渠道发布素材。",
    d2: "第二天",
    t2: "用户截图传播，批评扩散。",
    now: "现在",
    unanswered: "品牌尚未回应。",
    removed: "相关素材已下架。",
    apologized: "品牌已作出道歉。",
  };

  function zhIncident(inc) {
    if (!inc) return null;
    const t = INCIDENT_ZH[inc.status] || INCIDENT_ZH.unanswered;
    return {
      head: INCIDENT_ZH.head,
      status: inc.status,
      rows: [
        { when: INCIDENT_ZH.d1, text: INCIDENT_ZH.t1 },
        { when: INCIDENT_ZH.d2, text: INCIDENT_ZH.t2 },
        { when: INCIDENT_ZH.now, text: t },
      ],
    };
  }

  const ZH_DOW = ["日", "一", "二", "三", "四", "五", "六"];

  function zhDate(iso) {
    const d = new Date(iso || Date.now());
    if (isNaN(d.getTime())) return "";
    return (
      d.getFullYear() + "年" + (d.getMonth() + 1) + "月" + d.getDate() + "日 星期" +
      ZH_DOW[d.getDay()]
    );
  }

  function zhIssue(iso) {
    const d = new Date(iso || Date.now());
    if (isNaN(d.getTime())) return "";
    const start = new Date(d.getFullYear(), 0, 0);
    return "第 " + Math.floor((d - start) / 86400000) + " 期";
  }

  function zhRule(rule) {
    return Object.assign({}, rule, {
      headline: rule.headlineZh || rule.headline,
      lede: rule.ledeZh || rule.lede,
    });
  }

  const ZH_RAIL_TITLE = "简讯";



  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function ruleById(id) {
    return RULES.find(function (r) {
      return r.id === id;
    });
  }

  /* 事实层：知乎检索结果；没有数据就不渲染链接 */
  function factItemsHtml(items) {
    return items
      .map(function (f) {
        return (
          "<li>" +
          '<a href="' + esc(f.url) + '" target="_blank" rel="noopener noreferrer">' +
          esc(f.title) + "</a>" +
          '<span class="facts-meta">' +
          (Number(f.voteup) || 0) + " 赞同 · " + esc(f.author || "知乎用户") +
          "</span></li>"
        );
      })
      .join("");
  }

  function factsBlock(ruleId) {
    const list = (FACTS[ruleId] || []).filter(function (f) {
      return f && /^https?:\/\//.test(f.url || "");
    });
    if (!list.length) return "";
    const shown = list.slice(0, 3);
    const rest = list.slice(3);
    return (
      '<div class="facts">' +
      '<div class="facts-head">知乎相关讨论 · ' + list.length + ' 条' +
      '<span class="facts-src">zhihu_search</span></div>' +
      '<p class="facts-note">外部来源标题与摘要，仅用于核对；不代表本产品引用法条或指向真实机构。</p>' +
      "<ul>" + factItemsHtml(shown) + "</ul>" +
      (rest.length
        ? '<details class="facts-more"><summary>展开另外 ' + rest.length + " 条</summary>" +
          "<ul>" + factItemsHtml(rest) + "</ul></details>"
        : "") +
      "</div>"
    );
  }

  function countryFactsHtml(code) {
    const list = (FACTS_COUNTRIES[code] || []).filter(function (f) {
      return f && /^https?:\/\//.test(f.url || "");
    });
    if (!list.length) return "";
    const shown = list.slice(0, 3);
    const rest = list.slice(3);
    return (
      '<div class="facts facts-country">' +
      '<div class="facts-head">这个市场的禁忌参考 · ' + list.length + ' 条' +
      '<span class="facts-src">zhihu_search</span></div>' +
      '<p class="facts-note">外部来源标题与摘要，仅用于核对；不代表本产品引用法条或指向真实机构。</p>' +
      '<p class="facts-lead">不限某一条规则：凡是当地禁忌、失礼、容易让人不适的内容都收在这里。</p>' +
      "<ul>" + factItemsHtml(shown) + "</ul>" +
      (rest.length
        ? '<details class="facts-more"><summary>展开另外 ' + rest.length + " 条</summary>" +
          "<ul>" + factItemsHtml(rest) + "</ul></details>"
        : "") +
      "</div>"
    );
  }

  function factCountFor(result) {
    return result.scan.hits.reduce(function (n, h) {
      return n + ((FACTS[h.ruleId] || []).length);
    }, 0);
  }

  function kindLabel(id) {
    const k = KINDS.find(function (x) {
      return x.id === id;
    });
    return k ? k.label : id;
  }

  function countryName(code) {
    return (COUNTRIES[code] && COUNTRIES[code].name) || code;
  }

  /* 把命中区间画成 <mark>，输入文本全部转义 */
  function highlightSource(text, hits) {
    const sorted = hits
      .filter(function (h) {
        return h.start != null && h.end != null;
      })
      .sort(function (a, b) {
        return a.start - b.start;
      });
    let out = "";
    let cursor = 0;
    sorted.forEach(function (hit) {
      if (hit.start < cursor) return;
      out += esc(text.slice(cursor, hit.start));
      out +=
        '<mark class="sev' +
        hit.severity +
        '" title="' +
        esc(hit.ruleId + " · " + hit.rule.title) +
        '">' +
        esc(text.slice(hit.start, hit.end)) +
        "</mark>";
      cursor = hit.end;
    });
    out += esc(text.slice(cursor));
    return out;
  }

  function highlightMarker(sentence, marker, severity) {
    return (
      esc(sentence.slice(0, marker.start)) +
      '<mark class="sev' + severity + ' sev-marker">' +
      esc(sentence.slice(marker.start, marker.end)) +
      "</mark>" +
      esc(sentence.slice(marker.end))
    );
  }

  /* 只截命中词前后一小段，边缘吸附到标点 */
  const EDGE = /[\s，。、；：！？,.;:!?…（）()「」“”'"—·]/;

  function quoteSnippet(sentence, marker, severity, radius) {
    const r = radius || 16;
    const len = sentence.length;
    let from = Math.max(0, marker.start - r);
    let to = Math.min(len, marker.end + r);

    /* 离句首/句尾很近时直接铺满，不制造没必要的省略号 */
    if (from <= 6) from = 0;
    if (len - to <= 6) to = len;

    if (from > 0) {
      for (let i = from; i < Math.min(len, from + 8); i++) {
        if (EDGE.test(sentence[i - 1])) {
          from = i;
          break;
        }
      }
    }
    if (to < len) {
      for (let i = to; i < Math.min(len, to + 8); i++) {
        if (EDGE.test(sentence[i])) {
          to = i + 1;
          break;
        }
      }
    }

    const windowText = sentence.slice(from, to);
    const local = {
      start: Math.max(0, marker.start - from),
      end: Math.max(1, Math.min(marker.end - from, windowText.length)),
    };
    const pre = from > 0 ? "…" : "";
    const post = to < len ? "…" : "";
    return pre + highlightMarker(windowText, local, severity) + post;
  }

  function initials(name) {
    const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "?";
    if (parts.length >= 2 && /^[A-Za-z]/.test(parts[0]) && /^[A-Za-z]/.test(parts[1])) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return Array.from(parts.join("")).slice(0, 2).join("");
  }

  function saveDraft() {
    try {
      localStorage.setItem(
        DRAFT_KEY,
        JSON.stringify({ text: state.text, country: state.country, kind: state.kind })
      );
    } catch (err) {
      /* file:// 或隐私模式下可能不可用，忽略 */
    }
  }

  function loadDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) return;
      const d = JSON.parse(raw);
      if (d && typeof d.text === "string") state.text = d.text;
      if (d && COUNTRIES[d.country]) state.country = d.country;
      if (d && KINDS.some((k) => k.id === d.kind)) state.kind = d.kind;
    } catch (err) {
      /* 忽略损坏的草稿 */
    }
  }

  function scrollTop() {
    window.scrollTo(0, 0);
  }

  /* ---------------- 流程 ---------------- */

  function submit() {
    const text = (state.text || "").trim();
    const tags = state.tags.slice();
    if (!text && !tags.length && !state.imageUrl) {
      state.notice = "先写一句要发出去的话、导入一份素材，或上传一张图片。";
      renderInput();
      return;
    }
    state.notice = "";
    const next = window.FPNarrate.compose({
      text: text,
      country: state.country,
      kind: state.kind,
      visualTags: tags,
    });
    state.prev =
      state.result && state.result.country === next.country ? state.result : null;
    state.result = next;
    state.screen = "paper";
    saveDraft();
    render();
    scrollTop();
  }

  function runSample(sample) {
    state.text = sample.text;
    state.country = sample.country;
    state.kind = sample.kind;
    state.tags = [];
    submit();
  }

  function toInput(keepText) {
    if (!keepText) {
      state.text = "";
      state.tags = [];
      state.files = [];
      if (state.imageUrl) URL.revokeObjectURL(state.imageUrl);
      state.imageUrl = "";
      state.imageName = "";
      state.imageDims = "";
      state.vision = null;
      visionSeq++;
    }
    state.screen = "input";
    state.notice = "";
    render();
    scrollTop();
  }

  function toPaper() {
    if (!state.result) return;
    state.screen = "paper";
    render();
    scrollTop();
  }

  function toTimeline() {
    if (!state.result) return;
    state.screen = "timeline";
    render();
    scrollTop();
  }

  /* ---------------- 屏幕 1：投递 ---------------- */

  function visualGroups() {
    const map = new Map();
    RULES.filter(function (r) {
      return r.country === state.country && r.visual;
    }).forEach(function (r) {
      const key = GROUP_ZH[r.category] ? r.category : "other";
      if (!map.has(key)) {
        map.set(key, { key: key, label: GROUP_ZH[r.category] || "其他", items: [] });
      }
      map.get(key).items.push({
        tag: r.visual.tag,
        hint: r.visual.hint,
        ruleId: r.id,
        severity: r.severity,
      });
    });
    return Array.from(map.values()).sort(function (a, b) {
      const ia = GROUP_ORDER.indexOf(a.key);
      const ib = GROUP_ORDER.indexOf(b.key);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    });
  }

  let fileSeq = 0;

  const OCR_LANG = {
    ID: "ind+eng+chi_sim",
    SA: "ara+eng+chi_sim",
    AE: "ara+eng+chi_sim",
    EG: "ara+eng+chi_sim",
    DE: "deu+eng+chi_sim",
    FR: "fra+eng+chi_sim",
    BR: "por+eng+chi_sim",
    JP: "jpn+eng+chi_sim",
    KR: "kor+eng+chi_sim",
    PL: "pol+eng+chi_sim",
    IN: "hin+eng+chi_sim",
    TH: "tha+eng+chi_sim",
    VN: "vie+eng+chi_sim",
    NG: "eng+chi_sim",
    US: "eng+chi_sim",
  };

  function visionLangs() {
    return OCR_LANG[state.country] || "eng+chi_sim";
  }

  let visionSeq = 0;

  function currentVisualTags() {
    const set = {};
    visualGroups().forEach(function (g) {
      g.items.forEach(function (t) { set[t.tag] = true; });
    });
    return set;
  }

  function applyVisionTags() {
    if (!state.vision || state.vision.status !== "done") return;
    const available = currentVisualTags();
    const applied = [];
    const unavailable = [];
    (state.vision.tags || []).forEach(function (tag) {
      if (available[tag]) {
        if (state.tags.indexOf(tag) < 0) state.tags.push(tag);
        applied.push(tag);
      } else {
        unavailable.push(tag);
      }
    });
    state.vision.applied = applied;
    state.vision.unavailable = unavailable;
  }

  function setVisionStatus(message) {
    const el = document.getElementById("vision-status");
    if (el) el.textContent = message;
    if (state.vision) state.vision.message = message;
  }

  function visionWarmed() {
    try { return localStorage.getItem("fp.vision.warmed") === "1"; } catch (err) { return false; }
  }

  function markVisionWarmed() {
    try { localStorage.setItem("fp.vision.warmed", "1"); } catch (err) { /* ignore */ }
  }

  async function runVision(file) {
    const seq = ++visionSeq;
    const firstRun = !visionWarmed();
    state.vision = {
      status: "loading",
      firstRun: firstRun,
      message: "正在识别图片…",
      tags: [],
      reasons: [],
      objects: [],
      text: "",
    };
    renderInput();

    try {
      const res = await window.FPVision.analyze(file, function (p) {
        if (seq !== visionSeq || !state.imageUrl) return;
        const base = p && p.message ? p.message : "正在识别图片…";
        setVisionStatus(base + (firstRun ? " · 首次加载本地模型约 20–40 秒，之后会快" : ""));
      }, visionLangs());
      if (seq !== visionSeq || !state.imageUrl) return;
      if (!res.modelError && !res.ocrError) markVisionWarmed();

      state.vision = {
        status: "done",
        firstRun: false,
        message: "识别完成",
        tags: res.tags || [],
        reasons: res.reasons || [],
        objects: res.objects || [],
        text: res.text || "",
        ocrError: res.ocrError || "",
        modelError: res.modelError || "",
      };
      applyVisionTags();

      if (res.text && !state.text.trim()) {
        state.text = res.text;
        state.notice = "已从海报中识别出文字并填入文案，可继续修改。";
      } else if (!res.tags.length && !res.text) {
        state.notice = "已识别图片，但没有命中可自动判断的画面要素；可以在下方手动补充。";
      }
      renderInput();
    } catch (err) {
      if (seq !== visionSeq) return;
      state.vision = {
        status: "error",
        message: "自动识别失败：" + err.message,
        tags: [],
        reasons: [],
        objects: [],
        text: "",
      };
      renderInput();
    }
  }

  async function handleFiles(fileList) {
    const list = Array.prototype.slice.call(fileList || []);
    if (!list.length) return;

    state.busy = true;
    state.notice = "";
    renderInput();

    const MAX = (window.FPIngest && window.FPIngest.MAX_TEXT) || 8000;
    let lastImageFile = null;

    for (let i = 0; i < list.length; i++) {
      const file = list[i];
      try {
        const res = await window.FPIngest.readFile(file, { lang: visionLangs() });
        if (res.kind === "text") {
          const head = state.text.replace(/\s+$/, "");
          state.text = (head ? head + "\n\n" : "") + res.text;
          if (state.text.length > MAX) state.text = state.text.slice(0, MAX);
          state.files.push({
            id: ++fileSeq,
            name: file.name,
            kind: "text",
            label: res.label,
            chars: res.chars,
            sizeKb: res.sizeKb,
            clipped: res.clipped,
          });
          if (res.ocr) {
            state.notice = res.ocrMode === "browser"
              ? "扫描件 PDF 已用浏览器 OCR 兜底识别（质量可能略低），可检查后修改。"
              : "扫描件 PDF 已用本机 OCR 识别文字，可能有少量误差。";
          } else if (res.clipped) {
            state.notice = "素材较长，已截取前 " + MAX + " 字参与判定。";
          } else if (head) {
            state.notice = "已把「" + file.name + "」的内容追加到现有文案后面。";
          }
        } else {
          if (state.imageUrl) URL.revokeObjectURL(state.imageUrl);
          state.imageUrl = res.url;
          state.imageName = file.name;
          state.imageDims = res.width + " × " + res.height;
          lastImageFile = file;
          state.files.push({
            id: ++fileSeq,
            name: file.name,
            kind: "image",
            label: res.label,
            chars: 0,
            sizeKb: res.sizeKb,
            dims: state.imageDims,
          });
        }
      } catch (err) {
        state.files.push({
          id: ++fileSeq,
          name: file.name,
          kind: "error",
          label: "ERR",
          error: err.message,
        });
      }
    }

    state.busy = false;
    saveDraft();
    renderInput();
    if (lastImageFile) runVision(lastImageFile);
  }

  function removeFile(id) {
    const target = state.files.find(function (f) {
      return f.id === id;
    });
    if (!target) return;
    if (target.kind === "image") {
      if (state.imageUrl) URL.revokeObjectURL(state.imageUrl);
      state.imageUrl = "";
      state.imageName = "";
      state.imageDims = "";
      state.tags = [];
      state.vision = null;
      visionSeq++;
    }
    state.files = state.files.filter(function (f) {
      return f.id !== id;
    });
    renderInput();
  }

  function fileListHtml() {
    if (!state.files.length) return "";
    return (
      '<ul class="filelist">' +
      state.files
        .map(function (f) {
          if (f.kind === "error") {
            return (
              '<li class="file-item is-error"><span class="file-kind">' +
              esc(f.label) +
              "</span><span class=\"file-name\">" +
              esc(f.name) +
              '</span><span class="file-meta">' +
              esc(f.error) +
              '</span><button type="button" class="file-del" data-remove="' +
              f.id +
              '" title="移除">✕</button></li>'
            );
          }
          const meta =
            f.kind === "image"
              ? esc(f.dims) + " · " + f.sizeKb + " KB"
              : f.chars + " 字" + (f.clipped ? "（已截取）" : "") + " · " + f.sizeKb + " KB";
          return (
            '<li class="file-item"><span class="file-kind">' +
            esc(f.label) +
            "</span><span class=\"file-name\">" +
            esc(f.name) +
            '</span><span class="file-meta">' +
            meta +
            '</span><button type="button" class="file-del" data-remove="' +
            f.id +
            '" title="移除">✕</button></li>'
          );
        })
        .join("") +
      "</ul>"
    );
  }

  /* 输入卡内的文件条：和文本框同属一张卡，不再单独一块 */
  function fileStripHtml() {
    return (
      '<div class="desk-files">' +
      '<label class="dropzone' +
      (state.busy ? " is-busy" : "") +
      '" id="dropzone">' +
      '<input type="file" id="filepicker" multiple accept=".txt,.md,.markdown,.csv,.json,.docx,.pdf,.png,.jpg,.jpeg,.webp,.gif,.avif">' +
      '<span class="drop-title">' +
      (state.busy ? "正在解析…" : "＋ 拖入或选择文件：txt · docx · pdf · 图片") +
      "</span>" +
      "</label>" +
      fileListHtml() +
      "</div>"
    );
  }

  function visualPanelHtml() {
    if (!state.imageUrl) return "";
    const groups = visualGroups();
    const v = state.vision;
    const OBJ_ZH = {
      person: "人物", bottle: "瓶子", "wine glass": "酒杯", cup: "杯子",
      "coffee mug": "杯子", "dining table": "餐桌", dog: "动物", cake: "蛋糕", sandwich: "三明治",
      "hot dog": "热狗", pizza: "披萨", donut: "甜甜圈", bowl: "碗",
      "beer glass": "啤酒杯", "beer bottle": "啤酒瓶", "wine bottle": "葡萄酒瓶",
      "cocktail shaker": "调酒器", bikini: "泳装", "swimming trunks": "泳裤",
      maillot: "连体泳衣", hog: "猪", "wild boar": "野猪", menu: "菜单/海报",
      "comic book": "海报素材", "book jacket": "海报素材", envelope: "海报素材",
    };
    const seen = {};
    const objLabels = [];
    if (v && v.objects) {
      v.objects.forEach(function (o) {
        const zh = OBJ_ZH[o.label] ||
          (/(book jacket|comic book|menu|packet|envelope|web site|website|internet site)/i.test(o.label) ? "海报素材" : o.label);
        if (!seen[zh] && objLabels.length < 6) {
          seen[zh] = true;
          objLabels.push(zh);
        }
      });
    }
    let visionLine = "上传后会自动识别画面和文字。";
    if (v && v.status === "loading") {
      visionLine = v.message || "正在识别图片…";
      if (v.firstRun) visionLine += " · 首次加载本地模型约 20–40 秒，之后会快";
    } else if (v && v.status === "error") visionLine = v.message + "（仍可手动勾选）";
    else if (v && v.status === "done") {
      visionLine = objLabels.length
        ? "自动识别到：" + objLabels.join("、")
        : "自动识别完成，未识别到明确物体";
      if (v.applied && v.applied.length) {
        visionLine += " · 自动勾选：" + v.applied.join("、");
      } else if (v.unavailable && v.unavailable.length) {
        visionLine += " · 识别到 " + v.unavailable.join("、") + "，但当前市场没有对应画面规则";
      }
      if (v.modelError) visionLine += " · 画面模型加载失败，可重新上传";
    }
    const autoCount = state.tags.length;
    return (
      '<div class="visual">' +
      '<div class="visual-head"><span class="field-label">画面里有什么</span>' +
      '<span class="visual-hint">自动识别，可调整</span></div>' +
      '<div class="vision-box' + (v && v.status ? " is-" + v.status : "") + '">' +
      '<div class="vision-line" id="vision-status">' + esc(visionLine) + "</div>" +
      (v && v.status === "done" && v.text
        ? '<details class="vision-text"><summary>识别到的文字</summary><p>' +
          esc(v.text.slice(0, 220)) + "</p></details>"
        : "") +
      "</div>" +
      '<div class="visual-body">' +
      '<figure class="thumb"><img src="' +
      esc(state.imageUrl) +
      '" alt="导入的素材图片"><figcaption>' +
      esc(state.imageName) +
      (state.imageDims ? " · " + esc(state.imageDims) : "") +
      "</figcaption></figure>" +
      '<details class="visual-all"' + (autoCount ? "" : " open") +
      '><summary>手动调整全部要素' + (autoCount ? "（已自动勾选 " + autoCount + " 项）" : "") +
      '</summary><div class="vgrid">' +
      groups
        .map(function (g) {
          return (
            '<div class="vg"><div class="vg-title">' +
            esc(g.label) +
            "</div>" +
            g.items
              .map(function (t) {
                const on = state.tags.indexOf(t.tag) >= 0;
                return (
                  '<label class="tagbox" title="' +
                  esc(t.hint) +
                  '"><input type="checkbox" data-tag="' +
                  esc(t.tag) +
                  '"' +
                  (on ? " checked" : "") +
                  '><span class="tagbox-t">' +
                  esc(t.tag) +
                  '</span><span class="sev-chip sev' +
                  t.severity +
                  '">' +
                  esc(SEV_LABEL[t.severity] || "提示") +
                  "</span></label>"
                );
              })
              .join("") +
            "</div>"
          );
        })
        .join("") +
      "</div></details></div>" +
      "</div>"
    );
  }

  function countriesByRegion() {
    const map = new Map();
    COUNTRY_ORDER.forEach(function (code) {
      const c = COUNTRIES[code];
      if (!c) return;
      const region = c.region || "其他";
      if (!map.has(region)) map.set(region, []);
      map.get(region).push(code);
    });
    return Array.from(map.entries()).sort(function (a, b) {
      const ia = REGION_ORDER.indexOf(a[0]);
      const ib = REGION_ORDER.indexOf(b[0]);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    });
  }

  function countryPickerHtml() {
    const cur = COUNTRIES[state.country] || { code: state.country, name: state.country };
    return (
      '<div class="country-pick" id="countrypick">' +
      '<button type="button" class="pick-btn" id="pickbtn" aria-haspopup="listbox" aria-expanded="false">' +
      '<span class="flag">' + esc(cur.code || state.country) + "</span>" +
      '<span class="pick-name">' + esc(cur.name) + "</span>" +
      '<span class="pick-caret">▾</span>' +
      "</button>" +
      '<div class="pick-panel" id="pickpanel" hidden>' +
      '<div class="pick-search">' +
      '<input id="pickq" type="text" placeholder="搜索国家 / 代码 / 报纸名" autocomplete="off" aria-label="搜索国家">' +
      "</div>" +
      '<div class="pick-list" id="picklist" role="listbox" aria-label="选择目标国家">' +
      countriesByRegion()
        .map(function (entry) {
          return (
            '<div class="pick-group">' +
            '<div class="pick-group-title">' + esc(entry[0]) + "</div>" +
            entry[1]
              .map(function (code) {
                const c = COUNTRIES[code];
                const n = RULES.filter(function (r) {
                  return r.country === code;
                }).length;
                const on = code === state.country;
                const haystack = [code, c.name, c.en || "", newsroomFor(code).mastheadName || "", c.langLabel || ""].join(" ");
                return (
                  '<button type="button" class="pick-item' + (on ? " is-on" : "") +
                  '" role="option" aria-selected="' + (on ? "true" : "false") +
                  '" data-pick="' + code +
                  '" data-search="' + esc(haystack) + '">' +
                  '<span class="flag">' + esc(c.code || code) + "</span>" +
                  '<span class="pick-item-name">' + esc(c.name) + "</span>" +
                  '<span class="pick-meta">' + n + " 条</span>" +
                  "</button>"
                );
              })
              .join("") +
            "</div>"
          );
        })
        .join("") +
      '<p class="pick-empty" hidden>没有匹配的国家</p>' +
      "</div></div></div>"
    );
  }

  function chooseCountry(code) {
    if (!COUNTRIES[code]) return;
    const kept = state.tags.filter(function (tag) {
      return RULES.some(function (r) {
        return r.country === code && r.visual && r.visual.tag === tag;
      });
    });
    const dropped = state.tags.length - kept.length;
    state.tags = kept;
    state.country = code;
    applyVisionTags();
    state.notice = dropped
      ? "切换国家后，" + dropped + " 个画面要素在该市场不适用，已自动取消勾选。"
      : "";
    saveDraft();
    renderInput(false);
    const btn = document.getElementById("pickbtn");
    if (btn) btn.focus();
  }

  function wirePicker() {
    const btn = document.getElementById("pickbtn");
    const panel = document.getElementById("pickpanel");
    const input = document.getElementById("pickq");
    const list = document.getElementById("picklist");
    if (!btn || !panel || !input || !list) return;

    function close() {
      panel.hidden = true;
      btn.setAttribute("aria-expanded", "false");
    }

    function filter(value) {
      const needle = String(value || "").trim().toLowerCase();
      let groups = 0;
      Array.prototype.forEach.call(list.querySelectorAll(".pick-group"), function (group) {
        let any = false;
        Array.prototype.forEach.call(group.querySelectorAll(".pick-item"), function (item) {
          const hit = !needle || (item.getAttribute("data-search") || "").toLowerCase().indexOf(needle) >= 0;
          item.hidden = !hit;
          if (hit) any = true;
        });
        group.hidden = !any;
        if (any) groups++;
      });
      const empty = list.querySelector(".pick-empty");
      if (empty) empty.hidden = groups > 0;
    }

    function visibleItems() {
      return Array.prototype.filter.call(list.querySelectorAll(".pick-item"), function (item) {
        return !item.hidden;
      });
    }

    function setActive(item) {
      Array.prototype.forEach.call(list.querySelectorAll(".pick-item"), function (x) {
        x.classList.toggle("is-active", x === item);
      });
      if (item) item.scrollIntoView({ block: "nearest" });
    }

    btn.addEventListener("click", function () {
      if (!panel.hidden) {
        close();
        return;
      }
      panel.hidden = false;
      btn.setAttribute("aria-expanded", "true");
      input.value = "";
      filter("");
      setActive(null);
      input.focus();
    });

    input.addEventListener("input", function () {
      filter(input.value);
      setActive(null);
    });

    input.addEventListener("keydown", function (e) {
      const items = visibleItems();
      if (!items.length) return;
      const current = items.findIndex(function (x) {
        return x.classList.contains("is-active");
      });

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive(items[Math.min(items.length - 1, current + 1)]);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive(items[Math.max(0, current - 1)]);
      } else if (e.key === "Enter") {
        e.preventDefault();
        const pick = current >= 0 ? items[current] : items[0];
        if (pick) {
          close();
          chooseCountry(pick.getAttribute("data-pick"));
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        close();
        btn.focus();
      }
    });

    list.addEventListener("click", function (e) {
      const item = e.target.closest("[data-pick]");
      if (!item) return;
      close();
      chooseCountry(item.getAttribute("data-pick"));
    });
  }

  function renderInput(shouldFocus) {
    const meta = COUNTRIES[state.country] || { code: "", name: state.country };
    const totalRules = RULES.length;

    app.innerHTML =
      '<section class="screen screen-input">' +
      '<div class="hero">' +
      '<h1 class="hero-title">发出去之前，<br><span>先看它会变成什么新闻。</span></h1>' +
      '<p class="hero-sub">粘贴文案、拖入文件，看它在目标市场会长成什么样。</p>' +
      "</div>" +

      '<div class="desk" id="desk">' +
      '<div class="desk-head"><span class="field-label">你的文案或素材</span>' +
      '<span class="desk-count"><b id="cc">0</b> 字</span></div>' +
      '<textarea id="composer" spellcheck="false" autocomplete="off" placeholder="直接粘贴或输入文案。例：我们最懂东南亚市场！这款零食不含猪肉，左手也能轻松拿取。"></textarea>' +
      fileStripHtml() +
      '<div class="desk-bar">' +
      countryPickerHtml() +
      '<label class="selectbox"><span>内容类型</span>' +
      '<select id="kind">' +
      KINDS.map(function (k) {
        return (
          '<option value="' + k.id + '"' + (k.id === state.kind ? " selected" : "") + ">" + k.label + "</option>"
        );
      }).join("") +
      "</select></label>" +
      '<button type="button" class="btn-primary" id="go">发布（预演）<kbd>Ctrl + ↵</kbd></button>' +
      "</div>" +
      "</div>" +

      visualPanelHtml() +

      (state.notice ? '<p class="notice">' + esc(state.notice) + "</p>" : "") +

      '<div class="samples">' +
      '<p class="samples-title">试用样例</p>' +
      '<div class="chips">' +
      SAMPLES.map(function (s) {
        return (
          '<button type="button" class="chip-sample" data-sample="' +
          s.id +
          '"><span class="flag">' +
          ((COUNTRIES[s.country] && COUNTRIES[s.country].code) || s.country) +
          "</span>" +
          esc(s.label) +
          '<span class="hint">' +
          esc(s.hint) +
          "</span></button>"
        );
      }).join("") +
      "</div></div>" +

      '<p class="rulepool">' +
      totalRules +
      " 条规则 · 目标市场：" +
      esc(meta.name) +
      "</p>" +
      "</section>";

    const ta = document.getElementById("composer");
    const cc = document.getElementById("cc");
    ta.value = state.text;
    cc.textContent = String(state.text.length);

    ta.addEventListener("input", function () {
      state.text = ta.value;
      cc.textContent = String(ta.value.length);
      saveDraft();
    });

    ta.addEventListener("keydown", function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        submit();
      }
    });

    wirePicker();

    document.getElementById("kind").addEventListener("change", function (e) {
      state.kind = e.target.value;
      saveDraft();
    });

    document.getElementById("go").addEventListener("click", submit);

    const picker = document.getElementById("filepicker");
    const dropzone = document.getElementById("dropzone");
    const desk = document.getElementById("desk");

    picker.addEventListener("change", function () {
      handleFiles(picker.files);
      picker.value = "";
    });

    /* 整张输入卡都可以接文件，不只是那条虚线 */
    let dragDepth = 0;

    function dragOn() {
      dropzone.classList.add("is-over");
      desk.classList.add("is-over");
    }

    function dragOff() {
      dragDepth = 0;
      dropzone.classList.remove("is-over");
      desk.classList.remove("is-over");
    }

    desk.addEventListener("dragenter", function (e) {
      e.preventDefault();
      dragDepth++;
      dragOn();
    });
    desk.addEventListener("dragover", function (e) {
      e.preventDefault();
    });
    desk.addEventListener("dragleave", function (e) {
      e.preventDefault();
      dragDepth = Math.max(0, dragDepth - 1);
      /* 在卡片内部的子元素之间移动也会触发 dragleave，别让高亮闪 */
      if (!dragDepth) dragOff();
    });
    desk.addEventListener("drop", function (e) {
      e.preventDefault();
      dragOff();
      if (e.dataTransfer && e.dataTransfer.files) handleFiles(e.dataTransfer.files);
    });

    Array.prototype.forEach.call(
      document.querySelectorAll("[data-remove]"),
      function (btn) {
        btn.addEventListener("click", function (e) {
          e.preventDefault();
          removeFile(Number(btn.getAttribute("data-remove")));
        });
      }
    );

    Array.prototype.forEach.call(
      document.querySelectorAll("[data-tag]"),
      function (box) {
        box.addEventListener("change", function () {
          const tag = box.getAttribute("data-tag");
          if (box.checked) {
            if (state.tags.indexOf(tag) < 0) state.tags.push(tag);
          } else {
            state.tags = state.tags.filter(function (t) {
              return t !== tag;
            });
          }
        });
      }
    );

    Array.prototype.forEach.call(
      document.querySelectorAll("[data-sample]"),
      function (btn) {
        btn.addEventListener("click", function () {
          const s = SAMPLES.find(function (x) {
            return x.id === btn.getAttribute("data-sample");
          });
          if (s) runSample(s);
        });
      }
    );

    if (shouldFocus !== false) ta.focus();
  }

  /* ---------------- 屏幕 2：头版 ---------------- */

  function compareBanner() {
    const prev = state.prev;
    const cur = state.result;
    if (!prev || !cur) return "";

    const prevIds = prev.scan.hits.map(function (h) {
      return h.ruleId;
    });
    const curIds = cur.scan.hits.map(function (h) {
      return h.ruleId;
    });
    const fixed = prevIds.filter(function (id, i) {
      return prevIds.indexOf(id) === i && curIds.indexOf(id) < 0;
    });
    const added = curIds.filter(function (id, i) {
      return curIds.indexOf(id) === i && prevIds.indexOf(id) < 0;
    });

    const delta = cur.scan.hits.length - prev.scan.hits.length;
    if (!fixed.length && !added.length) {
      return (
        '<div class="compare"><b>对比上一版</b><span>命中数量没变（' +
        prev.scan.hits.length +
        " → " +
        cur.scan.hits.length +
        "），动过的句子没有被规则识别到差异。</span></div>"
      );
    }

    const fixedText = fixed
      .map(function (id) {
        const r = ruleById(id);
        return r ? r.title : id;
      })
      .join("、");
    const addedText = added
      .map(function (id) {
        const r = ruleById(id);
        return r ? r.title : id;
      })
      .join("、");

    const head =
      delta < 0
        ? "少 " + Math.abs(delta) + " 处"
        : delta > 0
        ? "多 " + delta + " 处"
        : "数量不变";

    return (
      '<div class="compare"><b>' +
      head +
      "</b><span>" +
      prev.scan.hits.length +
      " 处 → " +
      cur.scan.hits.length +
      " 处" +
      (fixedText ? " · 已修掉：" + esc(fixedText) : "") +
      (addedText ? " · 新增：" + esc(addedText) : "") +
      "</span></div>"
    );
  }

  const TIME_LABELS = {
    en: { m: "12m ago", h: "3h ago", d: "yesterday", d2: "2d ago" },
    id: { m: "12 mnt lalu", h: "3 jam lalu", d: "kemarin", d2: "2 hari lalu" },
    de: { m: "vor 12 Min.", h: "vor 3 Std.", d: "gestern", d2: "vor 2 Tagen" },
    fr: { m: "il y a 12 min", h: "il y a 3 h", d: "hier", d2: "il y a 2 j" },
    pt: { m: "há 12 min", h: "há 3 h", d: "ontem", d2: "há 2 dias" },
    ja: { m: "12分前", h: "3時間前", d: "昨日", d2: "2日前" },
    ko: { m: "12분 전", h: "3시간 전", d: "어제", d2: "2일 전" },
    pl: { m: "12 min temu", h: "3 godz. temu", d: "wczoraj", d2: "2 dni temu" },
    ar: { m: "قبل 12 دقيقة", h: "قبل 3 ساعات", d: "أمس", d2: "قبل يومين" },
    zh: { m: "12 分钟前", h: "3 小时前", d: "昨天", d2: "2 天前" },
  };

  function commentTime(lang, likes) {
    const t = TIME_LABELS[lang] || TIME_LABELS.en;
    const keys = ["h", "d", "m", "d2"];
    return t[keys[(Number(likes) || 0) % keys.length]];
  }

  function commentMetaHtml(c, edition, lang) {
    return (
      '<div class="comment-meta">♥ ' +
      c.likes +
      " · " +
      esc(commentTime(lang || "en", c.likes)) +
      " · " +
      esc((edition && edition.demoLabel) || "demo") +
      "</div>"
    );
  }

  const SOURCE_LABEL = {
    en: "Source:", id: "Sumber:", de: "Quelle:", fr: "Source :", pt: "Fonte:",
    pl: "Źródło:", ja: "素材：", ko: "자료:", ar: "المصدر:", zh: "素材：",
  };

  function sourceLabel(lang) {
    return SOURCE_LABEL[lang] || SOURCE_LABEL.en;
  }

  const NO_LETTERS = {
    zh: "本版没有读者来信。",
    en: "No letters today.",
    id: "Belum ada surat pembaca.",
    de: "Heute keine Leserbriefe.",
    fr: "Pas de courrier des lecteurs aujourd’hui.",
    pt: "Sem cartas hoje.",
    pl: "Dziś brak listów.",
    ja: "本日は読者投稿がありません。",
    ko: "오늘은 독자 투고가 없습니다.",
    ar: "لا رسائل من القراء اليوم.",
  };

  function emptyLetters(result) {
    const lang = result.countryMeta && result.countryMeta.lang;
    return NO_LETTERS[lang] || NO_LETTERS.en;
  }

  function commentsHtml(result) {
    if (!result.comments.length) {
      return (
        '<div class="comments"><div class="comments-head"><span>' +
        esc(result.edition.readers) +
        "</span><span>0</span></div>" +
        '<p class="comments-empty">' + esc(emptyLetters(result)) + "</p></div>"
      );
    }
    return (
      '<div class="comments"><div class="comments-head"><span>' +
      esc(result.edition.readers) +
      "</span><span>" +
      result.comments.length +
      "</span></div>" +
      '<div class="comment-grid">' +
      result.comments
        .map(function (c) {
          return (
            '<div class="comment stance-' +
            c.stance +
            '">' +
            '<div class="avatar">' +
            esc(initials(c.name)) +
            "</div>" +
            '<div class="comment-body">' +
            '<div class="comment-top"><b>' +
            esc(c.name) +
            "</b></div>" +
            '<p class="comment-text">' +
            esc(c.text) +
            "</p>" +
            commentMetaHtml(c, result.edition, result.countryMeta && result.countryMeta.lang) +
            "</div></div>"
          );
        })
        .join("") +
      "</div></div>"
    );
  }

  /* 配图区：展示被报道的素材（或导入的图片） */
  function paperShotHtml(result) {
    const inner =
      result.state === "pass"
        ? esc((result.scan.text || "").slice(0, 200))
        : highlightSource(result.scan.text || "", result.scan.hits || []);
    const rawKeyword = result.primary && result.primary.keyword ? String(result.primary.keyword) : "";
    const keyword = rawKeyword.split(" + ")[0].trim();
    return (
      '<div class="adshot">' +
      '<div class="adshot-tag">' + esc(result.kindLabel) + "</div>" +
      (keyword
        ? '<div class="adshot-hit">' + esc(keyword.length > 24 ? keyword.slice(0, 24) + "…" : keyword) + "</div>"
        : "") +
      '<p class="adshot-text">' + inner + "</p>" +
      "</div>"
    );
  }

  /* 首段处理：drop 用首字下沉，bold 把第一句加粗（德式 Vorspann） */
  function firstSentenceEnd(s) {
    const re = /[.。!?！？]/g;
    let m;
    while ((m = re.exec(s))) {
      const i = m.index;
      if (i < 30) continue;
      if (s[i] === ".") {
        const prev = s.slice(Math.max(0, i - 6), i);
        const word = prev.match(/([A-Za-zÄÖÜäöüß]+)$/);
        if (word && word[1].length <= 3) continue;
        const next = s[i + 1];
        if (next && !/\s/.test(next)) continue;
      }
      return i + 1;
    }
    return -1;
  }

  function leadHtml(text, style) {
    const raw = String(text || "");
    if (style !== "bold") return esc(raw);
    const end = firstSentenceEnd(raw);
    if (end < 0) return "<strong>" + esc(raw) + "</strong>";
    return "<strong>" + esc(raw.slice(0, end)) + "</strong>" + esc(raw.slice(end));
  }

  function photoFigure(result, edition, isPass) {
    const body =
      esc(edition.captionPrefix || "") +
      " " +
      esc(isPass ? edition.captionPass : edition.caption) +
      (state.imageUrl
        ? '<span class="figsrc">' + esc(sourceLabel(result.countryMeta && result.countryMeta.lang)) +
          " " + esc(state.imageName) + "</span>"
        : "");
    const media = state.imageUrl
      ? '<div class="photo-box has-image"><img class="photo-img" src="' +
        esc(state.imageUrl) +
        '" alt="导入的素材图片"><div class="stamp">' + esc(edition.stamp || "DEMO") + "</div></div>"
      : '<div class="photo-box">' + paperShotHtml(result) +
        '<div class="stamp">' + esc(edition.stamp || "DEMO") + "</div></div>";
    return '<figure class="photo">' + media + "<figcaption>" + body + "</figcaption></figure>";
  }

  function headlineHtml(result, ps) {
    if (ps && ps.verticalHeadline) {
      const raw = String(result.headline || "").trim();
      let parts = raw.split(/[\s　]+/).filter(Boolean);
      if (parts.length === 1) parts = raw.split(/(?<=[、。，])/).filter(Boolean);
      const chunks = [];
      parts.forEach(function (p) {
        while (p.length > 13) {
          chunks.push(p.slice(0, 12));
          p = p.slice(12);
        }
        if (p) chunks.push(p);
      });
      return (
        '<h2 class="headline headline-v">' +
        chunks.map(function (c) { return "<span>" + esc(c) + "</span>"; }).join("") +
        "</h2>"
      );
    }
    return '<h2 class="headline">' + esc(result.headline) + "</h2>";
  }

  function incidentHtml(inc) {
    if (!inc || !Array.isArray(inc.rows) || !inc.rows.length) return "";
    return (
      '<div class="incident"><h3>' + esc(inc.head) + "</h3><ol>" +
      inc.rows
        .map(function (r) {
          return "<li><span>" + esc(r.when) + "</span><p>" + esc(r.text) + "</p></li>";
        })
        .join("") +
      "</ol></div>"
    );
  }

  function paperStory(result, edition, isPass) {
    const L = edition.layout || {};
    const PS = (window.FP_PAPER_STYLE || {})[result.country] || {};
    const lead = L.lead || (edition.dropCap === false ? "plain" : "drop");
    const head =
      (result.kicker ? '<div class="kicker-line">' + esc(result.kicker) + "</div>" : "") +
      headlineHtml(result, PS) +
      '<div class="byline">' + esc(edition.byline) + " · " + esc(edition.city) + "</div>";
    const figure = photoFigure(result, edition, isPass);
    const body =
      '<div class="body-cols"><p class="lede">' +
      leadHtml(result.lede, lead) +
      "</p></div>";
    const quote = result.quote
      ? '<blockquote class="pullquote"><p>“' + esc(result.quote.text) + "”</p>" +
        "<cite>— " + esc(result.quote.name) + " · " + result.quote.likes + " " + esc(edition.likeLabel || "likes") + "</cite></blockquote>"
      : "";

    if (L.photo === "hero") {
      return (
        figure + '<div class="story-text">' + head + "</div>" + body +
        incidentHtml(result.incident) + quote
      );
    }
    const width = Math.max(20, Math.min(60, Number(L.photoWidth) || 40));
    return (
      '<div class="story-head" style="--photo-w:' + width + '%">' +
      '<div class="story-text">' + head + "</div>" +
      figure + "</div>" + body + incidentHtml(result.incident) + quote
    );
  }

  function briefTag(rule, edition) {
    const k = edition.kicker || null;
    return (k && k[rule.category]) || edition.section || "NEWS";
  }

  function briefHeadline(text) {
    const s = String(text || "").trim();
    return s.length > 56 ? s.slice(0, 54) + "…" : s;
  }

  function teaserHtml(items, edition) {
    if (!items.length) return "";
    return (
      '<div class="teaser-strip">' +
      items
        .map(function (rule) {
          return (
            '<div class="teaser"><span class="t-tag">' + esc(briefTag(rule, edition)) +
            "</span><b>" + esc(briefHeadline(rule.headline)) + "</b></div>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function railHtml(items, edition, title) {
    if (!items.length) return "";
    return (
      '<aside class="rail"><h3 class="rail-title">' + esc(title || "IN BRIEF") + "</h3><ul>" +
      items
        .map(function (rule) {
          return (
            "<li><b>" + esc(briefHeadline(rule.headline)) + "</b>" +
            '<span class="rail-tag">' + esc(briefTag(rule, edition)) + "</span></li>"
          );
        })
        .join("") +
      "</ul></aside>"
    );
  }

  function bottomStripHtml(items, edition) {
    if (!items.length) return "";
    return (
      '<div class="bottom-strip">' +
      items
        .map(function (rule) {
          return (
            '<div class="b-item"><span class="t-tag">' + esc(briefTag(rule, edition)) +
            "</span><b>" + esc(briefHeadline(rule.headline)) + "</b></div>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function firstSentence(text, max) {
    const raw = String(text || "").trim().replace(/\s+/g, " ");
    if (!raw) return "";
    const m = raw.match(/^(.{12,220}?[.。!?！？])(\s|$)/);
    const s = m ? m[1] : raw;
    return s.length > max ? s.slice(0, max - 1) + "…" : s;
  }

  function storyCardHtml(rule, edition) {
    return (
      '<article class="fstory">' +
      '<span class="t-tag">' + esc(briefTag(rule, edition)) + "</span>" +
      "<h4>" + esc(rule.headline) + "</h4>" +
      "<p>" + esc(firstSentence(rule.lede, 150)) + "</p>" +
      "</article>"
    );
  }

  function secondaryGridHtml(items, edition, cols) {
    if (!items.length) return "";
    const c = Math.max(1, Math.min(4, cols || items.length));
    return (
      '<div class="story-grid gcols-' + c + '">' +
      items.map(function (rule) { return storyCardHtml(rule, edition); }).join("") +
      "</div>"
    );
  }

  const NAV_ZH = {
    NEWS: "新闻", MARKETS: "市场", OPINION: "观点", BUSINESS: "商业",
    COMPANIES: "企业", TRAVEL: "旅游", SPORT: "体育", SOCIETY: "社会",
    INDIA: "印度", WORLD: "国际", CULTURE: "文化", TECH: "科技",
  };

  function zhNav(nav) {
    if (!nav) return "";
    return String(nav)
      .split("·")
      .map(function (x) { return NAV_ZH[x.trim()] || x.trim(); })
      .join(" · ");
  }

  function buildZhEdition(r) {
    const edition = r.edition || {};
    const p = (window.FP_EDITION_ZH || {})[r.country] || {};
    return Object.assign({}, edition, {
      mastheadName: p.mastheadName || edition.mastheadName,
      tagline: p.tagline || "中文对照版",
      city: p.city || edition.city,
      section: p.section || "商业",
      pageTag: p.pageTag || "第 1 版",
      readers: "读者来信",
      byline: "本报编辑部",
      captionPrefix: "插图：",
      caption: "引发争议的宣传素材。",
      captionPass: "编辑部核查的宣传素材。",
      likeLabel: "赞同",
      demoLabel: "演示数据",
      stamp: "演示 · 虚构",
      followup: "编辑部还收到同一素材其他问题的反馈。",
      ears: p.ears || null,
      kicker: {
        gesture: "社会", modesty: "社会", religion: "宗教", politics: "政治",
        symbol: "政治", child: "儿童", legal: "监管", tone: "语气",
        time: "消费", language: "语言", custom: "企业",
      },
    });
  }

  function buildZhResult(r) {
    const comments = (r.comments || []).map(function (c) {
      return Object.assign({}, c, {
        text: c.zh || c.text,
        zh: "",
        stanceZh: STANCE_ZH[c.stance] || c.stanceZh || "",
      });
    });
    return Object.assign({}, r, {
      headline: r.headlineZh || r.headline,
      lede: r.ledeZh || r.lede,
      kicker: r.primary ? CAT_LABEL[r.primary.category] || "新闻" : "",
      kindLabel: KIND_ZH[r.kind] || r.kindLabel,
      comments: comments,
      quote: r.quote
        ? Object.assign({}, r.quote, { text: r.quote.zh || r.quote.text, zh: "" })
        : null,
      incident: zhIncident(r.incident),
      countryMeta: Object.assign({}, r.countryMeta, { lang: "zh" }),
      dateLine: zhDate(r.generatedAt),
      issueLine: zhIssue(r.generatedAt),
    });
  }

  function paperSheet(result, edition, isPass, opts) {
    opts = opts || {};
    const L = edition.layout || {};
    const PS = (window.FP_PAPER_STYLE || {})[result.country] || {};
    const lead = L.lead || (edition.dropCap === false ? "plain" : "drop");
    let styleClass = result.styleClass || "";
    if (opts.zh && result.country === "EG") styleClass = "";
    const sheetClass =
      "sheet " +
      styleClass +
      " layout-" + (L.photo || "beside") +
      " cols-" + (PS.columns || L.columns || 2) +
      (L.columnRule ? " has-rule" : "") +
      (lead === "drop" ? "" : lead === "bold" ? " lead-bold no-dropcap" : " no-dropcap") +
      (L.quote === "box" ? " quote-box" : "") +
      (edition.justify === false ? " no-justify" : "") +
      (PS.headlineFont === "sans" ? " hf-sans" : "") +
      (PS.logoBlock ? " logo-block" : "") +
      (PS.verticalHeadline ? " vertical-headline" : "") +
      (opts.zh ? " sheet--zh" : "");
    const sheetStyle =
      "--accent:" + (PS.accent || "#b3261e") + ";" +
      (opts.zh ? "--body-size:14px;" : PS.bodySize ? "--body-size:" + PS.bodySize + ";" : "");

    const FS = (window.FP_FRONT_STRUCTURE || {})[result.country] || {};
    const hitIds = {};
    result.scan.hits.forEach(function (h) { hitIds[h.ruleId] = true; });
    const primaryId = (result.primary && result.primary.ruleId) || "";
    const pool = isPass
      ? []
      : RULES.filter(function (x) {
          return x.country === result.country && x.id !== primaryId;
        }).sort(function (a, b) {
          const ha = hitIds[a.id] ? 1 : 0;
          const hb = hitIds[b.id] ? 1 : 0;
          if (ha !== hb) return hb - ha;
          return (b.severity || 0) - (a.severity || 0);
        });
    const pick = opts.zh ? zhRule : function (x) { return x; };
    const secondaryItems = pool.splice(0, FS.secondary || 0).map(pick);
    const teaserItems = FS.teaserStrip ? pool.splice(0, 2).map(pick) : [];
    const railItems = FS.front && FS.front !== "none" ? pool.splice(0, 3).map(pick) : [];
    const bottomItems = FS.bottomStrip ? pool.splice(0, 2).map(pick) : [];
    const story = paperStory(result, edition, isPass);
    const frontHtml =
      FS.front === "rail-left"
        ? '<div class="front front--rail-left">' +
          railHtml(railItems, edition, opts.zh ? ZH_RAIL_TITLE : FS.railTitle) +
          '<div class="lead">' + story + "</div></div>"
        : FS.front === "rail-right"
        ? '<div class="front front--rail-right">' +
          '<div class="lead">' + story + "</div>" +
          railHtml(railItems, edition, opts.zh ? ZH_RAIL_TITLE : FS.railTitle) + "</div>"
        : story;

    const ears = opts.zh && edition.ears ? edition.ears : PS.ears;
    return (
      '<article class="' + sheetClass + '" style="' + sheetStyle + '" lang="' +
      esc(opts.lang || (result.countryMeta && result.countryMeta.lang) || "en") +
      '">' +
      '<header class="masthead align-' + esc(edition.mastheadStyle || "center") + '">' +
      (ears
        ? '<div class="masthead-ears"><span>' + esc(ears.left) + "</span><span>" +
          esc(ears.right) + "</span></div>"
        : "") +
      '<h1 class="masthead-name">' + esc(edition.mastheadName) + "</h1>" +
      (PS.nameplateTagline || opts.zh
        ? '<div class="masthead-tag">' +
          esc(opts.zh
            ? ((result.countryMeta && result.countryMeta.name) || "中文") + " · 中文版"
            : PS.nameplateTagline) + "</div>"
        : "") +
      "</header>" +
      '<div class="dateline">' +
      "<span>" + esc(result.dateLine) + "</span>" +
      '<span class="dateline-mid">' + esc(edition.tagline) + "</span>" +
      '<span class="dateline-right">' +
      (edition.price ? esc(edition.price) + " · " : "") +
      esc(result.issueLine) +
      "</span>" +
      "</div>" +
      (PS.navBar ? '<div class="nav-bar">' +
        esc(opts.zh ? zhNav(PS.navBar) : PS.navBar) + "</div>" : "") +
      (isPass ? "" : teaserHtml(teaserItems, edition)) +
      '<div class="sectionline"><span>' + esc(edition.section) + "</span><span>" +
      esc(result.kindLabel) + "</span><span>" + esc(edition.pageTag) + "</span></div>" +

      frontHtml +
      (isPass ? "" : secondaryGridHtml(secondaryItems, edition, FS.secondaryCols)) +
      (isPass ? "" : bottomStripHtml(bottomItems, edition)) +

      commentsHtml(result) +

      '<div class="credits">' +
      (result.narrative && result.narrative.source === "ai"
        ? "撰稿：知乎直答 · " + esc(result.narrative.model || "zhida")
        : result.narrative && result.narrative.source === "custom"
        ? "撰稿：企业自定义规则"
        : result.narrative && result.narrative.source === "none"
        ? "本期未刊发报道"
        : "撰稿：人工素材 v0.1") +
      "</div>" +
      '<div class="paper-foot">虚构演示，不指向任何真实机构或个人。</div>' +
      "</article>"
    );
  }

  function renderPaper() {
    const r = state.result;
    const edition = r.edition;
    const isPass = r.state === "pass";
    const zhEdition = buildZhEdition(r);
    const zhR = buildZhResult(r);
    zhR.edition = zhEdition;
    const view = state.paperView || "both";
    const langLabel = (r.countryMeta && r.countryMeta.langLabel) || r.country;

    app.innerHTML =
      '<section class="screen screen-paper' +
      (isPass ? " is-pass" : "") +
      '">' +
      '<div class="paper-bar">' +
      '<button type="button" class="btn-ghost" id="back">← 改文案</button>' +
      '<div class="paper-meta">' +
      esc(countryName(r.country)) +
      " · " +
      esc(kindLabel(r.kind)) +
      " · " +
      (isPass ? "零命中" : r.scan.hits.length + " 处命中") +
      "</div>" +
      '<div class="paper-tools">' +
      '<div class="view-switch" role="group" aria-label="显示方式">' +
      '<button type="button" data-paper-view="both" class="' +
      (view === "both" ? "is-on" : "") + '">对照</button>' +
      '<button type="button" data-paper-view="orig" class="' +
      (view === "orig" ? "is-on" : "") + '">原文</button>' +
      '<button type="button" data-paper-view="zh" class="' +
      (view === "zh" ? "is-on" : "") + '">中文</button>' +
      "</div>" +
      '<button type="button" class="btn-outline" id="tolist">这条新闻是怎么发生的 →</button>' +
      "</div>" +
      "</div>" +
      compareBanner() +

      '<div class="bilingual view-' + view + '">' +
      '<div class="edition edition--orig">' +
      '<div class="edition-label"><span>原文 · ORIGINAL</span><span>' +
      esc(r.country + " · " + langLabel) + "</span></div>" +
      paperSheet(r, edition, isPass, {}) +
      "</div>" +
      '<div class="edition edition--zh">' +
      '<div class="edition-label"><span>中文对照 · CHINESE</span><span>译自 ' +
      esc(r.country + " " + langLabel) + "</span></div>" +
      paperSheet(zhR, zhEdition, isPass, { zh: true, lang: "zh-Hans" }) +
      "</div>" +
      "</div>" +

      '<div class="paper-cta">' +
      '<button type="button" class="btn-primary" id="tolist2">' +
      (isPass ? "看看都检查了哪些条目 →" : "这条新闻是怎么发生的 →") +
      "</button>" +
      '<button type="button" class="btn-ghost" id="rerun">改一版再看</button>' +
      "</div>" +
      "</section>";

    ["back"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", function () { toInput(true); });
    });
    ["tolist", "tolist2"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", toTimeline);
    });
    document.getElementById("rerun").addEventListener("click", function () {
      toInput(true);
    });

    Array.prototype.forEach.call(document.querySelectorAll("[data-paper-view]"), function (btn) {
      btn.addEventListener("click", function () {
        state.paperView = btn.getAttribute("data-paper-view") || "both";
        const wrap = document.querySelector(".bilingual");
        if (wrap) wrap.className = "bilingual view-" + state.paperView;
        Array.prototype.forEach.call(document.querySelectorAll("[data-paper-view]"), function (b) {
          b.classList.toggle("is-on", b === btn);
        });
      });
    });
  }

  /* ---------------- 屏幕 3：归因 ---------------- */

  function sourceChip(t) {
    const list = t.sources || ["text"];
    const hasText = list.indexOf("text") >= 0;
    const hasVisual = list.indexOf("visual") >= 0;
    const label = hasText && hasVisual ? "文案 + 画面" : hasVisual ? "画面" : "文案";
    return (
      '<span class="src-chip' + (hasVisual && !hasText ? " is-visual" : "") + '">' +
      label +
      "</span>"
    );
  }

  function visualLine(result) {
    const tags = [];
    (result.scan.hits || []).forEach(function (h) {
      if ((h.sources || []).indexOf("visual") < 0) return;
      const tag = h.rule && h.rule.visual ? h.rule.visual.tag : h.keyword;
      if (tag && tags.indexOf(tag) < 0) tags.push(tag);
    });
    if (!tags.length) return "";
    return (
      '<div class="srcbox-visual"><span class="tl-tag">画面</span>' +
      esc(tags.join("、")) +
      "</div>"
    );
  }

  function timelineItem(t) {
    const quote =
      t.kind === "visual"
        ? '<p class="tl-quote tl-quote-visual"><span class="tl-tag">画面要素</span>' +
          esc(t.label) +
          "</p>" +
          (t.hint ? '<p class="tl-hint">' + esc(t.hint) + "</p>" : "")
        : '<p class="tl-quote">「' + quoteSnippet(t.sentence, t.marker, t.severity, 16) + "」</p>";

    const where =
      t.kind === "visual"
        ? "画面要素 · 由你确认"
        : esc(t.keyword) + " · 第 " + (t.sentenceIndex + 1) + " 句";

    const visualNote =
      t.kind === "text" && (t.sources || []).indexOf("visual") >= 0 && t.visualTag
        ? '<p class="tl-hint">画面也命中：' + esc(t.visualTag) +
          (t.visualHint ? "（" + esc(t.visualHint) + "）" : "") + "</p>"
        : "";

    return (
      '<li class="tl-item sev' + t.severity + '">' +
      '<span class="tl-dot"></span>' +
      '<div class="tl-card">' +
      '<div class="tl-head">' +
      '<span class="rule-id">' + esc(t.ruleId) + "</span>" +
      "<h3>" + esc(t.title) + "</h3>" +
      sourceChip(t) +
      (t.hitsInSentence > 1 ? '<span class="tl-multi">同句 ' + t.hitsInSentence + " 处</span>" : "") +
      '<span class="sev-chip">' + esc(SEV_LABEL[t.severity] || "提示") + "</span>" +
      "</div>" +
      quote +
      visualNote +
      '<dl class="tl-kv">' +
      "<dt>为什么是雷</dt><dd>" + esc(t.why) + "</dd>" +
      "<dt>怎么改</dt><dd>" + esc(t.fix) + "</dd>" +
      "<dt>命中位置</dt><dd class=\"mono\">" + where + "</dd>" +
      "</dl>" +
      factsBlock(t.ruleId) +
      (t.isPrimary ? '<div class="tl-primary">主标题来自这一处</div>' : "") +
      "</div></li>"
    );
  }

  function coverageHtml(r) {
    const pool = RULES.filter(function (rule) {
      return rule.country === r.country;
    });
    return (
      '<div class="coverage">' +
      '<h3>这一版检查了什么</h3>' +
      '<p class="coverage-sub">零命中只代表没撞上这些条目。</p>' +
      '<ul class="cov-list">' +
      pool.map(function (rule) {
        return (
          '<li><span class="rule-id">' + esc(rule.id) + "</span><span>" + esc(rule.title) +
          '</span><span class="cov-sev sev' + rule.severity + '">' +
          esc(SEV_LABEL[rule.severity] || "提示") + "</span></li>"
        );
      }).join("") +
      "</ul></div>"
    );
  }

  function renderTimeline() {
    const r = state.result;
    const isPass = r.state === "pass";
    const hits = r.scan.hits;

    app.innerHTML =
      '<section class="screen screen-timeline">' +
      '<div class="paper-bar">' +
      '<button type="button" class="btn-ghost" id="back">← 返回头版</button>' +
      '<div class="paper-meta">归因 · ' + (isPass ? "零命中" : hits.length + " 处") + "</div>" +
      '<button type="button" class="btn-ghost" id="again">改文案</button>' +
      "</div>" +

      '<h1 class="tl-title">' + (isPass ? "这次没有埋雷" : "这句话是怎么变成头版的") + "</h1>" +
      '<p class="tl-sub">' +
      (isPass
        ? "没有命中。下面是这次检查过的条目。"
        : "每一处都是规则层在原文里的精确命中，位置可复现。") +
      "</p>" +

      '<div class="srcbox">' +
      '<div class="srcbox-head"><span>你的原文</span><span>' +
      esc(countryName(r.country)) + " · " + esc(kindLabel(r.kind)) + "</span></div>" +
      '<div class="srcbox-body">' +
      (r.scan.text.trim()
        ? highlightSource(r.scan.text, hits)
        : '<span class="srcbox-empty">（没有文案，本次只提交了画面要素）</span>') +
      "</div>" +
      (visualLine(r) ? visualLine(r) : "") +
      "</div>" +

      (isPass ? "" : countryFactsHtml(r.country)) +

      (isPass ? "" : '<ol class="tl">' + r.timeline.map(timelineItem).join("") + "</ol>") +

      (isPass
        ? coverageHtml(r) + cultureSafeHtml(r.country)
        : '<div class="tl-summary"><b>结论</b><span>' + esc(r.verdict.summaryZh) + "</span></div>" +
          '<p class="tl-source-note">' +
          (factCountFor(r)
            ? "参考：知乎搜索 " +
              factCountFor(r) +
              " 条可点开核对" +
              (FACTS_META.updatedAt
                ? " · " + esc(String(FACTS_META.updatedAt).slice(0, 10))
                : "")
            : "本版未接入检索，规则为手工整理（" +
              r.scan.rulePool +
              " 条 / " +
              esc(r.country) +
              "）。") +
          "</p>") +

      '<div class="tl-actions">' +
      (isPass ? "" : '<button type="button" class="btn-primary" id="rerun">改一版再看</button>') +
      '<button type="button" class="btn-ghost" id="home">重新开始</button>' +
      "</div>" +
      "</section>";

    document.getElementById("back").addEventListener("click", toPaper);
    document.getElementById("again").addEventListener("click", function () {
      toInput(true);
    });
    document.getElementById("home").addEventListener("click", function () {
      toInput(false);
    });
    const rerun = document.getElementById("rerun");
    if (rerun) {
      rerun.addEventListener("click", function () {
        toInput(true);
      });
    }
  }

  /* 支持 ?demo=<sampleId> 与 &screen=timeline 深链 */
  function rulesCountryOptions(selected) {
    return COUNTRY_ORDER.map(function (code) {
      const c = COUNTRIES[code] || {};
      return (
        '<option value="' + code + '"' + (code === selected ? " selected" : "") + ">" +
        esc(code + " " + (c.name || code)) + "</option>"
      );
    }).join("");
  }

  function coverageMatrixHtml() {
    const cats = Object.keys(CAT_LABEL);
    const rows = COUNTRY_ORDER.map(function (code) {
      const meta = COUNTRIES[code] || {};
      const counts = {};
      RULES.forEach(function (r) {
        if (r.country === code) counts[r.category] = (counts[r.category] || 0) + 1;
      });
      return { code: code, name: meta.name || code, counts: counts };
    });

    const gaps = [];
    rows.forEach(function (row) {
      cats.forEach(function (cat) {
        if (!row.counts[cat]) gaps.push(row.code + "·" + CAT_LABEL[cat]);
      });
    });

    return (
      '<div class="rules-card">' +
      "<h2>覆盖矩阵</h2>" +
      '<p class="rules-note">数字是该国该类规则数量；<b>0</b> 表示目前空白，是下一次“检查新增”最该补的地方。</p>' +
      '<div class="coverage-wrap"><table class="coverage"><thead><tr><th>市场</th>' +
      cats.map(function (c) { return "<th>" + CAT_LABEL[c] + "</th>"; }).join("") +
      "<th>合计</th></tr></thead><tbody>" +
      rows
        .map(function (row) {
          const total = cats.reduce(function (n, c) { return n + (row.counts[c] || 0); }, 0);
          return (
            "<tr><th>" + esc(row.code + " " + row.name) + "</th>" +
            cats
              .map(function (c) {
                const n = row.counts[c] || 0;
                return '<td class="' + (n ? "has" : "zero") + '">' + (n || "·") + "</td>";
              })
              .join("") +
            "<td>" + total + "</td></tr>"
          );
        })
        .join("") +
      "</tbody></table></div>" +
      (gaps.length
        ? '<p class="rules-gaps">当前空白 ' + gaps.length + " 格，例如：" + esc(gaps.slice(0, 10).join("、")) + "…</p>"
        : '<p class="rules-gaps">所有国家的类目都有覆盖。</p>') +
      "</div>"
    );
  }

  function sourcesHtml() {
    const S = window.FP_COMPLIANCE_SOURCES || { global: [], countries: {} };
    return (
      '<details class="rules-card rules-sources">' +
      "<summary>参考来源：ICAS 名录与各国自律组织</summary>" +
      '<p class="rules-note">这些是“规则为什么这么写”的出处入口，不是法条，也不代表官方背书。</p>' +
      "<ul>" +
      (S.global || [])
        .map(function (x) {
          return '<li><a href="' + esc(x.url) + '" target="_blank" rel="noopener noreferrer">' +
            esc(x.name) + "</a><span>" + esc(x.note || "") + "</span></li>";
        })
        .join("") +
      "</ul>" +
      '<div class="src-countries">' +
      COUNTRY_ORDER.map(function (code) {
        const list = (S.countries || {})[code] || [];
        if (!list.length) return "";
        return (
          '<p><b>' + esc(code + " " + ((COUNTRIES[code] || {}).name || "")) + "</b> " +
          list
            .map(function (x) {
              return '<a href="' + esc(x.url) + '" target="_blank" rel="noopener noreferrer">' +
                esc(x.name) + "</a>";
            })
            .join(" · ") +
          " <span>" + esc(list[0].note || "") + "</span></p>"
        );
      }).join("") +
      "</div></details>"
    );
  }

  function gapCategories(country) {
    const cats = Object.keys(CAT_LABEL);
    const counts = {};
    RULES.forEach(function (r) {
      if (r.country === country) counts[r.category] = (counts[r.category] || 0) + 1;
    });
    return cats.filter(function (c) { return !counts[c]; });
  }

  function cultureNotesHtml() {
    const NOTES = window.FP_CULTURE_NOTES || {};
    const code = state.cultureView || state.country;
    const note = NOTES[code];
    if (!note) return "";
    return (
      '<div class="rules-card">' +
      "<h2>文化偏好：当地通常没问题、甚至会加分</h2>" +
      '<p class="rules-note">风险规则告诉你“什么会炸”，这里告诉你“什么不用怕”。' +
      "属于经验归纳，不代表所有地区与群体。</p>" +
      '<div class="rules-row"><label class="rules-field"><span>市场</span><select id="culture-country">' +
      rulesCountryOptions(code) +
      "</select></label></div>" +
      '<div class="culture-cols">' +
      '<div><h3>受欢迎 / 加分</h3><ul>' +
      (note.likes || []).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") +
      "</ul></div>" +
      '<div><h3>通常没问题</h3><ul>' +
      (note.fine || []).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") +
      "</ul></div>" +
      '<div><h3>别过度紧张</h3><ul>' +
      (note.nuance || []).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") +
      "</ul></div>" +
      "</div></div>"
    );
  }

  function cultureSafeHtml(code) {
    const note = (window.FP_CULTURE_NOTES || {})[code];
    if (!note) return "";
    return (
      '<div class="safe-notes">' +
      "<h3>在当地通常没问题</h3><ul>" +
      (note.likes || []).slice(0, 3).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") +
      "</ul><p>这些是正面做法，不代表规则库已经覆盖全部风险。</p></div>"
    );
  }

  function gripesHtml() {
    const G = window.FP_LOCAL_GRIPES || {};
    const codes = Object.keys(G).filter(function (c) { return (G[c].items || []).length; });
    const total = codes.reduce(function (n, c) { return n + G[c].items.length; }, 0);
    if (!total) return "";
    return (
      '<details class="rules-card rules-sources">' +
      "<summary>本地人讨厌什么：原文摘录（" + total + " 条）</summary>" +
      '<p class="rules-note">来自 Commisceo Global 国别商务指南的 Avoid / Taboo 段落，保留英文原文；' +
      "用于撰写规则和决定“下一步查什么”，不是法律意见。</p>" +
      codes
        .map(function (code) {
          const g = G[code];
          return (
            '<div class="gripe"><p class="gripe-head"><b>' + esc(code + " " + ((COUNTRIES[code] || {}).name || "")) +
            "</b><a href=\"" + esc(g.source) + '" target="_blank" rel="noopener noreferrer">来源</a></p><ul>' +
            g.items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") +
            "</ul></div>"
          );
        })
        .join("") +
      "</details>"
    );
  }

  function voicesHtml() {
    const V = window.FP_LOCAL_VOICES || { countries: {} };
    const codes = Object.keys(V.countries || {}).filter(function (c) {
      return (V.countries[c] || []).length;
    });
    const total = codes.reduce(function (n, c) { return n + V.countries[c].length; }, 0);
    if (!total) return "";
    return (
      '<details class="rules-card rules-sources">' +
      "<summary>当地生活者怎么吐槽：知乎原帖（" + total + " 条）</summary>" +
      '<p class="rules-note">用 <code>zhihu_search</code> 搜“生活受不了 / 讨厌什么 / 千万别做 / 吐槽”，' +
      "保留标题、摘要和原帖链接；比商务礼仪指南更接近真实情绪。</p>" +
      codes
        .map(function (code) {
          const list = V.countries[code];
          return (
            '<div class="gripe"><p class="gripe-head"><b>' +
            esc(code + " " + ((COUNTRIES[code] || {}).name || "")) + "</b></p><ul>" +
            list
              .map(function (x) {
                return (
                  "<li><a href=\"" + esc(x.url) + '" target="_blank" rel="noopener noreferrer">' +
                  esc(x.title) + "</a> <span class=\"voice-meta\">" +
                  (Number(x.voteup) || 0) + " 赞同 · " + esc(x.author || "知乎用户") + "</span>" +
                  (x.excerpt ? '<br><span class="voice-ex">' + esc(x.excerpt) + "…</span>" : "") +
                  "</li>"
                );
              })
              .join("") +
            "</ul></div>"
          );
        })
        .join("") +
      "</details>"
    );
  }

  function isStaticDeployment() {
    if (window.FP_STATIC_BUILD) return true;
    if (location.protocol === "file:") return true;
    if (/[?&]static=1(?:&|$)/.test(location.search || "")) return true;
    const host = String(location.hostname || "").toLowerCase();
    /* 本地 dev-server 可以是 localhost / 127.0.0.1 / ::1；其余域名一律按公网只读处理。 */
    return !(host === "localhost" || host === "127.0.0.1" || host === "::1" || host === "[::1]");
  }

  function renderRules() {
    const custom = (window.FPCustom && window.FPCustom.list()) || [];
    const autoCount = (window.FP_RULES_AUTO || []).length;
    const total = RULES.length;
    const isStatic = isStaticDeployment();

    app.innerHTML =
      '<section class="screen screen-rules">' +
      '<div class="paper-bar">' +
      '<button type="button" class="btn-ghost" id="rulesback">← 返回投递</button>' +
      '<div class="paper-meta">规则库</div>' +
      '<span class="rules-count">' + total + " 条规则</span>" +
      "</div>" +

      '<h1 class="tl-title">规则库</h1>' +
      '<p class="tl-sub">内置规则 + 知乎发现 + 企业自定义。新条目会立即参与扫描，不需要重启。</p>' +

      '<div class="rules-stats">' +
      '<div class="rstat"><b>' + (total - autoCount - custom.length) + "</b><span>手写规则</span></div>" +
      '<div class="rstat"><b>' + autoCount + "</b><span>知乎发现</span></div>" +
      '<div class="rstat"><b>' + custom.length + "</b><span>企业自定义</span></div>" +
      "</div>" +

      coverageMatrixHtml() +
      sourcesHtml() +
      gripesHtml() +
      voicesHtml() +
      cultureNotesHtml() +

      /* ---- 实时检查 ---- */
      '<div class="rules-card">' +
      '<h2>检查新增内容</h2>' +
      '<p class="rules-note">' +
      (isStatic
        ? "公网静态版只读：实时发现需要本地服务与密钥，不会在浏览器里暴露。内置规则仍可正常使用；本地运行 <code>start</code> 脚本后可新增。"
        : "调用知乎直答为你选的市场提议新规则，校验后写入 <code>rules-auto.js</code>。按目标条数分批请求，配额用尽自动停；需要本地服务（<code>node scripts/dev-server.mjs</code>），密钥只在服务端。") +
      "</p>" +
      '<div class="rules-row">' +
      '<label class="rules-field"><span>市场</span><select id="discover-country"' + (isStatic ? " disabled" : "") + ">" +
      '<option value="">全部市场</option>' + rulesCountryOptions("ID") + "</select></label>" +
      '<label class="rules-field"><span>目标条数</span><input id="discover-count" type="number" min="1" max="200" value="20"' + (isStatic ? " disabled" : "") + "></label>" +
      '<button type="button" class="btn-primary" id="discover-go"' + (isStatic ? " disabled" : "") + ">" +
      (isStatic ? "公网只读 · 需本地启动" : "检查并新增") + "</button>" +
      "</div>" +
      '<p class="rules-status" id="discover-status">' +
      (isStatic ? "公网演示只使用已内置的 " + total + " 条规则。" : "") +
      "</p>" +
      "</div>" +

      /* ---- 手动新增 ---- */
      '<div class="rules-card">' +
      "<h2>手动新增一条</h2>" +
      '<p class="rules-note">适合企业自己的禁忌清单：填触发词与处理方式即可，无需写代码。</p>' +
      '<div class="rules-grid">' +
      '<label class="rules-field"><span>国家</span><select id="cr-country">' + rulesCountryOptions(state.country) + "</select></label>" +
      '<label class="rules-field"><span>严重度</span><select id="cr-sev">' +
      '<option value="1">提示</option><option value="2" selected>警告</option><option value="3">引爆</option></select></label>' +
      '<label class="rules-field rules-span2"><span>规则标题</span><input id="cr-title" placeholder="例：递名片必须双手"></label>' +
      '<label class="rules-field rules-span2"><span>触发词（逗号分隔，中英文都行）</span><input id="cr-keywords" placeholder="递名片, kartu nama"></label>' +
      '<label class="rules-field rules-span2"><span>为什么是雷</span><textarea id="cr-why" rows="2" placeholder="当地人为什么会在意"></textarea></label>' +
      '<label class="rules-field rules-span2"><span>怎么改</span><textarea id="cr-fix" rows="2" placeholder="给出可执行的替代做法"></textarea></label>' +
      '<label class="rules-field rules-span2"><span>当地语言标题（可选，留空用规则标题）</span><input id="cr-headline" placeholder="Serahkan Kartu Nama dengan Dua Tangan"></label>' +
      '<label class="rules-field rules-span2"><span>当地语言导语（可选，留空用“为什么是雷”）</span><textarea id="cr-lede" rows="2"></textarea></label>' +
      "</div>" +
      '<div class="rules-row"><button type="button" class="btn-primary" id="cr-add">保存规则</button>' +
      '<span class="rules-status" id="cr-status"></span></div>' +
      "</div>" +

      /* ---- 批量导入 ---- */
      '<div class="rules-card">' +
      "<h2>导入企业手册</h2>" +
      '<p class="rules-note">支持 JSON（推荐，可带当地语言文案），或每行一条：' +
      "<code>国家|标题|触发词|严重度|为什么|怎么改</code>。CSV 从 Excel 贴出来即可。</p>" +
      '<textarea id="rules-import" class="rules-textarea" rows="6" placeholder="ID|递名片必须双手|递名片, kartu nama|2|单手会被认为不重视|改为双手递出"></textarea>' +
      '<div class="rules-row">' +
      '<button type="button" class="btn-primary" id="rules-import-go">导入</button>' +
      '<button type="button" class="btn-ghost" id="rules-template">填入 JSON 模板</button>' +
      '<button type="button" class="btn-ghost" id="rules-export">导出全部自定义规则</button>' +
      '<span class="rules-status" id="import-status"></span>' +
      "</div>" +
      "</div>" +

      /* ---- 自定义列表 ---- */
      '<div class="rules-card">' +
      "<h2>企业自定义规则（" + custom.length + "）</h2>" +
      (custom.length
        ? '<ul class="rules-list">' +
          custom
            .map(function (r) {
              return (
                '<li><div class="rl-main"><b>' + esc(r.title) + "</b>" +
                '<span class="rl-meta">' + esc(r.country) + " · 严重度 " + esc(String(r.severity)) +
                " · " + esc((r.keywords || []).join(" / ")) + "</span></div>" +
                '<button type="button" class="file-del" data-cr-del="' + esc(r.id) + '" title="删除">✕</button></li>'
              );
            })
            .join("") + "</ul>"
        : '<p class="rules-note">还没有自定义规则。</p>') +
      "</div>" +

      '<p class="rulepool">规则会立即参与“投递”页的扫描；刷新后仍保留在本机浏览器。</p>' +
      "</section>";

    document.getElementById("rulesback").addEventListener("click", function () {
      state.screen = "input";
      render();
    });

    const cultureSelect = document.getElementById("culture-country");
    if (cultureSelect) {
      cultureSelect.addEventListener("change", function () {
        state.cultureView = cultureSelect.value;
        renderRules();
      });
    }

    /* 实时检查 */
    const go = document.getElementById("discover-go");
    const status = document.getElementById("discover-status");
    go.addEventListener("click", function () {
      const country = document.getElementById("discover-country").value;
      const count = Number(document.getElementById("discover-count").value) || 20;
      const focus = country ? gapCategories(country).slice(0, 5) : [];
      go.disabled = true;
      status.textContent = "正在请求知乎直答…" + (focus.length ? "（优先补：" + focus.join(" / ") + "）" : "");
      fetch("/api/discover", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ country: country, count: count, focus: focus }),
      })
        .then(function (res) { return res.json(); })
        .then(function (data) {
          if (data.ok) {
            status.textContent = "完成：" + (data.message || "已写入新规则") + "；正在刷新…";
            setTimeout(function () { location.reload(); }, 900);
          } else {
            status.textContent = "失败：" + (data.message || "服务返回错误");
            go.disabled = false;
          }
        })
        .catch(function () {
          status.textContent =
            "没有连上本地服务。先运行 node scripts/dev-server.mjs，再打开它提示的地址；" +
            "或者在本机执行 node scripts/discover-rules.mjs --all --count=5";
          go.disabled = false;
        });
    });

    /* 手动新增 */
    document.getElementById("cr-add").addEventListener("click", function () {
      const out = document.getElementById("cr-status");
      try {
        window.FPCustom.add({
          country: document.getElementById("cr-country").value,
          title: document.getElementById("cr-title").value,
          keywords: document.getElementById("cr-keywords").value,
          severity: document.getElementById("cr-sev").value,
          why: document.getElementById("cr-why").value,
          fix: document.getElementById("cr-fix").value,
          headline: document.getElementById("cr-headline").value,
          lede: document.getElementById("cr-lede").value,
        });
        out.textContent = "已保存，立即生效。";
        setTimeout(renderRules, 500);
      } catch (err) {
        out.textContent = "没保存：" + err.message;
      }
    });

    /* 导入 / 导出 */
    const imp = document.getElementById("rules-import");
    const impStatus = document.getElementById("import-status");
    document.getElementById("rules-import-go").addEventListener("click", function () {
      const text = imp.value.trim();
      if (!text) { impStatus.textContent = "先粘贴内容"; return; }
      try {
        const result = /^[\[{]/.test(text) ? window.FPCustom.importJson(text) : window.FPCustom.importLines(text);
        impStatus.textContent = "导入 " + result.added + " 条" + (result.failed.length ? "，失败 " + result.failed.length + " 行" : "");
        if (result.added) setTimeout(renderRules, 500);
      } catch (err) {
        impStatus.textContent = "导入失败：" + err.message;
      }
    });
    document.getElementById("rules-template").addEventListener("click", function () {
      imp.value = window.FPCustom.template();
    });
    document.getElementById("rules-export").addEventListener("click", function () {
      const blob = new Blob([window.FPCustom.exportJson()], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "frontpage-custom-rules.json";
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    });

    Array.prototype.forEach.call(document.querySelectorAll("[data-cr-del]"), function (btn) {
      btn.addEventListener("click", function () {
        window.FPCustom.remove(btn.getAttribute("data-cr-del"));
        renderRules();
      });
    });
  }

  function render() {
    if (state.screen === "rules") renderRules();
    else if (state.screen === "paper" && state.result) renderPaper();
    else if (state.screen === "timeline" && state.result) renderTimeline();
    else renderInput();
    app.classList.toggle("app-wide", state.screen === "paper");
    app.setAttribute("data-screen", state.screen);
  }

  function boot() {
    loadDraft();
    try {
      const view = new URLSearchParams(location.search).get("view");
      if (view === "both" || view === "orig" || view === "zh") state.paperView = view;
    } catch (err) { /* ignore */ }

    const navRules = document.getElementById("navrules");
    if (navRules) {
      navRules.addEventListener("click", function () {
        state.screen = "rules";
        render();
        window.scrollTo(0, 0);
      });
    }

    if (/[?&]screen=rules/.test(location.search) && !/[?&]demo=/.test(location.search)) {
      state.screen = "rules";
      render();
      return;
    }

    /* 国家选择器：点外面或按 Esc 关闭 */
    document.addEventListener("click", function (e) {
      const pick = document.getElementById("countrypick");
      if (pick && pick.contains(e.target)) return;
      const panel = document.getElementById("pickpanel");
      if (!panel || panel.hidden) return;
      panel.hidden = true;
      const btn = document.getElementById("pickbtn");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });

    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      const panel = document.getElementById("pickpanel");
      if (!panel || panel.hidden) return;
      panel.hidden = true;
      const btn = document.getElementById("pickbtn");
      if (btn) {
        btn.setAttribute("aria-expanded", "false");
        btn.focus();
      }
    });

    const query = location.search || "";
    const demo = query.match(/[?&]demo=([\w-]+)/);
    if (demo) {
      const sample = SAMPLES.find(function (s) {
        return s.id === demo[1];
      });
      if (sample) {
        runSample(sample);
        if (/[?&]screen=timeline/.test(query)) toTimeline();
        return;
      }
    }
    render();
  }

  boot();
})();
