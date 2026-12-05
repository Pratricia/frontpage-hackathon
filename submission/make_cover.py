from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

W, H = 1600, 900
img = Image.new("RGB", (W, H), "#0e0c0a")
d = ImageDraw.Draw(img)

# subtle grid
for x in range(0, W, 80):
    d.line([(x, 0), (x, H)], fill="#171310")
for y in range(0, H, 80):
    d.line([(0, y), (W, y)], fill="#171310")

# red accent
d.rectangle([0, 0, 14, H], fill="#b3261e")

# left copy
sans_b = "C:/Windows/Fonts/msyhbd.ttc"
sans = "C:/Windows/Fonts/msyh.ttc"
serif_b = "C:/Windows/Fonts/georgiab.ttf"
f_brand = ImageFont.truetype(serif_b, 30)
f_kicker = ImageFont.truetype(sans_b, 24)
f_title = ImageFont.truetype(sans_b, 86)
f_sub = ImageFont.truetype(sans, 34)
f_small = ImageFont.truetype(sans, 22)

d.text((90, 80), "FRONTPAGE", font=f_brand, fill="#f4efe3")
d.text((90, 132), "知乎黑客松 S3 · AI × 出海", font=f_kicker, fill="#b3261e")
d.text((90, 240), "头版", font=f_title, fill="#f4efe3")
d.text((90, 350), "FrontPage", font=ImageFont.truetype(serif_b, 72), fill="#f4efe3")
d.text((90, 480), "发出去之前，", font=f_sub, fill="#cfc6b5")
d.text((90, 530), "先看它会变成什么新闻。", font=f_sub, fill="#cfc6b5")
d.text((90, 700), "一段文案 → 目标国头版 → 中文对照 → 字符级归因", font=f_small, fill="#8d8575")

# newspaper sheet
paper = (880, 110, 1510, 790)
d.rectangle(paper, fill="#f4efe3")
d.rectangle([paper[0], paper[1], paper[2], paper[1] + 6], fill="#241d17")
d.rectangle([paper[0] + 34, paper[1] + 34, paper[2] - 34, paper[1] + 38], fill="#241d17")
# masthead
f_mast = ImageFont.truetype(serif_b, 48)
d.text((paper[0] + 70, paper[1] + 60), "NUSANTARA POST", font=f_mast, fill="#241d17")
d.text((paper[0] + 72, paper[1] + 120), "EDISI DIGITAL · JAKARTA", font=ImageFont.truetype(serif_b, 16), fill="#6b6355")
d.line([(paper[0] + 34, paper[1] + 150), (paper[2] - 34, paper[1] + 150)], fill="#241d17", width=2)

# headline
f_head = ImageFont.truetype(sans_b, 40)
d.text((paper[0] + 40, paper[1] + 180), "Iklan Anak-Anak", font=f_head, fill="#241d17")
d.text((paper[0] + 40, paper[1] + 230), "Picu Kemarahan,", font=f_head, fill="#241d17")
d.text((paper[0] + 40, paper[1] + 280), "Merek China Tarik Materi", font=f_head, fill="#241d17")
d.text((paper[0] + 40, paper[1] + 335), "儿童广告引发愤怒，中国品牌撤下物料", font=ImageFont.truetype(sans, 22), fill="#6b6355")

# body lines
f_body = ImageFont.truetype(serif_b, 15)
line = "Merek China menarik materi promosi setelah iklan anak-anak memicu kritik."
for i, chunk in enumerate([line[:55], line[55:]]):
    d.text((paper[0] + 40, paper[1] + 390 + i * 26), chunk, font=f_body, fill="#3a322a")

# columns as lines
for col in range(3):
    x0 = paper[0] + 40 + col * 190
    for i in range(9):
        d.line([(x0, paper[1] + 470 + i * 24), (x0 + 150, paper[1] + 470 + i * 24)], fill="#c9bca5", width=4)

# footer
d.text((paper[0] + 40, paper[2] - 50), "DEMO · 报纸、评论、品牌均为虚构", font=ImageFont.truetype(sans, 16), fill="#8a7f70")

img.save(Path(__file__).with_name("cover.png"))
print("cover.png", img.size)
