/* 头版 FrontPage · 浏览器端图片自动识别
 *
 * 不用云端视觉 API，也不上传图片：
 *   - Tesseract.js：识别海报里的文字，自动填进文案
 *   - COCO-SSD：人物、酒杯、瓶子、餐桌等物体
 *   - MobileNet：啤酒杯、酒瓶、泳装、猪等 ImageNet 类别
 *
 * 模型首次使用时从 CDN 加载，之后浏览器缓存；离线时自动降级为手动勾选。
 */
(function (global) {
  "use strict";

  const CDN = {
    tf: "vendor/tfjs/tf.min.js",
    coco: "vendor/tfjs/coco-ssd.min.js",
    mobile: "vendor/tfjs/mobilenet.min.js",
    tesseract: "vendor/tesseract/tesseract.min.js",
  };

  const ALCOHOL = /beer glass|beer bottle|wine bottle|wine glass|cocktail shaker|red wine|white wine|pub|bar/i;
  const SWIM = /bikini|swimming trunks|maillot|swimsuit/i;
  const PORK = /^(hog|wild boar|pig|swine)$/i;

  let scriptPromise = null;
  let tesseractPromise = null;
  let cocoModel = null;
  let mobileModel = null;

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      const existing = document.querySelector('script[data-fp-vision="' + src + '"]');
      if (existing) {
        if (existing.getAttribute("data-loaded") === "1") return resolve();
        existing.addEventListener("load", function () { resolve(); });
        existing.addEventListener("error", function () { reject(new Error("模型脚本加载失败")); });
        return;
      }
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.setAttribute("data-fp-vision", src);
      s.onload = function () {
        s.setAttribute("data-loaded", "1");
        resolve();
      };
      s.onerror = function () {
        reject(new Error("模型脚本加载失败：" + src));
      };
      document.head.appendChild(s);
    });
  }

  async function ensureTf() {
    if (global.tf && global.cocoSsd && global.mobilenet) return;
    if (!scriptPromise) {
      scriptPromise = (async function () {
        await loadScript(CDN.tf);
        await loadScript(CDN.coco);
        await loadScript(CDN.mobile);
      })();
    }
    await scriptPromise;
    if (global.tf && global.tf.ready) await global.tf.ready();
  }

  async function ensureTesseract() {
    if (global.Tesseract) return;
    if (!tesseractPromise) {
      const url = new URL(CDN.tesseract, document.baseURI).href;
      tesseractPromise = loadScript(url);
    }
    await tesseractPromise;
  }

  async function runOcr(image, onProgress, langs) {
    await ensureTesseract();
    const langPath = new URL("vendor/tessdata/", document.baseURI).href;
    const result = await withTimeout(
      global.Tesseract.recognize(image, langs || "eng", {
        workerPath: new URL("vendor/tesseract/worker.min.js", document.baseURI).href,
        corePath: new URL("vendor/tesseract/tesseract-core-simd-lstm.wasm.js", document.baseURI).href,
        langPath: langPath,
        gzip: false,
        logger: function (m) {
          if (m && m.status === "recognizing text") {
            if (onProgress) onProgress(Math.round((m.progress || 0) * 100));
          }
        },
      }),
      45000,
      "OCR "
    );
    return {
      text: cleanOcr(result && result.data && result.data.text),
      confidence: result && result.data && Number(result.data.confidence) || 0,
    };
  }

  async function ocrCanvas(canvas, langs) {
    const result = await runOcr(canvas, null, langs);
    return result.text;
  }

  async function ensureModels(onProgress) {
    await ensureTf();
    const modelBase = new URL("vendor/", document.baseURI).href;
    const retry = async function (fn, tries) {
      let last;
      for (let i = 0; i < (tries || 3); i++) {
        try { return await fn(); }
        catch (err) { last = err; await new Promise(function (r) { setTimeout(r, 800 * (i + 1)); }); }
      }
      throw last;
    };
    if (!cocoModel) {
      onProgress({ stage: "models", message: "加载物体识别模型…" });
      cocoModel = await retry(function () {
        return global.cocoSsd.load({
          base: "lite_mobilenet_v2",
          modelUrl: modelBase + "coco-lite/model.json",
        });
      });
    }
    if (!mobileModel) {
      onProgress({ stage: "models", message: "加载图像分类模型…" });
      mobileModel = await retry(function () {
        return global.mobilenet.load({
          version: 2,
          alpha: 1.0,
          modelUrl: modelBase + "mobilenet/model.json",
        });
      });
    }
  }

  function loadImage(url) {
    return new Promise(function (resolve, reject) {
      const img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function () { reject(new Error("图片解码失败")); };
      img.src = url;
    });
  }

  function withTimeout(promise, ms, label) {
    return new Promise(function (resolve, reject) {
      let done = false;
      const timer = setTimeout(function () {
        if (done) return;
        done = true;
        reject(new Error(label + "超时"));
      }, ms);
      promise.then(function (value) {
        if (done) return;
        done = true;
        clearTimeout(timer);
        resolve(value);
      }, function (err) {
        if (done) return;
        done = true;
        clearTimeout(timer);
        reject(err);
      });
    });
  }

  function cleanOcr(text) {
    return String(text || "")
      .replace(/[|_~`^]+/g, " ")
      .replace(/\s+/g, " ")
      .replace(/^[\s:;,.·-]+|[\s:;,.·-]+$/g, "")
      .trim();
  }

  function looksLikeText(s, confidence, langs) {
    const text = String(s || "");
    if (text.length < 12) return false;
    if (typeof confidence === "number" && confidence > 0 && confidence < 40) return false;
    const cjk = (text.match(/[\u4E00-\u9FFF]/g) || []).length;
    const arabic = (text.match(/[\u0600-\u06FF]/g) || []).length;
    const hangul = (text.match(/[\uAC00-\uD7AF]/g) || []).length;
    const thai = (text.match(/[\u0E00-\u0E7F]/g) || []).length;
    const deva = (text.match(/[\u0900-\u097F]/g) || []).length;
    if (cjk >= 8 || arabic >= 8 || hangul >= 8 || thai >= 6 || deva >= 8) return true;
    const letters = (text.match(/[A-Za-zÀ-ÿ]/g) || []).length;
    const words = text.match(/[A-Za-zÀ-ÿ]{3,}/g) || [];
    const solid = words.filter(function (w) {
      return w.length >= 4 && /[aeiouyà-ÿ]/i.test(w);
    });
    if (letters < 12 || words.length < 4 || solid.length < 2) return false;
    const ratio = letters / Math.max(1, text.length);
    if (ratio < 0.55) return false;
    if (String(langs || "").indexOf("eng") >= 0) {
      const common = (text.match(/\b(the|and|of|to|in|for|with|on|by|at|from|this|that|new|best|free|now|you|your|our|we|is|are|be|chocolate|chocolates|beer|wine|food|sweet|delicious|offer|limited|days|price|order|stock|delivery|shop|buy|sale|summer|friend|ramadan|halal|advertisement|poster)\b/gi) || []).length;
      return common >= 2;
    }
    return true;
  }

  function mapFilenameTags(name) {
    const tags = new Set();
    const reasons = [];
    const s = String(name || "");
    if (/(beer|ale|lager|bock|wine|alcohol|champagne|cocktail|whisk|vodka|rum|gin)/i.test(s)) {
      tags.add("饮酒或碰杯画面");
      reasons.push("文件名含酒类线索");
    }
    if (/(pork|bacon|ham|pig|swine)/i.test(s)) {
      tags.add("猪肉或猪形象");
      reasons.push("文件名含猪肉线索");
    }
    if (/(bikini|swimsuit|swimwear|beach)/i.test(s)) {
      tags.add("泳装或暴露着装");
      reasons.push("文件名含泳装线索");
    }
    return { tags: Array.from(tags), reasons: reasons };
  }

  function overlapRatio(a, b) {
    if (!a || !b) return 0;
    const x1 = Math.max(a[0], b[0]);
    const y1 = Math.max(a[1], b[1]);
    const x2 = Math.min(a[0] + a[2], b[0] + b[2]);
    const y2 = Math.min(a[1] + a[3], b[1] + b[3]);
    if (x2 <= x1 || y2 <= y1) return 0;
    const inter = (x2 - x1) * (y2 - y1);
    return inter / Math.min(a[2] * a[3], b[2] * b[3]);
  }

  function mapTextTags(text) {
    const tags = new Set();
    const reasons = [];
    const s = String(text || "");
    if (/\b(beer|ale|lager|bock|brew|wine|champagne|cocktail|whisk(e)?y|vodka|rum|gin|sake)\b|啤酒|红酒|白酒|香槟|鸡尾酒|威士忌|伏特加|朗姆|清酒|酒精/i.test(s)) {
      tags.add("饮酒或碰杯画面");
      reasons.push("海报文字出现酒类词");
    }
    if (/\b(pork|bacon|ham|pig|swine|lard|charcuterie)\b|猪肉|培根|火腿|香肠|腊肉/i.test(s)) {
      tags.add("猪肉或猪形象");
      reasons.push("海报文字出现猪肉词");
    }
    if (/\b(bikini|swimsuit|swimwear|beachwear)\b|泳装|比基尼|泳衣|沙滩装/i.test(s)) {
      tags.add("泳装或暴露着装");
      reasons.push("海报文字出现泳装词");
    }
    return { tags: Array.from(tags), reasons: reasons };
  }

  function mapTags(coco, mobile) {
    const tags = new Set();
    const reasons = [];
    const objects = [];

    (coco || []).forEach(function (d) {
      if (d && d.class && d.score >= 0.35) {
        objects.push({ label: d.class, score: d.score, source: "coco" });
      }
    });
    (mobile || []).forEach(function (d) {
      if (d && d.className && d.probability >= 0.12) {
        objects.push({ label: d.className, score: d.probability, source: "mobile" });
      }
    });

    const people = (coco || []).filter(function (d) {
      return d.class === "person" && d.score >= 0.45;
    });
    const hasPerson = people.length > 0;
    const wineGlass = (coco || []).some(function (d) {
      return d.class === "wine glass" && d.score >= 0.35;
    });
    const bottle = (coco || []).some(function (d) {
      return d.class === "bottle" && d.score >= 0.4;
    });
    const mobileAlcohol = (mobile || []).some(function (d) {
      return ALCOHOL.test(d.className) && d.probability >= 0.15;
    });
    if (wineGlass || mobileAlcohol || (bottle && hasPerson)) {
      tags.add("饮酒或碰杯画面");
      reasons.push(wineGlass ? "识别到酒杯" : mobileAlcohol ? "识别到酒类/酒杯" : "人物与瓶子同框");
    }

    const swim = (mobile || []).some(function (d) {
      return SWIM.test(d.className) && d.probability >= 0.12;
    });
    if (swim) {
      tags.add("泳装或暴露着装");
      reasons.push("识别到泳装类图像");
    }

    const pork = (mobile || []).some(function (d) {
      return PORK.test(d.className) && d.probability >= 0.12;
    });
    if (pork) {
      tags.add("猪肉或猪形象");
      reasons.push("识别到猪/野猪");
    }

    if (people.length >= 2 && overlapRatio(people[0].bbox, people[1].bbox) > 0.28) {
      tags.add("男女亲密接触");
      reasons.push("两个人像框高度重叠");
    }

    return { tags: Array.from(tags), reasons: reasons, objects: objects };
  }

  async function analyze(file, onProgress, langs) {
    const progress = typeof onProgress === "function" ? onProgress : function () {};
    progress({ stage: "start", message: "正在识别图片…" });

    let ocrText = "";
    let ocrConfidence = 0;
    let ocrError = "";
    let modelError = "";
    let coco = [];
    let mobile = [];

    /* OCR 和模型加载并行；任一失败都不影响另一条链路 */
    const ocrTask = (async function () {
      try {
        progress({ stage: "ocr", message: "读取海报文字…" });
        await ensureTesseract();
        const base = new URL("vendor/tesseract/", document.baseURI).href;
        const result = await runOcr(file, function (pct) {
          progress({ stage: "ocr", message: "读取海报文字… " + pct + "%" });
        }, langs);
        ocrText = result.text;
        ocrConfidence = result.confidence;
      } catch (err) {
        ocrError = err.message;
      }
    })();

    const modelTask = (async function () {
      try {
        await withTimeout(ensureModels(progress), 45000, "画面模型");
        progress({ stage: "detect", message: "识别画面物体…" });
        const url = URL.createObjectURL(file);
        try {
          const img = await loadImage(url);
          const [c, m] = await Promise.all([
            cocoModel.detect(img).catch(function () { return []; }),
            mobileModel.classify(img, 5).catch(function () { return []; }),
          ]);
          coco = c || [];
          mobile = m || [];
        } finally {
          URL.revokeObjectURL(url);
        }
      } catch (err) {
        modelError = err.message;
      }
    })();

    await Promise.all([ocrTask, modelTask]);

    const mapped = mapTags(coco, mobile);
    const usableText = looksLikeText(ocrText, ocrConfidence, langs) ? ocrText : "";
    const textMapped = mapTextTags(usableText);
    const nameMapped = mapFilenameTags(file && file.name);
    const allTags = Array.from(new Set(mapped.tags.concat(textMapped.tags, nameMapped.tags)));

    progress({ stage: "done", message: "识别完成" });
    return {
      text: usableText,
      tags: allTags,
      reasons: mapped.reasons.concat(textMapped.reasons, nameMapped.reasons),
      objects: mapped.objects,
      ocrError: ocrError,
      modelError: modelError,
      hasText: !!usableText,
    };
  }

  global.FPVision = { analyze: analyze, ocrCanvas: ocrCanvas };
})(window);
