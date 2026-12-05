from pathlib import Path
import markdown
import subprocess
import sys

base = Path(__file__).resolve().parent
md_path = base / "产品说明计划书.md"
html_path = base / "_plan.html"
pdf_path = base / "头版FrontPage-产品说明计划书.pdf"

text = md_path.read_text(encoding="utf-8")
body = markdown.markdown(
    text,
    extensions=["tables", "fenced_code", "sane_lists", "toc"],
)
html = """<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8">
<style>
@page { size: A4; margin: 18mm 16mm 18mm 16mm; }
body { font-family: "Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif;
  color:#241d17; font-size:10.5pt; line-height:1.7; }
h1 { font-size:22pt; margin:0 0 10pt; border-bottom:2px solid #b3261e; padding-bottom:8px; }
h2 { font-size:15pt; margin:18pt 0 6pt; page-break-after:avoid; }
h3 { font-size:12pt; margin:12pt 0 4pt; page-break-after:avoid; }
blockquote { margin:8pt 0; padding:6pt 10pt; border-left:3px solid #b3261e;
  background:#f8f3e8; color:#4a4035; }
table { border-collapse:collapse; width:100%; margin:8pt 0; font-size:9pt; }
th,td { border:1px solid #c9bca5; padding:4pt 5pt; vertical-align:top; }
th { background:#f1eadb; text-align:left; }
code { font-family:Consolas,"Courier New",monospace; background:#f1eadb; padding:0 3px; }
pre { background:#f1eadb; padding:8pt; white-space:pre-wrap; font-size:8.5pt; }
hr { border:0; border-top:1px solid #d8cebc; margin:14pt 0; }
a { color:#8a2a1f; }
ul,ol { padding-left:18pt; }
</style></head><body>
""" + body + "\n</body></html>"
html_path.write_text(html, encoding="utf-8")

edge = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
cmd = [
    edge,
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--print-to-pdf=" + str(pdf_path),
    html_path.as_uri(),
]
r = subprocess.run(cmd, capture_output=True, text=True, timeout=120)
print("edge exit", r.returncode)
if r.stderr:
    print(r.stderr[-500:])
if not pdf_path.exists() or pdf_path.stat().st_size < 1000:
    print("PDF generation failed")
    sys.exit(1)
print(pdf_path, pdf_path.stat().st_size)
