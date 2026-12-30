"""Draws the site's pixel art into assets/px/. Run: python3 art/build.py"""

import math
import pathlib
import random

from pixel import Canvas

OUT = pathlib.Path(__file__).resolve().parent.parent / "assets/px"
W = 480  # one tile; the landscape repeats sideways
THEMES = {
    "day": dict(far=("#B4CEE2", "#A2C0D9"), mid=("#7FA3C4", "#5F86AC"), snow=("#FFFFFF", "#CFE0EE"),
                hill="#5E9288", back=("#3D7470", "#4E8A80"), front=("#23514F", "#33695F")),
    "night": dict(far=("#31476E", "#2A3E62"), mid=("#273A5E", "#1F3051"), snow=("#A9BFDD", "#6F88AE"),
                  hill="#1B3644", back=("#17303C", "#1D3A46"), front=("#0E2029", "#142A34")),
}


def save(name, c, unit=4):
    body = c.svg()
    (OUT / f"{name}.svg").write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{c.w * unit}" height="{c.h * unit}" '
        f'viewBox="0 0 {c.w} {c.h}" shape-rendering="crispEdges">{body}</svg>\n', encoding="utf-8")


def range_(c, rng, peaks, lit, shade, snow=None):
    peaks = [(x + d, y, s) for x, y, s in peaks for d in (-W, 0, W)]
    jitter = 0
    for x in range(W):
        if x % 3 == 0:
            jitter = rng.choice([-1, 0, 0, 1])
        y0, px, py = min((py + abs(x - px) * s, px, py) for px, py, s in peaks)
        for y in range(round(y0) + jitter, c.h):
            bright = x > px + 3 * math.sin((y - py) * 0.35) - (y - py) * 0.18
            white = snow and y - py < 13 + 4 * math.sin(x * 1.1) + 3 * math.sin(x * 0.45)
            c.set(x, y, (snow if white else (lit, shade))[0 if bright else 1])


def pine(c, x, base, h, dark, light):
    for j in range(h):
        half = (j % 5) // 2 + j * 0.24
        for i in range(-int(half), int(half) + 1):
            c.set((x + i) % W, base - h + j, light if i > half * 0.35 else dark)
    c.rect(x, base, 1, 3, "#4A362A")


def landscape(theme, p):
    rng = random.Random(11)
    m = Canvas(W, 100)
    range_(m, rng, [(24, 26, .7), (92, 14, .7), (170, 28, .6), (248, 18, .7), (330, 24, .6), (410, 12, .7)], *p["far"])
    range_(m, rng, [(48, 22, 1), (118, 40, .9), (196, 10, .95), (262, 44, .9), (318, 30, 1), (376, 8, .9), (450, 38, 1)],
           *p["mid"], p["snow"])
    save(f"mountains-{theme}", m)
    t = Canvas(W, 60)
    for x in range(W):
        t.rect(x, 22 + 4 * math.sin(x * math.tau * 4 / W) + 2 * math.sin(x * math.tau * 11 / W), 1, 40, p["hill"])
    for x in range(0, W, 7):
        pine(t, x + rng.randint(-1, 2), 38 + rng.randint(-2, 2), rng.randint(13, 22), *p["back"])
    for x in range(0, W, 11):
        if rng.random() < .8:
            pine(t, x + rng.randint(-2, 2), 57, rng.randint(22, 36), *p["front"])
    save(f"trees-{theme}", t)


INK, PAPER, RED, BLUE, GREEN, GOLD = "#1B2A41", "#F7F5EE", "#E8502B", "#2F6FC4", "#3C9A5F", "#F2BF3A"


def frame(bg, dots):
    c = Canvas(160, 90)
    c.rect(0, 0, 160, 90, bg)
    for y in range(5, 90, 10):
        for x in range(5, 160, 10):
            c.set(x, y, dots)
    return c


def box(c, x, y, w, h, fill, line=INK):
    c.rect(x + 1, y, w - 2, h, line)
    c.rect(x, y + 1, w, h - 2, line)
    c.rect(x + 1, y + 1, w - 2, h - 2, fill)


def cortex():
    c = frame("#1F3051", "#2B4069")
    layers = [(28, [25, 45, 65]), (64, [15, 35, 55, 75]), (100, [15, 35, 55, 75]), (134, [35, 55])]
    for (xa, a), (xb, b) in zip(layers, layers[1:]):
        for i, ya in enumerate(a):
            for j, yb in enumerate(b):
                c.line(xa, ya, xb, yb, "#7FB5E0" if (i + j) % 3 == 0 else "#3D5681")
    for k, (x, ys) in enumerate(layers):
        for i, y in enumerate(ys):
            c.disc(x, y, 6, "#0F1A2E")
            c.disc(x, y, 5, [GOLD, "#6FE0A0", "#7FB5E0", RED][k] if (i + k) % 2 == 0 else PAPER)
    save("cortex", c)


