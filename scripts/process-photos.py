#!/usr/bin/env python3
"""Builds every raster asset of the site.

Usage: python3 scripts/process-photos.py
- source-photos/<id>.(jpg|png) -> dist/assets/img/<id>-<w>.webp (3 widths)
- illustrated textures for the before/after slider and the layer explorer
  (tex-*.webp; they are illustrations, never shown as client photos)
- apple-touch-icon, logo PNG and the 1200x630 social image
Writes dist/assets/img/manifest.json with width/height of every variant.
"""
import json
import math
import random
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "source-photos"
OUT = ROOT / "dist" / "assets" / "img"
WIDTHS = [480, 960, 1600]
OUT.mkdir(parents=True, exist_ok=True)
manifest = {}


def save_variants(pid, im, quality=80):
    w0, h0 = im.size
    variants = []
    for w in WIDTHS:
        tw = min(w, w0)
        if variants and tw <= variants[-1]["w"] + 120:
            break
        th = round(h0 * tw / w0)
        name = f"{pid}-{tw}.webp"
        im.resize((tw, th), Image.LANCZOS).save(OUT / name, "WEBP", quality=quality, method=6)
        variants.append({"file": name, "w": tw, "h": th})
    avg = im.resize((1, 1), Image.LANCZOS).getpixel((0, 0))
    manifest[pid] = {"w": w0, "h": h0, "color": "#%02x%02x%02x" % avg[:3], "variants": variants}


# ---------------------------------------------------------------- photos
for path in sorted(SRC.iterdir()):
    if path.suffix.lower() in (".jpg", ".jpeg", ".png"):
        save_variants(path.stem, ImageOps.exif_transpose(Image.open(path)).convert("RGB"))

# Stock backgrounds for the home service cards (Canva; see stock-photos/CREDITS.md).
for path in sorted((ROOT / "stock-photos").glob("*.jpg")):
    save_variants(path.stem, Image.open(path).convert("RGB"), quality=78)

# ---------------------------------------------------------------- textures
W, H = 1600, 1000
rng = np.random.default_rng(7)
random.seed(7)


