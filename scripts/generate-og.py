"""Genera la imagen Open Graph (1200x630) en public/og.jpg.

Uso:
    python scripts/generate-og.py

Es una tarjeta tipográfica de marca. Cuando el dueño entregue una foto
horizontal definitiva, reemplazar public/og.jpg por esa foto (1200x630)
y este script deja de ser necesario.
"""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
VOLCANIC = (23, 24, 22)
ALTIPLANO = (52, 68, 58)
SALINE = (248, 248, 243)
MINERAL = (220, 212, 197)
TERRACOTTA = (185, 106, 73)
STONE = (105, 107, 101)

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "og.jpg"

FONTS = Path("C:/Windows/Fonts")


def font(name: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(str(FONTS / name), size)


def vertical_gradient(top: tuple[int, int, int], bottom: tuple[int, int, int]) -> Image.Image:
    base = Image.new("RGB", (1, H))
    for y in range(H):
        t = y / (H - 1)
        base.putpixel(
            (0, y),
            tuple(round(top[i] + (bottom[i] - top[i]) * t) for i in range(3)),
        )
    return base.resize((W, H))


def tracked(draw: ImageDraw.ImageDraw, xy, text, fnt, fill, spacing=4):
    """Dibuja texto con letter-spacing manual (PIL no lo soporta)."""
    x, y = xy
    for char in text:
        draw.text((x, y), char, font=fnt, fill=fill)
        x += draw.textlength(char, font=fnt) + spacing
    return x


def main() -> None:
    img = vertical_gradient(VOLCANIC, ALTIPLANO)
    draw = ImageDraw.Draw(img)

    # Salar: banda clara al pie, con horizonte irregular.
    draw.polygon([(0, 530), (W, 505), (W, H), (0, H)], fill=MINERAL)
    draw.polygon([(0, 560), (W, 540), (W, H), (0, H)], fill=SALINE)

    # Volcanes al fondo.
    draw.polygon(
        [(760, 505), (880, 360), (960, 470), (1040, 395), (1200, 505)],
        fill=(38, 50, 43),
    )

    # Etiqueta superior.
    tracked(draw, (80, 78), "AREQUIPA · PERU", font("arialbd.ttf", 24), TERRACOTTA, 5)

    # Titular.
    draw.text((80, 118), "SALINAS 4x4", font=font("georgiab.ttf", 96), fill=SALINE)
    draw.text((80, 225), "EXPERIENCE", font=font("georgiab.ttf", 96), fill=TERRACOTTA)

    # Regla y bajada.
    draw.rectangle([(80, 355), (300, 359)], fill=TERRACOTTA)
    draw.text(
        (80, 382),
        "Laguna de Salinas · a 4x4 journey from Arequipa",
        font=font("arial.ttf", 30),
        fill=SALINE,
    )
    draw.text(
        (80, 424),
        "Sunrise · llamas & alpacas · Andean flamingos",
        font=font("arial.ttf", 26),
        fill=(200, 198, 190),
    )

    # Precio.
    badge = (80, 490, 400, 566)
    draw.rounded_rectangle(badge, radius=38, fill=TERRACOTTA)
    draw.text((112, 504), "S/ 90", font=font("arialbd.ttf", 38), fill=SALINE)
    draw.text((282, 516), "per person", font=font("arial.ttf", 22), fill=SALINE)

    # Firma (arriba a la derecha, para no competir con la banda clara).
    signature = "by Lonko Hostal"
    sig_font = font("arial.ttf", 22)
    sig_width = draw.textlength(signature, font=sig_font)
    draw.text((W - 80 - sig_width, 80), signature, font=sig_font, fill=MINERAL)

    OUT.parent.mkdir(parents=True, exist_ok=True)
    img.save(OUT, "JPEG", quality=90, optimize=True, progressive=True)
    print(f"OK {OUT} ({OUT.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
