#!/usr/bin/env bash
# Build a static bundle and open the free hosting drop page.
set -u

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT" || exit 1

if ! command -v node >/dev/null 2>&1; then
  echo "[FrontPage] Node.js is required to build the static bundle."
  echo "            https://nodejs.org/zh-cn/download"
  exit 1
fi

node frontpage/scripts/make-static.mjs || exit 1

echo
echo "[FrontPage] Opening the dist folder and Netlify Drop..."
if command -v open >/dev/null 2>&1; then
  open "$ROOT/frontpage/dist"
  open "https://app.netlify.com/drop"
elif command -v xdg-open >/dev/null 2>&1; then
  xdg-open "$ROOT/frontpage/dist" >/dev/null 2>&1
  xdg-open "https://app.netlify.com/drop" >/dev/null 2>&1
else
  echo "[FrontPage] Open this folder: $ROOT/frontpage/dist"
  echo "[FrontPage] Then upload it at: https://app.netlify.com/drop"
fi

echo "[FrontPage] Drag the dist folder into Netlify Drop to get a free public URL."
