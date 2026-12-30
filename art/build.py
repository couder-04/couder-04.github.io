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
