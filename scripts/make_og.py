#!/usr/bin/env python3
"""Makes the picture shown when a page of the site is shared (Open Graph).

    python3 scripts/make_og.py

It sets the official wordmark (public/brand/hydro-engine-on-dark.png, made by
tools/gen_brand.py in the engine repository) on a dark background with a soft
glow of the brand colors. The H is never redrawn. Needs Pillow.
"""
import pathlib

from PIL import Image, ImageDraw, ImageFilter

ROOT = pathlib.Path(__file__).resolve().parent.parent / "apps" / "website"
WORDMARK = ROOT / "public" / "brand" / "hydro-engine-on-dark.png"
OUT = ROOT / "public" / "og.png"

WIDTH, HEIGHT = 1200, 630
BACKGROUND = (0x12, 0x12, 0x14)
GLOW = [((0x00, 0xE5, 0xFF), (330, 260), 260), ((0x00, 0x7A, 0xFF), (860, 400), 300)]


def main() -> None:
    picture = Image.new("RGB", (WIDTH, HEIGHT), BACKGROUND)
    glow = Image.new("RGB", (WIDTH, HEIGHT), BACKGROUND)
    draw = ImageDraw.Draw(glow)
    for color, (x, y), radius in GLOW:
        draw.ellipse((x - radius, y - radius, x + radius, y + radius), fill=color)
    glow = glow.filter(ImageFilter.GaussianBlur(160))
    picture = Image.blend(picture, glow, 0.22)

    wordmark = Image.open(WORDMARK).convert("RGBA")
    width = 820
    height = round(wordmark.height * width / wordmark.width)
    wordmark = wordmark.resize((width, height), Image.LANCZOS)
    picture.paste(wordmark, ((WIDTH - width) // 2, (HEIGHT - height) // 2), wordmark)
    picture.save(OUT, optimize=True)
    print(f"{OUT.relative_to(ROOT.parent.parent)}: {WIDTH} x {HEIGHT}")


if __name__ == "__main__":
    main()
