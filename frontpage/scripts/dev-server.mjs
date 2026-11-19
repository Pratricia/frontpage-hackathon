#!/usr/bin/env node
/**
 * 头版 FrontPage · 本地预览 + 规则发现服务
 *
 * 静态站点本身零密钥；只有在本地跑这个服务时，「规则库」页的“检查并新增”按钮才能工作。
 * 密钥从 frontpage/.env 或 zhihu-s3/.env 读取，不出服务器。
 *
 *   node scripts/dev-server.mjs
 *   → http://127.0.0.1:8399
 */
import { createServer } from "node:http";
import { readFile, stat, writeFile, mkdtemp, rm } from "node:fs/promises";
import { existsSync, readFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PORT = Number(process.env.FP_PORT) || 8399;
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

let running = false;

function send(res, code, body, type) {
  res.writeHead(code, { "Content-Type": type || "application/json; charset=utf-8", "Cache-Control": "no-store" });
  res.end(body);
}

async function serveStatic(req, res, urlPath) {
  const decoded = decodeURIComponent(urlPath === "/" ? "/index.html" : urlPath);
  /* 不把 .env / .git / .DS_Store 这类本地文件当静态资源发出去 */
  if (decoded.split("/").some((seg) => seg.startsWith("."))) return send(res, 404, "not found", "text/plain");
  const file = path.resolve(ROOT, decoded.replace(/^\/+/, ""));
  if (file !== ROOT && !file.startsWith(ROOT + path.sep)) return send(res, 403, "forbidden", "text/plain");
  try {
    const s = await stat(file);
    if (!s.isFile()) throw new Error("not a file");
    const buf = await readFile(file);
    const type = MIME[path.extname(file).toLowerCase()] || "application/octet-stream";
    if (decoded.startsWith("/vendor/")) {
      res.writeHead(200, {
        "Content-Type": type,
        "Cache-Control": "public, max-age=31536000, immutable",
      });
      res.end(buf);
      return;
    }
    send(res, 200, buf, type);
  } catch {
    send(res, 404, "not found", "text/plain");
  }
}

function readAutoCount() {
  try {
    const s = readFileSync(path.join(ROOT, "js", "data", "rules-auto.js"), "utf8");
    return (s.match(/"id":/g) || []).length;
  } catch {
    return 0;
  }
}

function runDiscovery(country, count, extra) {
  extra = extra || [];
  return new Promise((resolve) => {
    if (running) {
      resolve({ ok: false, message: "已有一个发现任务在跑，等它结束" });
      return;
    }
    running = true;
    const before = readAutoCount();
    const args = ["scripts/discover-rules.mjs", "--count=" + count].concat(extra);
    if (country) args.push("--country=" + country);
    else args.push("--all");
    const child = spawn(process.execPath, args, { cwd: ROOT, env: process.env });
    let out = "";
    const timer = setTimeout(() => {
      try { child.kill(); } catch {}
    }, 600000);
    child.stdout.on("data", (d) => { out += String(d); });
    child.stderr.on("data", (d) => { out += String(d); });
    child.on("close", () => {
      clearTimeout(timer);
      running = false;
      const added = Math.max(0, readAutoCount() - before);
      const tail = out.trim().split(/\r?\n/).slice(-2).join(" ");
      resolve({
        ok: added > 0,
        added,
        message: added ? "新增 " + added + " 条规则" : tail || "没有新增（可能配额用尽或全部重复）",
        raw: out.slice(-1200),
      });
    });
    child.on("error", (err) => {
      clearTimeout(timer);
      running = false;
      resolve({ ok: false, message: "启动失败：" + err.message });
    });
  });
}

function runPdfOcr(file, lang) {
  return new Promise((resolve) => {
    const py = process.env.FP_PYTHON || "python";
    const child = spawn(py, [path.join(ROOT, "scripts", "ocr-pdf.py"), file, lang || "eng"], {
      cwd: ROOT,
      windowsHide: true,
    });
    let out = "";
    let err = "";
    const timer = setTimeout(() => {
      try { child.kill(); } catch {}
      resolve({ ok: false, message: "扫描件 OCR 超时" });
    }, 120000);
    child.stdout.on("data", (chunk) => { out += chunk; });
    child.stderr.on("data", (chunk) => { err += chunk; });
    child.on("error", (e) => {
      clearTimeout(timer);
      resolve({ ok: false, message: "OCR 启动失败：" + e.message });
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      if (code !== 0) {
        return resolve({ ok: false, message: "扫描件 OCR 失败：" + (err || "Python 退出码 " + code).slice(-400) });
      }
      try {
        const data = JSON.parse(out.trim().split("\n").pop());
        resolve({ ok: true, text: data.text || "", pages: data.pages || 0 });
      } catch {
        resolve({ ok: false, message: "OCR 返回格式不对" });
      }
    });
  });
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, "http://127.0.0.1");
  if (req.method === "GET" && url.pathname === "/api/status") {
    const autoFile = path.join(ROOT, "js", "data", "rules-auto.js");
    let auto = 0;
    if (existsSync(autoFile)) {
      const s = await readFile(autoFile, "utf8");
      auto = (s.match(/"id":/g) || []).length;
    }
    return send(res, 200, JSON.stringify({ ok: true, auto }));
  }

  if (req.method === "POST" && url.pathname === "/api/discover") {
    let body = "";
    for await (const chunk of req) body += chunk;
    let data = {};
    try { data = JSON.parse(body || "{}"); } catch {}
    const country = String(data.country || "").toUpperCase();
    const count = Math.max(1, Math.min(200, Number(data.count) || 20));
    const focus = Array.isArray(data.focus)
      ? data.focus.filter((c) => typeof c === "string" && /^[a-z]+$/.test(c)).slice(0, 8)
      : [];
    const argsExtra = focus.length ? ["--focus=" + focus.join(",")] : [];
    const result = await runDiscovery(country, count, argsExtra);
    return send(res, 200, JSON.stringify(result));
  }

  if (req.method === "POST" && url.pathname === "/api/ocr-pdf") {
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
      size += chunk.length;
      if (size > 30 * 1024 * 1024) return send(res, 413, JSON.stringify({ ok: false, message: "PDF 超过 30MB" }));
      chunks.push(chunk);
    }
    const dir = await mkdtemp(path.join(os.tmpdir(), "frontpage-pdf-"));
    const file = path.join(dir, "upload.pdf");
    const lang = (url.searchParams.get("lang") || "eng").replace(/[^a-z_+]/gi, "").slice(0, 60);
    try {
      await writeFile(file, Buffer.concat(chunks));
      const result = await runPdfOcr(file, lang);
      return send(res, 200, JSON.stringify(result));
    } finally {
      rm(dir, { recursive: true, force: true }).catch(() => {});
    }
  }

  if (req.method !== "GET" && req.method !== "HEAD") return send(res, 405, "method not allowed", "text/plain");
  return serveStatic(req, res, url.pathname);
});

function openBrowser(url) {
  try {
    if (process.platform === "win32") {
      spawn("cmd", ["/c", "start", "", url], { detached: true, stdio: "ignore" }).unref();
    } else {
      const cmd = process.platform === "darwin" ? "open" : "xdg-open";
      spawn(cmd, [url], { detached: true, stdio: "ignore" }).unref();
    }
  } catch {
    /* 打不开浏览器不影响服务本身 */
  }
}

server.on("error", (err) => {
  if (err && err.code === "EADDRINUSE") {
    console.error("端口 " + PORT + " 已被占用。关掉占用它的程序，或设置 FP_PORT=8400 后重试。");
    process.exit(1);
  }
  console.error("本地服务启动失败：" + (err && err.message ? err.message : err));
  process.exit(1);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log("FrontPage dev server： http://127.0.0.1:" + PORT);
  console.log("规则库页可直接触发知乎发现（密钥只在服务端）。");
  console.log("扫描 PDF OCR：需要本机 Python + Tesseract（可选）。");
  if (process.env.FP_OPEN === "1") {
    setTimeout(() => openBrowser("http://127.0.0.1:" + PORT), 150);
  }
});
