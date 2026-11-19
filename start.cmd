@echo off
setlocal EnableExtensions
chcp 65001 >nul 2>nul
cd /d "%~dp0"

if "%FP_PORT%"=="" set "FP_PORT=8399"
if "%FP_OPEN%"=="" set "FP_OPEN=1"

where node >nul 2>nul
if errorlevel 1 goto :try_python

for /f "delims=" %%v in ('node -p "process.versions.node"') do set "NODE_VERSION=%%v"
echo [FrontPage] Node.js %NODE_VERSION% detected.
for /f "tokens=1 delims=." %%a in ("%NODE_VERSION%") do set "NODE_MAJOR=%%a"
if %NODE_MAJOR% LSS 20 echo [FrontPage] Warning: Node.js 20+ is recommended.

cd frontpage
node scripts\dev-server.mjs
set "EXITCODE=%ERRORLEVEL%"
cd ..
if "%EXITCODE%"=="0" goto :server_done
if "%EXITCODE%"=="-1" goto :server_done
if "%EXITCODE%"=="3221225786" goto :server_done
echo [FrontPage] Server exited with code %EXITCODE%.
:server_done
echo.
pause
exit /b %EXITCODE%

:try_python
where python >nul 2>nul
if errorlevel 1 goto :no_runtime
echo [FrontPage] Node.js not found. Falling back to a Python static server.
echo [FrontPage] Server-side scanned-PDF OCR and rule discovery are unavailable; browser fallback still works.
cd frontpage
if "%FP_OPEN%"=="1" start "" "http://127.0.0.1:%FP_PORT%/?static=1"
python -m http.server %FP_PORT% --bind 127.0.0.1
set "EXITCODE=%ERRORLEVEL%"
cd ..
echo.
pause
exit /b %EXITCODE%

:no_runtime
echo [FrontPage] Neither Node.js nor Python was found.
echo [FrontPage] Install Node.js 20 LTS, then run start.cmd again:
echo             https://nodejs.org/zh-cn/download
start "" "https://nodejs.org/zh-cn/download"
pause
exit /b 1