def unihelp():
    c = frame("#CFE6F2", "#B5D5E8")
    c.rect(0, 74, 160, 16, "#5E9288")
    c.rect(0, 74, 160, 1, "#3D7470")
    box(c, 14, 36, 66, 39, "#F1DFC0")
    for i in range(20):
        c.rect(12 + i * 1.75, 36 - i * .7, 70 - i * 3.5, 1, RED if i % 4 else "#B63A1C")
    for x in (20, 32, 56, 68):
        for y in (43, 57):
            box(c, x, y, 7, 9, "#7FB5E0")
    box(c, 43, 56, 9, 19, "#6B4A32")
    box(c, 88, 12, 64, 22, PAPER)
    c.rect(98, 33, 5, 4, PAPER); c.rect(97, 34, 1, 4, INK); c.rect(98, 37, 3, 1, INK); c.rect(101, 35, 2, 1, INK)
    c.text(94, 19, "bus at 5?", INK)
    box(c, 100, 44, 52, 20, RED)
    c.text(106, 50, "5:15 pm", PAPER)
    save("unihelp", c)


def reporelic():
    c = frame("#EFE7D6", "#DDD2BC")
    box(c, 10, 12, 74, 66, "#17233A")
    c.rect(11, 13, 72, 7, "#2C3D59")
    for i, hue in enumerate((RED, GOLD, GREEN)):
        c.rect(14 + i * 5, 15, 3, 3, hue)
    rows = [(4, 20, "#7FB5E0"), (8, 34, PAPER), (8, 26, "#6FE0A0"), (12, 30, PAPER), (8, 16, GOLD), (4, 24, "#7FB5E0"), (8, 40, RED), (8, 22, PAPER)]
    for i, (ind, w, hue) in enumerate(rows):
        c.rect(12 + ind, 25 + i * 6, w, 2, hue)
    pts = [(116, 45), (98, 22), (136, 20), (146, 46), (132, 70), (100, 68)]
    for x, y in pts[1:]:
        c.line(116, 45, x, y, INK)
    c.line(136, 20, 146, 46, INK)
    for i, (x, y) in enumerate(pts):
        c.disc(x, y, 9 if not i else 6, INK)
        c.disc(x, y, 8 if not i else 5, [RED, "#7FB5E0", GOLD, PAPER, "#6FBF8B", PAPER][i])
    save("reporelic", c)


def vault():
    c = frame("#23514F", "#2F625F")
    wire, hot = "#9CC9B8", GOLD
    def h(x0, x1, y, hue): c.rect(x0, y, x1 - x0, 2, hue)
    def v(x, y0, y1, hue): c.rect(x, y0, 2, y1 - y0, hue)
    h(18, 54, 24, hot); h(18, 54, 36, wire); h(78, 108, 30, hot)
    v(34, 24, 62, hot); h(34, 54, 60, hot); v(26, 36, 72, wire); h(26, 54, 70, wire); h(82, 134, 65, wire)
    v(106, 30, 42, hot); h(106, 134, 42, hot)
    for y0 in (18, 54):
        for j in range(24):
            half = math.sqrt(max(0, 1 - ((j - 11.5) / 12) ** 2))
            c.rect(54, y0 + j, 14 + 14 * half, 1, INK)
            if 0 < j < 23:
                c.rect(55, y0 + j, 12 + 14 * half, 1, PAPER if y0 == 18 else "#7FB5E0")
    for x, y, hue in ((12, 20, hot), (12, 32, wire), (134, 38, hot), (134, 61, wire)):
        box(c, x, y, 10, 10, hue)
    c.rect(124, 14, 14, 2, INK); c.rect(124, 14, 2, 8, INK); c.rect(136, 14, 2, 8, INK)
    box(c, 121, 20, 20, 14, RED); c.rect(130, 25, 2, 5, INK)
    save("vault", c)


def sun(name, core, glow, craters=()):
    c = Canvas(30, 30)
    c.disc(14.5, 14.5, 13.6, glow)
    c.disc(14.5, 14.5, 10, core)
    for x, y, r in craters:
        c.disc(x, y, r, glow)
    save(name, c)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for theme, palette in THEMES.items():
        landscape(theme, palette)
    sun("sun", "#FFFBEA", "#FBE9C0")
    sun("moon", "#F4F1DC", "#2B4069", [(11, 11, 2), (18, 17, 3), (12, 19, 1)])
    cortex(); unihelp(); reporelic(); vault()
