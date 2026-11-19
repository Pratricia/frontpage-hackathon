@echo off
setlocal EnableExtensions
chcp 65001 >nul 2>nul
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo [FrontPage] Node.js is required to build the static bundle.
  echo             https://nodejs.org/zh-cn/download
  start "" "https://nodejs.org/zh-cn/download"
  pause
  exit /b 1
)

node frontpage\scripts\make-static.mjs
if errorlevel 1 (
  echo [FrontPage] Static bundle failed.
  pause
  exit /b 1
)

echo.
echo [FrontPage] Opening the dist folder and Netlify Drop...
start "" "%~dp0frontpage\dist"
start "" "https://app.netlify.com/drop"
echo [FrontPage] Drag the dist folder into Netlify Drop to get a free public URL.
pause
exit /b 0
