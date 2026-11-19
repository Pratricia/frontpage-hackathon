#!/usr/bin/env node
/**
 * Environment doctor for FrontPage.
 * Prints what works on this machine and what optional capability is missing.
 *
 *   node scripts/doctor.mjs
 */
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import net from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PORT = Number(process.env.FP_PORT) || 8399;

function run(command, args) {
  const r = spawnSync(command, args || [], {
    encoding: "utf8",
    windowsHide: true,
    timeout: 20000,
  });
  return {
    ok: r.status === 0,
    status: r.status,
    out: String((r.stdout || "") + (r.stderr || "")).trim(),
  };
}

function line(level, name, detail) {
  const mark = level === "ok" ? "[ok]  " : level === "warn" ? "[warn]" : "[--]  ";
  console.log(mark + " " + name.padEnd(26, " ") + (detail || ""));
}

function findPython() {
  if (process.env.FP_PYTHON) {
    return { command: process.env.FP_PYTHON, args: [] };
  }
  const candidates =
    process.platform === "win32"
      ? [
          { command: "python", args: [] },
          { command: "py", args: ["-3"] },
        ]
      : [
          { command: "python3", args: [] },
          { command: "python", args: [] },
        ];
  for (const c of candidates) {
    const r = run(c.command, [...c.args, "--version"]);
    if (r.ok) return c;
  }
  return null;
}

function portFree(port) {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.once("error", () => resolve(false));
    server.once("listening", () => server.close(() => resolve(true)));
    server.listen(port, "127.0.0.1");
  });
}

async function main() {
  console.log("");
  console.log("FrontPage doctor");
  console.log("Project: " + ROOT);
  console.log("");

  const nodeVersion = process.versions.node;
  const nodeMajor = Number(nodeVersion.split(".")[0]);
  line(
    nodeMajor >= 20 ? "ok" : "warn",
    "Node.js",
    "v" + nodeVersion + (nodeMajor >= 20 ? "" : " (20+ recommended)")
  );

  const free = await portFree(PORT);
  line(free ? "ok" : "warn", "Port " + PORT, free ? "free" : "already in use (server may be running)");

  const hasIndex = existsSync(path.join(ROOT, "index.html"));
  const hasRules = existsSync(path.join(ROOT, "js", "data", "rules.js"));
  line(hasIndex && hasRules ? "ok" : "warn", "App files", hasIndex && hasRules ? "index.html + rules.js found" : "missing files");

  const py = findPython();
  if (py) {
    const cmd = [py.command, ...py.args].join(" ");
    line("ok", "Python", cmd + " · " + run(py.command, [...py.args, "--version"]).out);
    const mods = run(py.command, [
      ...py.args,
      "-c",
      "import pymupdf, PIL; print('pymupdf ' + pymupdf.__version__ + ', Pillow ' + PIL.__version__)",
    ]);
    line(
      mods.ok ? "ok" : "warn",
      "OCR Python modules",
      mods.ok ? mods.out : "missing pymupdf / Pillow (pip install --user pymupdf pillow)"
    );
  } else {
    line("--", "Python", "not found (optional: scanned-PDF OCR)");
    line("--", "OCR Python modules", "skipped");
  }

  const tess = process.env.FP_TESSERACT || "tesseract";
  const tessCheck = run(tess, ["--version"]);
  if (tessCheck.ok) {
    line("ok", "Tesseract", tessCheck.out.split(/\r?\n/)[0]);
  } else {
    line("--", "Tesseract", "not found (optional: scanned-PDF OCR)");
  }

  const tessdata = path.join(ROOT, "vendor", "tessdata");
  let langs = [];
  try {
    langs = readdirSync(tessdata).filter((f) => f.endsWith(".traineddata"));
  } catch {
    /* ignore */
  }
  line(
    langs.length >= 13 ? "ok" : "warn",
    "OCR language packs",
    langs.length + " found" + (langs.length ? " · " + langs.map((f) => f.replace(".traineddata", "")).join(", ") : "")
  );

  const envLocal = existsSync(path.join(ROOT, ".env"));
  const envRoot = existsSync(path.resolve(ROOT, "..", ".env"));
  line(
    envLocal || envRoot ? "ok" : "--",
    "Zhihu secret (.env)",
    envLocal ? "frontpage/.env present" : envRoot ? "zhihu-s3/.env present" : "not found (optional: rule discovery)"
  );

  console.log("");
  console.log("Next:");
  console.log("  node scripts/dev-server.mjs   # or double-click start.cmd at the repo root");
  console.log("  node scripts/self-check.mjs   # data self-check");
  console.log("");
}

main().catch((err) => {
  console.error("[doctor] " + (err && err.message ? err.message : err));
  process.exit(1);
});
