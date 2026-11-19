@echo off
setlocal EnableExtensions
chcp 65001 >nul 2>nul
cd /d "%~dp0"

set "PY=python"
where python >nul 2>nul
if errorlevel 1 (
  where py >nul 2>nul
  if errorlevel 1 goto :no_python
  set "PY=py -3"
)

echo [FrontPage] Installing Python packages for scanned-PDF OCR...
%PY% -m pip install --user --upgrade pymupdf pillow
if errorlevel 1 (
  echo [FrontPage] pip install failed. Check your Python installation and network.
  pause
  exit /b 1
)

where tesseract >nul 2>nul
if not errorlevel 1 goto :have_tesseract

where winget >nul 2>nul
if errorlevel 1 goto :manual_tesseract

echo [FrontPage] Installing Tesseract OCR via winget...
winget install -e --id UB-Mannheim.TesseractOCR --accept-source-agreements --accept-package-agreements
if errorlevel 1 goto :manual_tesseract

where tesseract >nul 2>nul
if not errorlevel 1 goto :have_tesseract
if exist "%ProgramFiles%\Tesseract-OCR\tesseract.exe" (
  echo [FrontPage] Tesseract was installed but is not on PATH for this window.
  echo [FrontPage] For this session, run:
  echo             set FP_TESSERACT=%ProgramFiles%\Tesseract-OCR\tesseract.exe
  goto :done
)
goto :manual_tesseract

:have_tesseract
echo [FrontPage] Tesseract is available.
goto :done

:manual_tesseract
echo [FrontPage] Tesseract was not installed automatically.
echo [FrontPage] Install it manually, then restart the terminal:
echo             https://github.com/UB-Mannheim/tesseract/wiki
echo [FrontPage] If tesseract is not on PATH, set the full path:
echo             set FP_TESSERACT=C:\Program Files\Tesseract-OCR\tesseract.exe

:done
echo.
echo [FrontPage] Done. Run "npm run doctor" in frontpage to verify.
pause
exit /b 0

:no_python
echo [FrontPage] Python was not found.
echo [FrontPage] Install Python 3.10+ from https://www.python.org/downloads/
start "" "https://www.python.org/downloads/"
pause
exit /b 1
