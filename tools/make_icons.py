"""Draws the Express Prep icon to match the home page.

Midnight square, a ribbon of fine gold lines (like the hero background),
an ivory Playfair Display "E" and a maple-red full stop.

Needs Pillow and the Playfair Display font file:
  https://github.com/google/fonts/raw/main/ofl/playfairdisplay/PlayfairDisplay%5Bwght%5D.ttf

Usage: python3 tools/make_icons.py PlayfairDisplay.ttf app/icons app/app/icons
Writes icon-192.png, icon-512.png, apple-touch-icon.png (180) and icon-1024.png
into each folder. Everything important sits inside the central 70%, so the
512 icon also works as a maskable (Android adaptive) icon.
"""
import math
import os
import sys

from PIL import Image, ImageDraw, ImageFilter, ImageFont

MIDNIGHT = (11, 16, 32)
MIDNIGHT_LIFT = (28, 36, 68)
GOLD = (201, 162, 75)
IVORY = (246, 243, 236)
MAPLE = (210, 40, 63)

S = 2048  # drawn large, then scaled down for smooth edges


def background():
    img = Image.new("RGB", (S, S), MIDNIGHT)
    # Soft lift of light from the upper left.
    glow = Image.new("L", (S, S), 0)
    ImageDraw.Draw(glow).ellipse((-S * 0.35, -S * 0.45, S * 0.95, S * 0.75), fill=255)
    glow = glow.filter(ImageFilter.GaussianBlur(S * 0.18))
    img.paste(Image.new("RGB", (S, S), MIDNIGHT_LIFT), mask=glow.point(lambda v: v * 0.55))
    return img.convert("RGBA")


def ribbon():
    """A twisting band of thin lines, the same idea as the hero's Background Paths."""
    layer = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    count = 15
    for i in range(count):
        s = i / (count - 1) - 0.5  # -0.5 .. 0.5 across the band
        pts = []
        for k in range(161):
            u = -0.05 + k / 160 * 1.1
            x = u * S
            center = S * 0.6 - 0.12 * (x - S / 2) + S * 0.035 * math.sin(2 * math.pi * (0.75 * u + 0.1))
            twist = math.cos(math.pi * (u - 0.26) + s * 0.9)
            pts.append((x, center + s * S * 0.42 * twist))
        alpha = int(255 * (0.22 + 0.5 * (1 - abs(s) * 2)))
        d.line(pts, fill=GOLD + (alpha,), width=int(S * 0.006), joint="curve")
    # Fade the lines out toward the top and bottom edges.
    fade = Image.new("L", (1, S))
    for y in range(S):
        t = y / S
        fade.putpixel((0, y), int(255 * max(0.0, min(1.0, (t - 0.18) / 0.22, (1 - t) / 0.2))))
    fade = fade.resize((S, S))
    layer.putalpha(Image.composite(layer.getchannel("A"), Image.new("L", (S, S), 0), fade))
    return layer


def letter(font_path):
    layer = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    font = ImageFont.truetype(font_path, int(S * 0.56))
    font.set_variation_by_name("SemiBold")
    d = ImageDraw.Draw(layer)
    l, t, r, b = d.textbbox((0, 0), "E", font=font)
    w, h = r - l, b - t
    dot = S * 0.046  # radius of the full stop
    gap = S * 0.035
    total = w + gap + dot * 2
    x0 = (S - total) / 2 - l
    y0 = (S - h) / 2 - t - S * 0.01
    # Soft shadow so the letter lifts off the lines.
    shadow = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    ImageDraw.Draw(shadow).text((x0, y0 + S * 0.012), "E", font=font, fill=(0, 0, 0, 150))
    layer = Image.alpha_composite(layer, shadow.filter(ImageFilter.GaussianBlur(S * 0.02)))
    d = ImageDraw.Draw(layer)
    d.text((x0, y0), "E", font=font, fill=IVORY + (255,))
    cx = x0 + l + w + gap + dot
    cy = y0 + t + h - dot
    d.ellipse((cx - dot, cy - dot, cx + dot, cy + dot), fill=MAPLE + (255,))
    return layer


def main():
    font_path, *outs = sys.argv[1:]
    img = Image.alpha_composite(background(), ribbon())
    img = Image.alpha_composite(img, letter(font_path)).convert("RGB")
    for out in outs:
        os.makedirs(out, exist_ok=True)
        for name, size in [("icon-1024.png", 1024), ("icon-512.png", 512), ("icon-192.png", 192), ("apple-touch-icon.png", 180)]:
            img.resize((size, size), Image.LANCZOS).save(os.path.join(out, name), optimize=True)
    print("Icons written to", ", ".join(outs))


if __name__ == "__main__":
    main()
