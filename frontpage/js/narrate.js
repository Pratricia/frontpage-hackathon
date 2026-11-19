/* 头版 FrontPage · 叙事层：把命中结果装配成报纸对象 */
(function (global) {
  "use strict";

  /* narratives.js 由 scripts/generate-narratives.mjs 生成，取不到时用 rules.js 的手写素材 */
  const NARRATIVES = (global.FP_NARRATIVES && global.FP_NARRATIVES.rules) || {};
  const NARRATIVE_META = (global.FP_NARRATIVES && global.FP_NARRATIVES.meta) || {};

  const MONTHS = {
    id: ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"],
    en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    de: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"],
    fr: ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"],
    pt: ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"],
    pl: ["stycznia", "lutego", "marca", "kwietnia", "maja", "czerwca", "lipca", "sierpnia", "września", "października", "listopada", "grudnia"],
    ar: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"],
  };

  const DAYS = {
    id: ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"],
    en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    de: ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"],
    fr: ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"],
    pt: ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"],
    pl: ["niedziela", "poniedziałek", "wtorek", "środa", "czwartek", "piątek", "sobota"],
    ar: ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"],
  };


  const KIND_LABEL = {
    ad: {
      ID: "IKLAN", SA: "ADVERTISEMENT", DE: "ANZEIGE",
      VN: "ADVERTISEMENT", TH: "ADVERTISEMENT", AE: "ADVERTISEMENT", US: "ADVERTISEMENT",
      IN: "ADVERTISEMENT", NG: "ADVERTISEMENT",
      JP: "広告", KR: "광고", FR: "PUBLICITÉ", BR: "PUBLICIDADE", PL: "REKLAMA", EG: "إعلان",
    },
    title: {
      ID: "KATALOG", SA: "PRODUCT LISTING", DE: "PRODUKTSEITE",
      VN: "PRODUCT LISTING", TH: "PRODUCT LISTING", AE: "PRODUCT LISTING", US: "PRODUCT LISTING",
      IN: "PRODUCT LISTING", NG: "PRODUCT LISTING",
      JP: "商品一覧", KR: "상품 목록", FR: "CATALOGUE", BR: "CATÁLOGO", PL: "KATALOG", EG: "كتالوج",
    },
    social: {
      ID: "MEDIA SOSIAL", SA: "SOCIAL POST", DE: "SOCIAL POST",
      VN: "SOCIAL POST", TH: "SOCIAL POST", AE: "SOCIAL POST", US: "SOCIAL POST",
      IN: "SOCIAL POST", NG: "SOCIAL POST",
      JP: "SNS投稿", KR: "SNS 게시물", FR: "POST SOCIAL", BR: "POST SOCIAL", PL: "POST SPOŁECZNOŚCIOWY", EG: "منشور اجتماعي",
    },
    email: {
      ID: "SURAT", SA: "BUSINESS EMAIL", DE: "GESCHÄFTSMAIL",
      VN: "BUSINESS EMAIL", TH: "BUSINESS EMAIL", AE: "BUSINESS EMAIL", US: "BUSINESS EMAIL",
      IN: "BUSINESS EMAIL", NG: "BUSINESS EMAIL",
      JP: "ビジネスメール", KR: "비즈니스 메일", FR: "E-MAIL PRO", BR: "E-MAIL COMERCIAL", PL: "E-MAIL BIZNESOWY", EG: "بريد تجاري",
    },
  };

  const SEVERITY_LABEL = { 1: "提示", 2: "警告", 3: "引爆" };

  const STANCE = {
    anger: { zh: "愤怒", tone: "anger" },
    defend: { zh: "辩护", tone: "defend" },
    observe: { zh: "旁观", tone: "observe" },
  };

  /* 真实炎上报道的“进展线”：发布 → 被截图扩散 → 品牌回应/未回应 */
  const INCIDENT = {
    en: {
      head: "WHAT HAPPENED", d1: "Day 1", t1: "Material posted on the brand's channels.",
      d2: "Day 2", t2: "Users screenshot it; criticism spreads.", now: "Now",
      unanswered: "The brand has not commented.",
      removed: "The material has been taken down.",
      apologized: "The brand has issued an apology.",
    },
    id: {
      head: "KRONOLOGI", d1: "Hari 1", t1: "Materi diunggah di kanal merek.",
      d2: "Hari 2", t2: "Warganet menangkap layar dan kritik menyebar.", now: "Saat ini",
      unanswered: "Merek belum memberi komentar.",
      removed: "Materi telah diturunkan.",
      apologized: "Merek telah menyampaikan permintaan maaf.",
    },
    de: {
      head: "WAS IST PASSIERT", d1: "Tag 1", t1: "Material auf den Kanälen der Marke veröffentlicht.",
      d2: "Tag 2", t2: "Nutzer machen Screenshots, Kritik breitet sich aus.", now: "Jetzt",
      unanswered: "Die Marke hat sich nicht geäußert.",
      removed: "Das Material wurde entfernt.",
      apologized: "Die Marke hat sich entschuldigt.",
    },
    fr: {
      head: "CE QUI S’EST PASSÉ", d1: "Jour 1", t1: "Le support est publié sur les comptes de la marque.",
      d2: "Jour 2", t2: "Les internautes capturent l’image, la critique se diffuse.", now: "Aujourd’hui",
      unanswered: "La marque n’a pas réagi.",
      removed: "Le support a été retiré.",
      apologized: "La marque a présenté ses excuses.",
    },
    pt: {
      head: "O QUE ACONTECEU", d1: "Dia 1", t1: "O material foi publicado nos canais da marca.",
      d2: "Dia 2", t2: "Usuários capturam a imagem e a crítica se espalha.", now: "Agora",
      unanswered: "A marca não se pronunciou.",
      removed: "O material foi retirado.",
      apologized: "A marca pediu desculpas.",
    },
    pl: {
      head: "CO SIĘ STAŁO", d1: "Dzień 1", t1: "Materiał opublikowano na kanałach marki.",
      d2: "Dzień 2", t2: "Użytkownicy robią zrzuty, krytyka się rozprzestrzenia.", now: "Teraz",
      unanswered: "Marka nie skomentowała.",
      removed: "Materiał został usunięty.",
      apologized: "Marka przeprosiła.",
    },
    ja: {
      head: "経過", d1: "1日目", t1: "ブランドの公式アカウントで素材を公開。",
      d2: "2日目", t2: "利用者がスクリーンショットを拡散し、批判が広がる。", now: "現在",
      unanswered: "ブランドはまだ回答していない。",
      removed: "素材は削除された。",
      apologized: "ブランドが謝罪した。",
    },
    ko: {
      head: "경과", d1: "1일차", t1: "브랜드 채널에 소재를 공개.",
      d2: "2일차", t2: "사용자들이 캡처를 퍼뜨리며 비판이 확산.", now: "현재",
      unanswered: "브랜드는 아직 입장을 내지 않았다.",
      removed: "해당 소재는 삭제됐다.",
      apologized: "브랜드가 사과했다.",
    },
    ar: {
      head: "التسلسل الزمني", d1: "اليوم الأول", t1: "نُشرت المادة على قنوات العلامة.",
      d2: "اليوم الثاني", t2: "تداول المستخدمون الصورة وانتشر الانتقاد.", now: "الآن",
      unanswered: "لم تعلق العلامة التجارية.",
      removed: "تمت إزالة المادة.",
      apologized: "قدمت العلامة اعتذاراً.",
    },
  };

  function statusFor(ruleId) {
    let h = 0;
    const s = String(ruleId || "");
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 9973;
    return ["unanswered", "removed", "apologized"][h % 3];
  }

  /* 报道正文已经写了“未回应 / 已下架 / 已道歉”，进展线必须跟着走 */
  const APOLOGY_ACT = /apologiz(e|es|ed|ing)|apologis(e|es|ed|ing)|issued an apology|menyampaikan permintaan maaf|mengeluarkan permintaan maaf|telah meminta maaf|(?<!diminta )(?<!menuntut )(?<!desak )\bminta maaf\b|entschuldigt sich|entschuldigte sich|présente ses excuses|s’excuse|s'excuse|pede desculpas|pediu desculpas|se desculpou|przeprasza|przeprosiła|przeprosił|謝罪した|謝罪する|謝罪へ|謝罪に追い込|お詫び|사과했다|사과합니다|사과한다|사과문|اعتذرت|تعتذر|قدمت اعتذاراً|اعتذار رسمي/i;
  const REMOVAL_ACT = /has been (taken down|removed)|was (taken down|removed)|pulls? the (ad|post|video)|withdrawn|withdraw|telah diturunkan|sudah dihapus|telah dihapus|ditarik|wurde entfernt|wurde gelöscht|entfernt|a été retiré|a été supprimé|retiré|foi retirado|foi removido|został usunięty|została usunięta|削除された|削除した|取り下げた|삭제됐다|삭제되었다|삭제했다|تمت إزالة|تم حذف/i;
  const NO_COMMENT_ACT = /has not commented|did not comment|did not respond|has not responded|hasn't commented|no comment|declined to comment|belum memberi komentar|belum memberikan komentar|belum berkomentar|belum menanggapi|hat sich nicht geäußert|keine Stellung|n'a pas réagi|n’a pas réagi|n'a pas commenté|não se pronunciou|não comentou|nie skomentowała|nie skomentował|回答していない|コメントしていない|コメントを控え|입장을 내지 않았다|입장을 밝히지 않았다|لم تعلق|لم ترد|امتنعت عن التعليق/i;

  function statusFromNarrative(ai) {
    if (!ai) return "";
    const text = String(ai.headline || "") + " " + String(ai.lede || "");
    if (APOLOGY_ACT.test(text)) return "apologized";
    if (REMOVAL_ACT.test(text)) return "removed";
    if (NO_COMMENT_ACT.test(text)) return "unanswered";
    return "";
  }

  function incidentFor(ruleId, lang, ai) {
    const copy = INCIDENT[lang] || INCIDENT.en;
    const valid = ["unanswered", "removed", "apologized"];
    const status =
      (ai && valid.indexOf(ai.status) >= 0 && ai.status) ||
      statusFromNarrative(ai) ||
      statusFor(ruleId);
    const beats = ai && Array.isArray(ai.timeline) && ai.timeline.length === 3
      ? ai.timeline.map(function (x) {
          const s = String(x || "").trim();
          if (s.length <= 160) return s;
          const cut = s.slice(0, 160);
          const stop = Math.max(cut.lastIndexOf(" "), cut.lastIndexOf("."), cut.lastIndexOf("。"), cut.lastIndexOf("،"));
          return (stop > 100 ? cut.slice(0, stop) : cut) + "…";
        })
      : [copy.t1, copy.t2, copy[status]];
    return {
      head: copy.head,
      status: status,
      rows: [
        { when: copy.d1, text: beats[0] },
        { when: copy.d2, text: beats[1] },
        { when: copy.now, text: beats[2] },
      ],
    };
  }

  const NEWSROOM = global.FP_NEWSROOM || {};

  /* newsroom.js 没加载时也要能出报，不空屏 */
  const FALLBACK_EDITION = {
    mastheadName: "FRONTPAGE",
    tagline: "DAILY EDITION",
    city: "",
    mastheadStyle: "center",
    ruleTop: 3,
    ruleBottom: 1,
    dateStyle: "en-long",
    issueLabel: "NO.",
    price: "",
    section: "BUSINESS",
    pageTag: "FRONT PAGE",
    readers: "READERS WRITE",
    byline: "By the Newsroom",
    captionPrefix: "Illustration:",
    caption: "",
    captionPass: "",
    likeLabel: "likes",
    demoLabel: "demo",
    stamp: "DEMO · FICTION",
    followup: "",
    kicker: null,
    dropCap: true,
    justify: true,
    layout: { photo: "beside", photoWidth: 40, columns: 2, columnRule: false, lead: "drop", quote: "center" },
    pass: {
      headline: "No Major Story Today",
      headlineZh: "今日无重大新闻",
      lede: "Nothing in this material triggered a rule.",
      ledeZh: "按当前规则核对，这份材料没有触发项。",
    },
  };

  function editionFor(country) {
    return Object.assign(
      {},
      FALLBACK_EDITION,
      NEWSROOM.default || {},
      NEWSROOM[country] || {}
    );
  }

  function kickerFor(edition, category) {
    if (!edition.kicker) return "";
    return edition.kicker[category] || edition.section || "";
  }

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function dayOfYear(d) {
    const start = new Date(d.getFullYear(), 0, 0);
    return Math.floor((d - start) / 86400000);
  }

  function dateLine(d, style) {
    const lang = String(style || "en").slice(0, 2);
    const dow = (DAYS[lang] || DAYS.en)[d.getDay()];
    const mon = (MONTHS[lang] || MONTHS.en)[d.getMonth()];
    const y = d.getFullYear();
    const m = d.getMonth() + 1;
    const day = d.getDate();
    if (style === "ja-num") return `${y}年${m}月${day}日`;
    if (style === "ko-num") return `${y}년 ${m}월 ${day}일`;
    if (style === "de-long") return `${dow}, ${day}. ${mon} ${y}`;
    if (style === "en-us") return `${dow}, ${mon} ${day}, ${y}`;
    if (style === "fr-long") return `${dow} ${day} ${mon} ${y}`;
    if (style === "pt-long") return `${dow}, ${day} de ${mon} de ${y}`;
    if (style === "pl-long") return `${dow}, ${day} ${mon} ${y}`;
    if (style === "ar-long") return `${dow}، ${day} ${mon} ${y}`;
    return `${dow}, ${day} ${mon} ${y}`;
  }

  function pickPrimary(hits) {
    return hits
      .slice()
      .sort((a, b) => {
        if (b.severity !== a.severity) return b.severity - a.severity;
        /* 同级时优先文案命中：句子能直接引用，比画面标签更好写标题 */
        const aVisual = a.sentenceIndex < 0 ? 1 : 0;
        const bVisual = b.sentenceIndex < 0 ? 1 : 0;
        if (aVisual !== bVisual) return aVisual - bVisual;
        return (a.start || 0) - (b.start || 0);
      })[0];
  }

  function buildTimeline(scanResult) {
    /* 同一句里同一规则只算一条 */
    const seen = new Set();
    const rows = [];
    const hitCounts = {};
    scanResult.hits.forEach((hit) => {
      const isVisual = hit.sentenceIndex < 0;
      const key = hit.ruleId + "#" + (isVisual ? "visual" : hit.sentenceIndex);
      hitCounts[key] = (hitCounts[key] || 0) + 1;
    });

    scanResult.hits.forEach((hit) => {
      const isVisual = hit.sentenceIndex < 0;
      const key = hit.ruleId + "#" + (isVisual ? "visual" : hit.sentenceIndex);
      if (seen.has(key)) return;
      seen.add(key);

      if (isVisual) {
        rows.push({
          kind: "visual",
          hitsInSentence: hitCounts[key],
          label: hit.rule.visual ? hit.rule.visual.tag : hit.keyword,
          hint: hit.rule.visual ? hit.rule.visual.hint : "",
          sentence: "",
          sentenceIndex: -1,
          marker: null,
          sources: hit.sources || ["visual"],
          severity: hit.severity,
          ruleId: hit.ruleId,
          title: hit.rule.title,
          category: hit.rule.category,
          keyword: hit.keyword,
          why: hit.rule.why,
          fix: hit.rule.fix,
          headline: hit.rule.headline,
          isPrimary: false,
        });
        return;
      }

      const sentence = scanResult.sentences[hit.sentenceIndex] || {
        text: scanResult.text,
        start: 0,
        end: scanResult.text.length,
      };
      const markerStart = Math.max(0, Math.min(hit.start - sentence.start, sentence.text.length));
      const markerEnd = Math.max(markerStart + 1, Math.min(hit.end - sentence.start, sentence.text.length));

      rows.push({
        kind: "text",
        hitsInSentence: hitCounts[key],
        severity: hit.severity,
        ruleId: hit.ruleId,
        title: hit.rule.title,
        category: hit.rule.category,
        keyword: hit.keyword,
        why: hit.rule.why,
        fix: hit.rule.fix,
        headline: hit.rule.headline,
        sentence: sentence.text,
        sentenceIndex: hit.sentenceIndex,
        marker: { start: markerStart, end: markerEnd },
        sources: hit.sources || ["text"],
        visualTag: hit.rule.visual ? hit.rule.visual.tag : "",
        visualHint: hit.rule.visual ? hit.rule.visual.hint : "",
        isPrimary: false,
      });
    });

    return rows.map((r, i) => ({ ...r, n: i + 1 }));
  }

  function composeComments(scanResult, primary) {
    const out = (primary.rule.comments || []).map((c) => ({
      stance: c.stance,
      stanceZh: (STANCE[c.stance] || STANCE.observe).zh,
      name: c.name,
      text: c.text,
      zh: c.zh,
      likes: c.likes,
      fromRule: primary.ruleId,
    }));

    /* 第二条规则若有旁观视角，替换掉第三条评论 */
    const secondary = scanResult.hits.find((h) => h.ruleId !== primary.ruleId);
    if (secondary && out.length >= 3) {
      const extra = (secondary.rule.comments || []).find((c) => c.stance === "observe");
      if (extra) {
        out[out.length - 1] = {
          stance: "observe",
          stanceZh: STANCE.observe.zh,
          name: extra.name,
          text: extra.text,
          zh: extra.zh,
          likes: extra.likes,
          fromRule: secondary.ruleId,
        };
      }
    }
    return out;
  }

  function compose({ text, country, kind, visualTags }) {
    const scanResult = global.FPDetect.scan(text, country, visualTags);
    const meta = scanResult.meta || (global.FP_COUNTRIES || {})[country];
    const edition = editionFor(country);
    const now = new Date();

    const base = {
      scan: scanResult,
      country,
      countryMeta: meta,
      kind: kind || "ad",
      kindLabel: (KIND_LABEL[kind || "ad"] || KIND_LABEL.ad)[country] || "ADVERT",
      dateLine: dateLine(now, edition.dateStyle),
      issueLine: (edition.issueLabel || "NO.") + " " + pad2(dayOfYear(now)),
      edition,
      styleClass: "sheet--" + String(country).toLowerCase(),
      generatedAt: now.toISOString(),
    };

    /* ---------- 零命中 ---------- */
    if (!scanResult.hits.length) {
      return {
        ...base,
        state: "pass",
        kicker: "",
        headline: edition.pass.headline,
        headlineZh: edition.pass.headlineZh,
        lede: edition.pass.lede,
        ledeZh: edition.pass.ledeZh,
        quote: null,
        comments: [],
        timeline: [],
        primary: null,
        alsoHits: [],
        narrative: { source: "none", model: "" },
        verdict: {
          ruleCount: 0,
          hitCount: 0,
          maxSeverity: 0,
          summaryZh:
            "0 处命中。规则库共检查 " +
            scanResult.rulePool +
            " 条（" +
            country +
            "）。空结果只说明没撞上这 " +
            scanResult.rulePool +
            " 条，不说明文案安全。",
        },
      };
    }

    /* ---------- 有命中 ---------- */
    const primary = pickPrimary(scanResult.hits);
    const timeline = buildTimeline(scanResult);
    timeline.forEach((t) => {
      t.isPrimary =
        t.ruleId === primary.ruleId && t.sentenceIndex === primary.sentenceIndex;
    });

    /* 叙事层：优先用生成期缓存（知乎直答），否则用手写素材 */
    const ai = NARRATIVES[primary.ruleId];
    const useAi =
      !!ai &&
      typeof ai.headline === "string" &&
      ai.headline.trim().length > 0 &&
      typeof ai.lede === "string" &&
      ai.lede.trim().length > 0 &&
      Array.isArray(ai.comments) &&
      ai.comments.length === 3 &&
      ["anger", "defend", "observe"].every(function (s) {
        return ai.comments.some(function (c) {
          return c && c.stance === s;
        });
      });

    const narrative = useAi
      ? {
          source: "ai",
          model: NARRATIVE_META.model || "",
          headline: ai.headline.trim(),
          headlineZh: ai.headlineZh || primary.rule.headlineZh,
          lede: ai.lede.trim(),
          ledeZh: ai.ledeZh || primary.rule.ledeZh,
          status: ai.status,
          timeline: ai.timeline,
          comments: ["anger", "defend", "observe"].map(function (stance) {
            const c = ai.comments.find(function (x) {
              return x.stance === stance;
            });
            return {
              stance: stance,
              stanceZh: STANCE[stance].zh,
              name: c.name,
              text: c.text,
              zh: c.zh,
              likes: c.likes,
              fromRule: primary.ruleId,
            };
          }),
        }
      : {
          source: primary.rule.custom ? "custom" : primary.rule.auto ? "ai" : "human",
          model: primary.rule.auto ? "zhida-fast-1p5（构建期）" : "",
          headline: primary.rule.headline,
          headlineZh: primary.rule.headlineZh,
          lede: primary.rule.lede,
          ledeZh: primary.rule.ledeZh,
          comments: composeComments(scanResult, primary),
        };

    const comments = narrative.comments;
    const POLISH = (global.FP_COMMENTS_POLISH || {})[primary.ruleId];
    if (POLISH && POLISH.length >= 3) {
      narrative.comments = POLISH.map(function (c) {
        const stance = (STANCE[c.stance] && c.stance) || "observe";
        return {
          stance: stance,
          stanceZh: STANCE[stance].zh,
          name: c.name,
          text: c.text,
          zh: c.zh,
          likes: c.likes,
          fromRule: primary.ruleId,
        };
      });
    }
    const finalComments = narrative.comments;
    const quoteSource = finalComments.find(function (c) {
      return c.stance === "anger";
    }) || finalComments[0];
    const others = scanResult.hits.filter((h) => h.ruleId !== primary.ruleId);
    const uniqueTitles = [];
    others.forEach((h) => {
      if (!uniqueTitles.some((t) => t.ruleId === h.ruleId)) {
        uniqueTitles.push({ ruleId: h.ruleId, title: h.rule.title, severity: h.severity });
      }
    });

    const sevCounts = { 1: 0, 2: 0, 3: 0 };
    scanResult.hits.forEach((h) => {
      sevCounts[h.severity] += 1;
    });
    const parts = [];
    if (sevCounts[3]) parts.push("引爆级 " + sevCounts[3]);
    if (sevCounts[2]) parts.push("警告级 " + sevCounts[2]);
    if (sevCounts[1]) parts.push("提示级 " + sevCounts[1]);

    const textCount = scanResult.hits.filter(function (h) {
      return h.sentenceIndex >= 0;
    }).length;
    const visualCount = scanResult.hits.length - textCount;
    const sourceNote =
      textCount && visualCount ? "（文案 " + textCount + " · 画面 " + visualCount + "）" : "";

    return {
      ...base,
      state: "hit",
      kicker: kickerFor(edition, primary.rule.category),
      headline: narrative.headline,
      headlineZh: narrative.headlineZh,
      lede: narrative.lede,
      ledeZh: narrative.ledeZh,
      narrative: { source: narrative.source, model: narrative.model },
      incident: incidentFor(primary.ruleId, (meta && meta.lang) || "en", ai),
      quote: quoteSource
        ? {
            text: quoteSource.text,
            zh: quoteSource.zh,
            name: quoteSource.name,
            likes: quoteSource.likes,
          }
        : null,
      comments: finalComments,
      timeline,
      primary: {
        ruleId: primary.ruleId,
        title: primary.rule.title,
        severity: primary.severity,
        why: primary.rule.why,
        fix: primary.rule.fix,
        category: primary.rule.category,
        keyword: primary.keyword,
      },
      alsoHits: uniqueTitles,
      verdict: {
        ruleCount: new Set(scanResult.hits.map((h) => h.ruleId)).size,
        hitCount: scanResult.hits.length,
        maxSeverity: scanResult.maxSeverity,
        severityLabel: SEVERITY_LABEL[scanResult.maxSeverity] || "提示",
        summaryZh:
          "共 " +
          scanResult.hits.length +
          " 处命中" +
          sourceNote +
          "，涉及 " +
          new Set(scanResult.hits.map((h) => h.ruleId)).size +
          " 条规则（" +
          (parts.join(" / ") || "提示级") +
          "）。最重一条：" +
          primary.rule.title +
          "。",
      },
    };
  }

  global.FPNarrate = { compose, SEVERITY_LABEL, STANCE };
})(window);
