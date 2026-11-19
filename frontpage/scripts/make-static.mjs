#!/usr/bin/env node
/**
 * Build a static-only deployment folder: frontpage/dist
 *
 * Only the files needed by the browser are copied. Secrets, dev scripts,
 * docs and test files never enter the deploy bundle.
 *
 *   node scripts/make-static.mjs
 */
import { existsSync } from "node:fs";
import { cp, mkdir, readFile, readdir, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");
const ITEMS = ["index.html", "css", "js", "vendor", "favicon.svg", "robots.txt"];

async function directorySize(dir) {
  let bytes = 0;
  let files = 0;
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const sub = await directorySize(full);
      bytes += sub.bytes;
      files += sub.files;
    } else if (entry.isFile()) {
      bytes += (await stat(full)).size;
      files += 1;
    }
  }
  return { bytes, files };
}

async function main() {
  for (const item of ITEMS) {
    try {
      await stat(path.join(ROOT, item));
    } catch {
      console.error("[static] Missing required file or folder: " + item);
      process.exit(1);
    }
  }

  await rm(DIST, { recursive: true, force: true });
  await mkdir(DIST, { recursive: true });

  for (const item of ITEMS) {
    await cp(path.join(ROOT, item), path.join(DIST, item), { recursive: true });
  }

  /* 静态构建标记：规则库的实时发现依赖本地服务，公网版应置灰而不是点了报错。 */
  const indexPath = path.join(DIST, "index.html");
  const indexHtml = await readFile(indexPath, "utf8");
  if (!indexHtml.includes("FP_STATIC_BUILD")) {
    await writeFile(
      indexPath,
      indexHtml.replace("</head>", '  <script>window.FP_STATIC_BUILD = true;</script>\n</head>'),
      "utf8"
    );
  }

  /* 防御性检查：发布包里绝不能出现密钥或开发文件。 */
  for (const forbidden of [".env", "scripts", "docs", "package.json"]) {
    if (existsSync(path.join(DIST, forbidden))) {
      console.error("[static] Refusing to ship forbidden file/folder: " + forbidden);
      process.exit(1);
    }
  }

  /* Netlify / Cloudflare Pages understand _headers. GitHub Pages ignores it. */
  await writeFile(
    path.join(DIST, "_headers"),
    [
      "/vendor/*",
      "  Cache-Control: public, max-age=31536000, immutable",
      "/*.html",
      "  Cache-Control: no-cache",
      "",
    ].join("\n"),
    "utf8"
  );

  const { bytes, files } = await directorySize(DIST);
  const mb = (bytes / 1024 / 1024).toFixed(1);

  console.log("");
  console.log("[static] Bundle ready: " + DIST);
  console.log("[static] " + files + " files, " + mb + " MB");
  console.log("[static] Upload this folder to Netlify Drop / Cloudflare Pages / GitHub Pages.");
  console.log("[static] Public build: demos, DOCX/TXT, text-layer PDF, image OCR and browser OCR fallback.");
  console.log("[static] Local-only extras: faster server OCR (/api/ocr-pdf) and rule discovery (/api/discover).");
  console.log("");
}

main().catch((err) => {
  console.error("[static] Failed: " + (err && err.message ? err.message : err));
  process.exit(1);
});
