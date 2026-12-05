from PIL import Image, ImageDraw, ImageFont

size = 512
img = Image.new("RGB", (size, size), "#14110d")
d = ImageDraw.Draw(img)
d.rounded_rectangle([0, 0, size - 1, size - 1], radius=72, fill="#14110d")
d.rounded_rectangle([52, 52, size - 52, size - 52], radius=18, outline="#8d8575", width=4)
f = ImageFont.truetype("C:/Windows/Fonts/georgiab.ttf", 300)
text = "F"
box = d.textbbox((0, 0), text, font=f)
w, h = box[2] - box[0], box[3] - box[1]
d.text(((size - w) / 2 - box[0], (size - h) / 2 - box[1] - 18), text, font=f, fill="#f4efe3")
d.rectangle([160, 390, 352, 408], fill="#b3261e")
img.save("icon.png")
print("icon.png", img.size)
