#!/usr/bin/env python3
"""필터마켓 앱 아이콘 생성 (핑크 그라데이션 + 흰색 필터 깔때기)."""
from pathlib import Path

from PIL import Image, ImageDraw

OUT = Path(__file__).resolve().parents[1] / "public" / "icons"
OUT.mkdir(parents=True, exist_ok=True)

S = 1024


def gradient(size):
    img = Image.new("RGB", (size, size))
    px = img.load()
    top = (255, 105, 140)
    bottom = (255, 43, 99)
    for y in range(size):
        t = y / (size - 1)
        # 대각선 느낌: x 에 따라 조금씩 밝게
        for x in range(size):
            tx = x / (size - 1)
            tt = min(1.0, max(0.0, t * 0.85 + tx * 0.15))
            r = round(top[0] + (bottom[0] - top[0]) * tt)
            g = round(top[1] + (bottom[1] - top[1]) * tt)
            b = round(top[2] + (bottom[2] - top[2]) * tt)
            px[x, y] = (r, g, b)
    return img


def rounded_mask(size, radius):
    mask = Image.new("L", (size, size), 0)
    d = ImageDraw.Draw(mask)
    d.rounded_rectangle([0, 0, size - 1, size - 1], radius=radius, fill=255)
    return mask


def draw_funnel(draw, size, scale=1.0, dy=0):
    """깔때기(필터) 모양 + 아래로 떨어지는 방울."""
    cx = size / 2
    w = size * 0.52 * scale
    top_y = size * 0.27 + dy
    neck_y = size * 0.55 + dy
    neck_w = size * 0.11 * scale

    # 깔때기 몸통
    points = [
        (cx - w / 2, top_y),
        (cx + w / 2, top_y),
        (cx + neck_w, neck_y),
        (cx - neck_w, neck_y),
    ]
    draw.polygon(points, fill=(255, 255, 255, 255))
    # 위쪽 테두리(두께)
    draw.rounded_rectangle(
        [cx - w / 2, top_y - size * 0.035, cx + w / 2, top_y + size * 0.035],
        radius=size * 0.035,
        fill=(255, 255, 255, 255),
    )
    # 목 부분
    draw.rounded_rectangle(
        [cx - neck_w, neck_y - size * 0.02, cx + neck_w, neck_y + size * 0.075],
        radius=size * 0.02,
        fill=(255, 255, 255, 255),
    )
    # 떨어지는 물방울
    r = size * 0.035 * scale
    draw.ellipse([cx - r, neck_y + size * 0.11 - r, cx + r, neck_y + size * 0.11 + r], fill=(255, 255, 255, 255))
    r2 = size * 0.022 * scale
    draw.ellipse([cx - r2, neck_y + size * 0.185 - r2, cx + r2, neck_y + size * 0.185 + r2], fill=(255, 255, 255, 230))


def build(size, path, maskable=False):
    base = gradient(size)
    if maskable:
        # maskable: 여백을 넉넉히 두고 배경 전체를 채운다.
        canvas = base.convert("RGBA")
        overlay = Image.new("RGBA", (size, size), (0, 0, 0, 0))
        d = ImageDraw.Draw(overlay)
        draw_funnel(d, size, scale=0.78)
        canvas = Image.alpha_composite(canvas, overlay)
        canvas.convert("RGB").save(path, "PNG")
        return

    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    canvas.paste(base.convert("RGBA"), (0, 0), rounded_mask(size, int(size * 0.22)))
    overlay = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)
    draw_funnel(d, size, scale=0.92)
    canvas = Image.alpha_composite(canvas, overlay)
    canvas.save(path, "PNG")


build(1024, OUT / "icon-512.png")
Image.open(OUT / "icon-512.png").resize((512, 512), Image.LANCZOS).save(OUT / "icon-512.png", "PNG")
Image.open(OUT / "icon-512.png").resize((192, 192), Image.LANCZOS).save(OUT / "icon-192.png", "PNG")
Image.open(OUT / "icon-512.png").resize((180, 180), Image.LANCZOS).save(OUT / "apple-touch-icon.png", "PNG")
build(1024, OUT / "icon-maskable-512.png", maskable=True)
Image.open(OUT / "icon-maskable-512.png").resize((512, 512), Image.LANCZOS).save(
    OUT / "icon-maskable-512.png", "PNG"
)

# 파비콘용 32px
Image.open(OUT / "icon-192.png").resize((32, 32), Image.LANCZOS).save(OUT / "favicon-32.png", "PNG")
print("done", sorted(p.name for p in OUT.iterdir()))