def value_noise(w, h, cell):
    small = rng.random((max(2, h // cell), max(2, w // cell))).astype(np.float32)
    im = Image.fromarray((small * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC)
    return np.asarray(im, dtype=np.float32) / 255.0


def mottled(w, h, base, amp=28, grain=10):
    n = value_noise(w, h, 220) * 0.5 + value_noise(w, h, 70) * 0.3 + value_noise(w, h, 18) * 0.2
    n = (n - n.mean()) * 2
    g = rng.normal(0, 1, (h, w)).astype(np.float32)
    arr = np.empty((h, w, 3), np.float32)
    for i, c in enumerate(base):
        arr[..., i] = c + n * amp + g * grain
    return arr


def to_img(arr):
    return Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))


JOINT_Y = 0.58  # a saw-cut control joint shared by every texture so the slider lines up


def draw_joint(im, dark=(58, 58, 60), light=(205, 205, 205)):
    d = ImageDraw.Draw(im)
    y = int(H * JOINT_Y)
    d.line([(0, y + 2), (W, y - 6)], fill=light, width=1)
    d.line([(0, y), (W, y - 8)], fill=dark, width=3)


def bare_concrete():
    arr = mottled(W, H, (152, 150, 145))
    im = to_img(arr).convert("RGBA")
    over = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(over)
    # aggregate specks
    for _ in range(9000):
        x, y = random.uniform(0, W), random.uniform(0, H)
        r = random.uniform(0.6, 2.2)
        c = random.choice([(95, 93, 90, 120), (205, 203, 198, 110), (120, 116, 110, 100)])
        d.ellipse((x - r, y - r, x + r, y + r), fill=c)
    # oil and rust stains
    stains = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ds = ImageDraw.Draw(stains)
    for cx, cy, rx, ry, col in [
        (560, 380, 230, 140, (45, 40, 36, 120)),
        (640, 420, 120, 70, (30, 27, 25, 120)),
        (1180, 760, 170, 90, (52, 47, 42, 90)),
        (1330, 250, 60, 40, (120, 72, 40, 90)),
        (260, 820, 140, 110, (70, 82, 60, 60)),
    ]:
        ds.ellipse((cx - rx, cy - ry, cx + rx, cy + ry), fill=col)
    stains = stains.filter(ImageFilter.GaussianBlur(38))
    # cracks (random walks)
    cracks = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    dc = ImageDraw.Draw(cracks)
    for sx, sy, ang, steps in [(80, 120, 0.35, 120), (1520, 140, 2.5, 90), (900, 980, -1.4, 70)]:
        x, y, a = sx, sy, ang
        pts = [(x, y)]
        for _ in range(steps):
            a += random.uniform(-0.45, 0.45)
            x += math.cos(a) * 9
            y += math.sin(a) * 9
            pts.append((x, y))
            if random.random() < 0.04:
                bx, by, ba = x, y, a + random.choice([-1, 1]) * 0.9
                bpts = [(bx, by)]
                for _ in range(random.randint(6, 16)):
                    ba += random.uniform(-0.5, 0.5)
                    bx += math.cos(ba) * 7
                    by += math.sin(ba) * 7
                    bpts.append((bx, by))
                dc.line(bpts, fill=(40, 38, 36, 200), width=1)
        dc.line(pts, fill=(38, 36, 34, 230), width=2)
    cracks = cracks.filter(ImageFilter.GaussianBlur(0.7))
    # pitting
    for _ in range(260):
        x, y = random.uniform(0, W), random.uniform(0, H)
        r = random.uniform(1.5, 4.5)
        d.ellipse((x - r, y - r, x + r, y + r), fill=(70, 68, 64, 170))
    im = Image.alpha_composite(im, over)
    im = Image.alpha_composite(im, stains)
    im = Image.alpha_composite(im, cracks).convert("RGB")
    draw_joint(im)
    return im


def ground_concrete():
    arr = mottled(W, H, (178, 177, 173), amp=12, grain=7)
    im = to_img(arr).convert("RGBA")
    arcs = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(arcs)
    for _ in range(520):
        cx, cy = random.uniform(-100, W + 100), random.uniform(-100, H + 100)
        r = random.uniform(60, 180)
        a0 = random.uniform(0, 360)
        col = random.choice([(255, 255, 255, 34), (90, 90, 90, 28)])
        d.arc((cx - r, cy - r, cx + r, cy + r), a0, a0 + random.uniform(40, 140), fill=col, width=1)
    for _ in range(5000):
        x, y = random.uniform(0, W), random.uniform(0, H)
        r = random.uniform(0.6, 1.8)
        d.ellipse((x - r, y - r, x + r, y + r), fill=random.choice([(120, 118, 112, 110), (215, 214, 210, 110)]))
    im = Image.alpha_composite(im, arcs).convert("RGB")
    draw_joint(im, dark=(80, 80, 82))
    return im


def gloss(im, strength=1.0):
    """Clear topcoat: soft sheen from the top plus a blurred specular streak."""
    w, h = im.size
    sheen = Image.new("L", (w, h), 0)
    px = np.linspace(1, 0, h, dtype=np.float32) ** 1.6 * 70 * strength
    sheen = Image.fromarray(np.repeat(px[:, None], w, axis=1).astype(np.uint8))
    streak = Image.new("L", (w, h), 0)
    ImageDraw.Draw(streak).polygon([(w * 0.18, 0), (w * 0.42, 0), (w * 0.30, h), (w * 0.02, h)], fill=int(80 * strength))
    streak = streak.filter(ImageFilter.GaussianBlur(70))
    mask = Image.fromarray(np.clip(np.asarray(sheen, np.int32) + np.asarray(streak, np.int32), 0, 255).astype(np.uint8))
    return Image.composite(Image.new("RGB", (w, h), (255, 255, 255)), im, mask)


def base_coat():
    arr = mottled(W, H, (126, 130, 136), amp=4, grain=2)
    im = gloss(to_img(arr), 0.9)
    draw_joint(im, dark=(70, 72, 76), light=(160, 162, 166))
    return im


def flake_floor():
    S = 2
    big = Image.new("RGB", (W * S, H * S), (128, 131, 136))
    d = ImageDraw.Draw(big)
    palette = [
        ((206, 208, 210), 30), ((236, 236, 233), 18), ((152, 155, 160), 24),
        ((64, 68, 76), 15), ((34, 37, 43), 8), ((184, 176, 162), 5),
    ]
    cols, weights = zip(*palette)
    for _ in range(52000):
        x, y = random.uniform(-20, W * S + 20), random.uniform(-20, H * S + 20)
        size = random.uniform(7, 15) * S
        n = random.randint(4, 7)
        rot = random.uniform(0, math.tau)
        pts = []
        for k in range(n):
            a = rot + k * math.tau / n + random.uniform(-0.35, 0.35)
            r = size * random.uniform(0.35, 0.75)
            pts.append((x + math.cos(a) * r, y + math.sin(a) * r * random.uniform(0.6, 1.0)))
        c = random.choices(cols, weights)[0]
        j = random.randint(-9, 9)
        d.polygon(pts, fill=tuple(max(0, min(255, v + j)) for v in c))
    im = big.resize((W, H), Image.LANCZOS)
    draw_joint(im, dark=(48, 50, 54), light=(190, 192, 194))
    return im


textures = {}
textures["tex-bare"] = bare_concrete()
textures["tex-ground"] = ground_concrete()
textures["tex-base"] = base_coat()
matte = flake_floor()
textures["tex-flake-matte"] = matte
textures["tex-flake"] = gloss(matte, 1.0)
for pid, im in textures.items():
    save_variants(pid, im, quality=74)

# ---------------------------------------------------------------- brand (client logo: brand/logo.png)
def transparent(im):
    """White background -> transparent (flood fill from the border, soft anti-aliased edge)."""
    arr = np.asarray(im.convert("RGB")).astype(np.float32)
    mn, mx = arr.min(axis=2), arr.max(axis=2)
    cand = Image.fromarray((((mn > 236) & (mx - mn < 14)) * 255).astype(np.uint8)).copy()  # writable copy, or floodfill silently does nothing
    ImageDraw.floodfill(cand, (0, 0), 128)
    bg = np.asarray(cand) == 128
    ring = (np.asarray(Image.fromarray((bg * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(5))) > 0) & ~bg
    a = np.ones(mn.shape, np.float32)
    a[bg] = 0
    a[ring] = np.clip((252 - mn) / 150.0, 0, 1)[ring]
    rgb = np.clip((arr - (1 - a[..., None]) * 252) / np.maximum(a, 1e-3)[..., None], 0, 255)
    rgb[a == 0] = 0
    return Image.fromarray(np.dstack([rgb, a * 255]).astype(np.uint8), "RGBA")


def bands(img):
    """Horizontal bands of ink: [icon, 'Concrete', 'Coatings LLC', 'Florida' line]."""
    al = np.asarray(img.getchannel("A")) > 40
    rows, out, start = al.any(axis=1), [], None
    for y, v in enumerate(rows):
        if v and start is None:
            start = y
        if not v and start is not None:
            out.append((start, y - 1)); start = None
    if start is not None:
        out.append((start, len(rows) - 1))
    crops = []
    for y0, y1 in out:
        cols = np.where(al[y0:y1 + 1].any(axis=0))[0]
        crops.append(img.crop((int(cols.min()) - 3, y0 - 3, int(cols.max()) + 4, y1 + 4)))
    return crops


def fit_h(im, h):
    return im.resize((max(1, round(im.width * h / im.height)), h), Image.LANCZOS)


def badge(icon, size, pad=0.13, radius=0.24, bg=(255, 255, 255, 255)):
    S = 4
    c = Image.new("RGBA", (size * S, size * S), (0, 0, 0, 0))
    ImageDraw.Draw(c).rounded_rectangle((0, 0, size * S - 1, size * S - 1), radius=int(size * S * radius), fill=bg)
    inner = int(size * S * (1 - 2 * pad))
    ic = icon.copy()
    ic.thumbnail((inner, inner), Image.LANCZOS)
    c.alpha_composite(ic, ((size * S - ic.width) // 2, (size * S - ic.height) // 2))
    return c.resize((size, size), Image.LANCZOS)


src_logo = Image.open(ROOT / "brand" / "logo.png").convert("RGB")
full = transparent(src_logo)
parts = bands(full)
icon, line1, line2 = parts[0], parts[1], parts[2]

# Horizontal lockup for the header/footer: icon + the two wordmark lines, centred like the original.
gap = round(line1.height * 0.08)
th = line1.height + gap + line2.height
tw = max(line1.width, line2.width)
ic = fit_h(icon, th)
sep = round(th * 0.12)
lock = Image.new("RGBA", (ic.width + sep + tw, th), (0, 0, 0, 0))
lock.alpha_composite(ic, (0, 0))
x0 = ic.width + sep
lock.alpha_composite(line1, (x0 + (tw - line1.width) // 2, 0))
lock.alpha_composite(line2, (x0 + (tw - line2.width) // 2, line1.height + gap))
lockup = fit_h(lock, 132)
lockup.save(OUT / "logo-h.webp", "WEBP", quality=92, method=6)
lockup.save(OUT / "logo-h.png", optimize=True)
manifest["logo-h"] = {"w": lockup.width, "h": lockup.height, "color": "transparent", "variants": [{"file": "logo-h.webp", "w": lockup.width, "h": lockup.height}]}

ic96 = icon.copy(); ic96.thumbnail((160, 160), Image.LANCZOS)
ic96.save(OUT / "logo-icon.webp", "WEBP", quality=92, method=6)
manifest["logo-icon"] = {"w": ic96.width, "h": ic96.height, "color": "transparent", "variants": [{"file": "logo-icon.webp", "w": ic96.width, "h": ic96.height}]}

# Full square logo (schema.org logo) and icons.
src_logo.resize((512, 512), Image.LANCZOS).save(OUT / "logo-512.png", optimize=True)
fl = full.copy(); fl.thumbnail((640, 640), Image.LANCZOS); fl.save(OUT / "logo-full.webp", "WEBP", quality=92, method=6)
badge(icon, 32, pad=0.06).save(ROOT / "dist" / "favicon-32.png", optimize=True)
badge(icon, 192).save(OUT / "icon-192.png", optimize=True)
touch = Image.new("RGB", (180, 180), (255, 255, 255))
touch.paste(badge(icon, 180, radius=0), (0, 0), badge(icon, 180, radius=0))
touch.save(ROOT / "dist" / "apple-touch-icon.png", optimize=True)

# ---------------------------------------------------------------- social image 1200x630
AV = "/System/Library/Fonts/Avenir Next.ttc"
f_bold = ImageFont.truetype(AV, 60, index=0)
f_demi = ImageFont.truetype(AV, 30, index=2)
f_med = ImageFont.truetype(AV, 26, index=5)
photo = ImageOps.exif_transpose(Image.open(SRC / "porch-sunset.jpg")).convert("RGB")
og = Image.new("RGB", (1200, 630), (11, 22, 38))
ph = ImageOps.fit(photo, (520, 630), Image.LANCZOS, centering=(0.5, 0.55))
og.paste(ph, (680, 0))
fa = np.zeros((630, 1200), np.float32)
fa[:, :680] = 255
fa[:, 680:820] = np.linspace(255, 0, 140, dtype=np.float32)[None, :]
og = Image.composite(Image.new("RGB", (1200, 630), (11, 22, 38)), og, Image.fromarray(fa.astype(np.uint8)))
card_logo = fit_h(lock, 78)
cw, ch = card_logo.width + 44, card_logo.height + 32
card = Image.new("RGBA", (cw, ch), (0, 0, 0, 0))
ImageDraw.Draw(card).rounded_rectangle((0, 0, cw - 1, ch - 1), radius=22, fill=(255, 255, 255, 255))
card.alpha_composite(card_logo, (22, 16))
og = og.convert("RGBA")
og.alpha_composite(card, (72, 62))
og = og.convert("RGB")
d = ImageDraw.Draw(og)
d.text((72, 236), "Concrete floors built", font=f_bold, fill=(255, 255, 255))
d.text((72, 306), "for the Florida coast.", font=f_bold, fill=(127, 227, 218))
d.text((72, 410), "Epoxy · Flake · Polished · Sealed concrete", font=f_demi, fill=(220, 228, 240))
d.text((72, 470), "Panama City & Bay County, FL  ·  (912) 230-6978", font=f_med, fill=(170, 184, 204))
og.save(OUT / "og-image.jpg", "JPEG", quality=86, optimize=True)

(OUT / "manifest.json").write_text(json.dumps(manifest, indent=1))
print(f"{len(manifest)} images -> {OUT}")
