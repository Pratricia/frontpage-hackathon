#!/usr/bin/env bash
# FrontPage one-click launcher for macOS / Linux.
set -u

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PORT="${FP_PORT:-8399}"
OPEN="${FP_OPEN:-1}"

cd "$ROOT/frontpage" || exit 1

if command -v node >/dev/null 2>&1; then
  NODE_VERSION="$(node -p 'process.versions.node' 2>/dev/null || echo unknown)"
  echo "[FrontPage] Node.js $NODE_VERSION detected."
  FP_OPEN="$OPEN" node scripts/dev-server.mjs
  exit $?
fi

PY=""
if command -v python3 >/dev/null 2>&1; then
  PY="python3"
elif command -v python >/dev/null 2>&1; then
  PY="python"
fi

if [ -n "$PY" ]; then
  echo "[FrontPage] Node.js not found. Falling back to a Python static server."
  echo "[FrontPage] Server-side OCR and rule discovery are unavailable; browser fallback still works."
  if [ "$OPEN" = "1" ]; then
    (
      sleep 1
      if command -v open >/dev/null 2>&1; then
        open "http://127.0.0.1:$PORT/?static=1"
      elif command -v xdg-open >/dev/null 2>&1; then
        xdg-open "http://127.0.0.1:$PORT/?static=1" >/dev/null 2>&1
      fi
    ) &
  fi
  "$PY" -m http.server "$PORT" --bind 127.0.0.1
  exit $?
fi

echo "[FrontPage] Neither Node.js nor Python was found."
echo "[FrontPage] Install Node.js 20 LTS: https://nodejs.org/zh-cn/download"
exit 1
