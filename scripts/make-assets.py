"""Generate brand assets (OG image, app icons) for Black Well Studios."""

from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
APP = ROOT / "app"

BG = (10, 10, 9)
INK = (242, 239, 230)
LIME = (217, 255, 67)
MUTED = (165, 161, 153)
DIM = (112, 109, 101)

ARIAL_BOLD = "C:/Windows/Fonts/arialbd.ttf"
GEORGIA_ITALIC = "C:/Windows/Fonts/georgiai.ttf"


def tracked(draw, xy, text, font, fill, spacing=0):
    x, y = xy
    for char in text:
        draw.text((x, y), char, font=font, fill=fill)
        x += draw.textlength(char, font=font) + spacing
    return x


def radial_glow(size, center, radius, color, strength=1.0):
    w, h = size
    y, x = np.ogrid[:h, :w]
    cx, cy = center
    dist = np.sqrt((x - cx) ** 2 + (y - cy) ** 2)
    falloff = np.clip(1 - dist / radius, 0, 1) ** 2
    layer = np.zeros((h, w, 3), dtype=np.float32)
    for i, channel in enumerate(color):
        layer[:, :, i] = falloff * channel * strength
    return layer


def make_og():
    w, h = 1200, 630
    base = np.full((h, w, 3), BG, dtype=np.float32)
    base += radial_glow((w, h), (1010, 240), 520, (58, 72, 12), 1.0)
    base += radial_glow((w, h), (60, 640), 460, (38, 44, 18), 0.75)
    arr = np.clip(base, 0, 255).astype(np.uint8)
    img = Image.fromarray(arr, "RGB")

    overlay = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)

    for x in range(72, w, 96):
        draw.line((x, 0, x, h), fill=(242, 239, 230, 8), width=1)
    for y in range(0, h, 96):
        draw.line((0, y, w, y), fill=(242, 239, 230, 6), width=1)

    # Ring / aperture
    cx, cy, r = 968, 300, 188
    draw.ellipse((cx - r, cy - r, cx + r, cy + r), outline=(217, 255, 67, 108), width=2)
    draw.ellipse(
        (cx - r + 26, cy - r + 26, cx + r - 26, cy + r - 26),
        outline=(217, 255, 67, 36),
        width=1,
    )
    draw.line((cx - r - 24, cy, cx + r + 24, cy), fill=(217, 255, 67, 55), width=1)
    draw.line((cx, cy - r - 24, cx, cy + r + 24), fill=(217, 255, 67, 55), width=1)

    # Play disc
    pr = 67
    draw.ellipse((cx - pr, cy - pr, cx + pr, cy + pr), fill=(217, 255, 67, 245))
    draw.polygon(
        [(cx - 17, cy - 25), (cx - 17, cy + 25), (cx + 29, cy)],
        fill=(10, 10, 9, 255),
    )

    img = Image.alpha_composite(img.convert("RGBA"), overlay).convert("RGB")
    draw = ImageDraw.Draw(img)

    label_font = ImageFont.truetype(ARIAL_BOLD, 15)
    meta_font = ImageFont.truetype(ARIAL_BOLD, 13)
    display_font = ImageFont.truetype(ARIAL_BOLD, 84)
    serif_font = ImageFont.truetype(GEORGIA_ITALIC, 92)
    body_font = ImageFont.truetype(ARIAL_BOLD, 21)
    small_font = ImageFont.truetype(ARIAL_BOLD, 13)

    tracked(draw, (72, 62), "BLACK WELL STUDIOS", label_font, LIME, 2.6)
    meta = "KAMPALA · UGANDA"
    meta_width = sum(draw.textlength(c, font=meta_font) + 2 for c in meta)
    tracked(draw, (1128 - meta_width, 63), meta, meta_font, DIM, 2)

    draw.line((72, 104, 1128, 104), fill=(242, 239, 230, 34), width=1)

    draw.text((70, 172), "We make work", font=display_font, fill=INK)
    draw.text((70, 268), "people", font=display_font, fill=INK)
    serif_x = 70 + draw.textlength("people ", font=display_font)
    draw.text((serif_x, 262), "remember.", font=serif_font, fill=LIME)

    draw.text(
        (72, 428),
        "Film and visual storytelling for brands, organisations",
        font=body_font,
        fill=MUTED,
    )
    draw.text(
        (72, 458),
        "and people with a story worth telling.",
        font=body_font,
        fill=MUTED,
    )

    draw.line((72, 532, 1128, 532), fill=(242, 239, 230, 30), width=1)
    tracked(
        draw,
        (72, 558),
        "DOCUMENTARY · BRANDED FILM · POST · PHOTOGRAPHY",
        small_font,
        DIM,
        1.8,
    )
    tracked(draw, (968, 558), "STORIES. BRANDS. AFRICA.", small_font, LIME, 1.8)

    # Film grain
    rng = np.random.default_rng(7)
    grain = rng.normal(0, 4.2, (h, w, 1)).repeat(3, axis=2)
    final = np.clip(np.array(img, dtype=np.float32) + grain, 0, 255).astype(np.uint8)
    Image.fromarray(final, "RGB").save(PUBLIC / "og.png", optimize=True)


def make_icon(size, path):
    img = Image.new("RGBA", (size, size), (10, 10, 9, 255))
    draw = ImageDraw.Draw(img)
    scale = size / 512
    cx = cy = size / 2
    r = 178 * scale
    lime = (217, 255, 67, 255)

    draw.ellipse((cx - r, cy - r, cx + r, cy + r), outline=lime, width=max(2, int(19 * scale)))
    draw.ellipse(
        (cx - 63 * scale, cy - 63 * scale, cx + 63 * scale, cy + 63 * scale),
        fill=lime,
    )
    line = max(1, int(8 * scale))
    draw.line((cx - r - 22 * scale, cy, cx + r + 22 * scale, cy), fill=(217, 255, 67, 120), width=line)
    draw.line((cx, cy - r - 22 * scale, cx, cy + r + 22 * scale), fill=(217, 255, 67, 120), width=line)
    img.save(path, optimize=True)


def make_svg():
    svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#0a0a09"/>
  <circle cx="32" cy="32" r="21" fill="none" stroke="#d9ff43" stroke-width="2"/>
  <circle cx="32" cy="32" r="7" fill="#d9ff43"/>
  <path d="M32 6v9M32 49v9M6 32h9M49 32h9" stroke="#d9ff43" stroke-opacity=".55" stroke-width="1.4"/>
</svg>
"""
    (APP / "icon.svg").write_text(svg, encoding="utf-8")


if __name__ == "__main__":
    PUBLIC.mkdir(exist_ok=True)
    make_og()
    make_icon(512, PUBLIC / "icon-512.png")
    make_icon(192, PUBLIC / "icon-192.png")
    make_icon(180, APP / "apple-icon.png")
    make_svg()
    print("Brand assets generated.")
