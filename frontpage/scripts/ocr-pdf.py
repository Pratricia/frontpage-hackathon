import sys
import os
import json
import subprocess
import shutil
import tempfile
from pathlib import Path
import pymupdf
from PIL import Image

sys.stdout.reconfigure(encoding="utf-8")

path = sys.argv[1]
lang = sys.argv[2] if len(sys.argv) > 2 and sys.argv[2] else "eng"
tessdata = Path(__file__).resolve().parent.parent / "vendor" / "tessdata"
tesseract = os.environ.get("FP_TESSERACT") or shutil.which("tesseract") or "tesseract"

doc = pymupdf.open(path)
max_pages = min(len(doc), 3)
parts = []
tmp = Path(tempfile.mkdtemp(prefix="frontpage-ocr-"))
try:
    for i in range(max_pages):
        page = doc[i]
        pix = page.get_pixmap(dpi=200, colorspace=pymupdf.csRGB)
        img = Image.frombytes("RGB", [pix.width, pix.height], pix.samples)
        img_path = tmp / (str(i) + ".png")
        img.save(img_path)
        cmd = [tesseract, str(img_path), "stdout", "-l", lang, "--tessdata-dir", str(tessdata)]
        proc = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
        text = proc.stdout.decode("utf-8", "replace")
        if proc.returncode != 0:
            cmd = [tesseract, str(img_path), "stdout", "-l", "eng", "--tessdata-dir", str(tessdata)]
            proc = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
            text = proc.stdout.decode("utf-8", "replace")
        text = " ".join(text.split())
        if text:
            parts.append(text)
finally:
    shutil.rmtree(tmp, ignore_errors=True)

print(json.dumps({"text": "\n\n".join(parts), "pages": len(doc), "ocr": True, "lang": lang}, ensure_ascii=False))
