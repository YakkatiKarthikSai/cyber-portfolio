from PIL import Image, ImageDraw

size = 512
img = Image.new('RGB', (size, size), (10, 14, 30))
d = ImageDraw.Draw(img)
for y in range(size):
    r = int(10 + (40 - 10) * y / (size - 1))
    g = int(14 + (180 - 14) * y / (size - 1))
    b = int(30 + (200 - 30) * y / (size - 1))
    d.line([(0, y), (size - 1, y)], fill=(r, g, b))

# Glow effect
for i in range(120, 0, -1):
    alpha = int(15 * (i / 120))
    d.ellipse((size//2 - i - 40, size//2 - i - 40, size//2 + i + 40, size//2 + i + 40), outline=(0, 255, 160, alpha))

# Head circle
head_radius = 110
head_center = (size//2, 170)
d.ellipse([head_center[0] - head_radius, head_center[1] - head_radius, head_center[0] + head_radius, head_center[1] + head_radius], fill=(245, 245, 245))

# Body
body_top = (size//2 - 110, 260)
body_bottom = (size//2 + 110, 470)
d.rectangle([body_top, body_bottom], fill=(245, 245, 245))

# Neck
neck_top = (size//2 - 40, 260)
neck_bottom = (size//2 + 40, 320)
d.rectangle([neck_top, neck_bottom], fill=(10, 14, 30))

img = img.resize((176, 176), Image.LANCZOS)
img.save('public/profile.jpg', 'JPEG', quality=90)
print('Generated public/profile.jpg', img.size)
