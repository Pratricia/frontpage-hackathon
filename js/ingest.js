/* 头版 FrontPage · 素材导入层
 * txt/md/csv/json 直读；docx 用 DecompressionStream 解压取正文；
 * pdf 按需加载 pdf.js；图片只取缩略图与尺寸。
 */
(function (global) {
  "use strict";

  const TEXT_EXT = ["txt", "md", "markdown", "csv", "json", "log"];
  const IMAGE_EXT = ["png", "jpg", "jpeg", "webp", "gif", "avif"];
  const MAX_TEXT = 8000;

  function extOf(name) {
    const m = String(name || "").toLowerCase().match(/\.([a-z0-9]+)$/);
    return m ? m[1] : "";
  }

  function clip(text, max) {
    const s = String(text || "");
    const limit = max || MAX_TEXT;
    if (s.length <= limit) return { text: s, clipped: false };
    return { text: s.slice(0, limit), clipped: true };
  }

  /* ---------------- docx ---------------- */

  function readZipDirectory(buf) {
    const dv = new DataView(buf);
    let eocd = -1;
    const min = Math.max(0, buf.byteLength - 22 - 65535);
    for (let i = buf.byteLength - 22; i >= min; i--) {
      if (dv.getUint32(i, true) === 0x06054b50) {
        eocd = i;
        break;
      }
    }
    if (eocd < 0) throw new Error("不是有效的 docx（找不到 ZIP 目录）");

    const count = dv.getUint16(eocd + 10, true);
    let off = dv.getUint32(eocd + 16, true);
    const entries = new Map();

    for (let i = 0; i < count; i++) {
      if (off + 46 > buf.byteLength || dv.getUint32(off, true) !== 0x02014b50) break;
      const method = dv.getUint16(off + 10, true);
      const compSize = dv.getUint32(off + 20, true);
      const nameLen = dv.getUint16(off + 28, true);
      const extraLen = dv.getUint16(off + 30, true);
      const commentLen = dv.getUint16(off + 32, true);
      const localOff = dv.getUint32(off + 42, true);
      const name = new TextDecoder("utf-8").decode(new Uint8Array(buf, off + 46, nameLen));
      entries.set(name, { method, compSize, localOff });
      off += 46 + nameLen + extraLen + commentLen;
    }
    return entries;
  }

  async function readZipEntry(buf, entry) {
    const dv = new DataView(buf);
    const nameLen = dv.getUint16(entry.localOff + 26, true);
    const extraLen = dv.getUint16(entry.localOff + 28, true);
    const start = entry.localOff + 30 + nameLen + extraLen;
    const data = new Uint8Array(buf, start, entry.compSize);

    if (entry.method === 0) return data;
    if (entry.method !== 8) throw new Error("docx 使用了不支持的压缩方式");

    if (typeof DecompressionStream === "undefined") {
      throw new Error("当前浏览器不支持解压 docx（请用 Chrome / Edge 最新版）");
    }
    const stream = new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }

  async function docxToText(arrayBuffer) {
    const entries = readZipDirectory(arrayBuffer);
    let entry = entries.get("word/document.xml");
    if (!entry) {
      /* 有些打包工具（如 Windows Compress-Archive）用反斜杠，容忍一下 */
      for (const pair of entries.entries()) {
        if (String(pair[0]).replace(/\\/g, "/") === "word/document.xml") {
          entry = pair[1];
          break;
        }
      }
    }
    if (!entry) throw new Error("不是有效的 docx（缺少正文）");

    const xml = new TextDecoder("utf-8").decode(await readZipEntry(arrayBuffer, entry));
    const dom = new DOMParser().parseFromString(xml, "application/xml");
    if (dom.getElementsByTagName("parsererror").length) {
      throw new Error("docx 正文解析失败");
    }

    const paras = dom.getElementsByTagName("w:p");
    const lines = [];
    for (let i = 0; i < paras.length; i++) {
      const ts = paras[i].getElementsByTagName("w:t");
      let s = "";
      for (let j = 0; j < ts.length; j++) s += ts[j].textContent || "";
      if (ts.length) lines.push(s);
    }
    const text = lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
    if (!text) throw new Error("docx 里没有可提取的文字（可能是纯图片文档）");
    return text;
  }

  /* ---------------- pdf ---------------- */

  let pdfLoading = null;

  function loadPdfJs() {
    if (global.pdfjsLib) return Promise.resolve(global.pdfjsLib);
    if (pdfLoading) return pdfLoading;

    const BASE = new URL("vendor/pdfjs/", document.baseURI).href;
    pdfLoading = new Promise(function (resolve, reject) {
      const script = document.createElement("script");
      script.src = BASE + "pdf.min.js";
      script.async = true;
      const timer = setTimeout(function () {
        reject(new Error("PDF 解析组件加载超时"));
      }, 15000);

      script.onload = function () {
        clearTimeout(timer);
        if (!global.pdfjsLib) {
          reject(new Error("PDF 解析组件初始化失败"));
          return;
        }
        global.pdfjsLib.GlobalWorkerOptions.workerSrc = BASE + "pdf.worker.min.js";
        resolve(global.pdfjsLib);
      };
      script.onerror = function () {
        clearTimeout(timer);
        reject(new Error("无法加载 PDF 解析组件（离线或被网络拦截）"));
      };
      document.head.appendChild(script);
    }).catch(function (err) {
      pdfLoading = null;
      throw err;
    });

    return pdfLoading;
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

  async function ocrPdfServer(arrayBuffer, lang) {
    try {
      const res = await fetch("/api/ocr-pdf?lang=" + encodeURIComponent(lang || "eng"), {
        method: "POST",
        headers: { "Content-Type": "application/pdf" },
        body: arrayBuffer,
      });
      if (!res.ok) return "";
      const data = await res.json();
      return data && data.ok && data.text ? data.text : "";
    } catch (err) {
      return "";
    }
  }

  async function ocrPdfPages(pdf, lang) {
    if (!window.FPVision || typeof window.FPVision.ocrCanvas !== "function") return "";
    const max = Math.min(pdf.numPages, 2);
    const parts = [];
    for (let i = 1; i <= max; i++) {
      try {
        const page = await withTimeout(pdf.getPage(i), 8000, "PDF 页面读取");
        const viewport = page.getViewport({ scale: 2 });
        const canvas = document.createElement("canvas");
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        const ctx = canvas.getContext("2d");
        /* intent:"print" 关掉 pdf.js 的 requestAnimationFrame 调度：
           后台标签页/最小化窗口里 rAF 会暂停，display 模式会一直卡住。
           打印模式只影响色彩/注释处理，对 OCR 截图没有副作用。 */
        await withTimeout(
          page.render({ canvasContext: ctx, viewport: viewport, intent: "print" }).promise,
          12000,
          "PDF 页面渲染"
        );
        const text = await withTimeout(
          window.FPVision.ocrCanvas(canvas, lang),
          45000,
          "PDF OCR"
        );
        canvas.width = 0;
        canvas.height = 0;
        if (text) parts.push(text);
      } catch (err) {
        /* 单页失败就跳过，继续下一页 */
        if (window.console && console.warn) console.warn("PDF OCR page failed:", err && err.message);
      }
    }
    return parts.join("\n\n").trim();
  }

  async function pdfToText(arrayBuffer, opts) {
    const lang = (opts && opts.lang) || "eng";
    const lib = await loadPdfJs();
    let pdf;
    try {
      pdf = await lib.getDocument({ data: new Uint8Array(arrayBuffer.slice(0)) }).promise;
    } catch (err) {
      throw new Error("PDF 打不开（可能加密或损坏）");
    }

    const pages = [];
    const maxPages = Math.min(pdf.numPages, 12);
    for (let i = 1; i <= maxPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      const line = content.items
        .map(function (it) {
          return it.str || "";
        })
        .join(" ")
        .replace(/\s+/g, " ")
        .trim();
      if (line) pages.push(line);
    }

    let text = pages.join("\n\n").trim();
    const rawText = text;
    /* 扫描件有时只带页码/水印，文本层非空但不足以当正文；这种情况也走 OCR。 */
    const tooLittle = text.replace(/\s+/g, "").length < 8;
    let ocrMode = "";
    if (!text || tooLittle) {
      text = await ocrPdfServer(arrayBuffer, lang);
      if (text) ocrMode = "server";
    }
    if (!text) {
      text = await ocrPdfPages(pdf, lang);
      if (text) ocrMode = "browser";
    }
    if (!text && rawText) {
      text = rawText;
      ocrMode = "";
    }
    if (!text) {
      throw new Error("这份 PDF 提取不到文字（扫描件 OCR 也失败）");
    }
    return {
      text: text,
      pages: pdf.numPages,
      truncated: pdf.numPages > maxPages,
      ocr: !!ocrMode,
      ocrMode: ocrMode,
    };
  }

  /* ---------------- 图片 ---------------- */

  function imageInfo(file) {
    return new Promise(function (resolve, reject) {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = function () {
        resolve({
          url: url,
          name: file.name,
          width: img.naturalWidth,
          height: img.naturalHeight,
          bytes: file.size,
        });
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error("图片读不出来（格式可能不支持）"));
      };
      img.src = url;
    });
  }

  /* ---------------- 统一入口 ---------------- */

  async function readFile(file, opts) {
    const ext = extOf(file.name);
    const sizeKb = Math.max(1, Math.round(file.size / 1024));

    if (TEXT_EXT.indexOf(ext) >= 0) {
      const raw = await file.text();
      const c = clip(raw);
      if (!c.text.trim()) throw new Error("文件里没有可用文字（可能是空的）");
      return {
        kind: "text",
        label: ext.toUpperCase(),
        text: c.text,
        clipped: c.clipped,
        chars: c.text.length,
        sizeKb: sizeKb,
      };
    }

    if (ext === "docx") {
      const raw = await docxToText(await file.arrayBuffer());
      const c = clip(raw);
      return {
        kind: "text",
        label: "DOCX",
        text: c.text,
        clipped: c.clipped,
        chars: c.text.length,
        sizeKb: sizeKb,
      };
    }

    if (ext === "pdf") {
      const res = await pdfToText(await file.arrayBuffer(), opts);
      const c = clip(res.text);
      return {
        kind: "text",
        label: "PDF",
        text: c.text,
        clipped: c.clipped || res.truncated,
        ocr: res.ocr,
        ocrMode: res.ocrMode || "",
        chars: c.text.length,
        pages: res.pages,
        sizeKb: sizeKb,
      };
    }

    if (ext === "doc") {
      throw new Error("旧版 .doc 不支持，请另存为 .docx 或 .pdf");
    }

    if (IMAGE_EXT.indexOf(ext) >= 0) {
      const info = await imageInfo(file);
      return {
        kind: "image",
        label: ext.toUpperCase(),
        url: info.url,
        width: info.width,
        height: info.height,
        sizeKb: sizeKb,
      };
    }

    throw new Error("不支持这个格式（可用 txt / md / docx / pdf / 图片）");
  }

  global.FPIngest = {
    readFile: readFile,
    docxToText: docxToText,
    pdfToText: pdfToText,
    loadPdfJs: loadPdfJs,
    imageInfo: imageInfo,
    MAX_TEXT: MAX_TEXT,
    TEXT_EXT: TEXT_EXT,
    IMAGE_EXT: IMAGE_EXT,
  };
})(window);
