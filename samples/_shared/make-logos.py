"""Generate fictional customer wordmarks as outlined SVG paths.

Usage: /tmp/fvenv/bin/python make-logos.py spec.json
Each spec entry: {out, text, font, weight?, width, height, color?, tracking?, mark?, case?, align?, tsx?}
"""
import json
import os
import sys
from functools import lru_cache

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

FONT_DIR = "/tmp/ofl"


@lru_cache(maxsize=None)
def load(font, weight):
    f = TTFont(os.path.join(FONT_DIR, font + ".ttf"))
    if "fvar" in f:
        axes = {a.axisTag: a for a in f["fvar"].axes}
        loc = {}
        for tag, a in axes.items():
            if tag == "wght":
                loc[tag] = max(a.minValue, min(a.maxValue, weight))
            else:
                loc[tag] = a.defaultValue
        f = instancer.instantiateVariableFont(f, loc)
    return f


def text_path(text, font, weight, tracking):
    f = load(font, weight)
    gs = f.getGlyphSet()
    cmap = f.getBestCmap()
    upm = f["head"].unitsPerEm
    hmtx = f["hmtx"]
    pen = SVGPathPen(gs)
    bounds = BoundsPen(gs)
    x = 0
    for ch in text:
        name = cmap.get(ord(ch))
        if name is None:
            x += upm * 0.3
            continue
        t = (1, 0, 0, -1, x, 0)
        gs[name].draw(TransformPen(pen, t))
        gs[name].draw(TransformPen(bounds, t))
        x += hmtx[name][0] + tracking * upm
    return pen.getCommands(), bounds.bounds, upm


MARKS = {
    "circle": '<circle cx="{c}" cy="{c}" r="{r}"/>',
    "square": '<rect x="0" y="0" width="{s}" height="{s}" rx="{rr}"/>',
    "diamond": '<path d="M{c} 0L{s} {c}L{c} {s}L0 {c}Z"/>',
    "ring": '<path fill-rule="evenodd" d="M{c} 0a{c} {c} 0 1 1 0 {s}a{c} {c} 0 1 1 0-{s}Zm0 {q}a{h} {h} 0 1 0 0 {k}a{h} {h} 0 1 0 0-{k}Z"/>',
    "bars": '<rect x="0" y="{q}" width="{b}" height="{k}" rx="{bb}"/><rect x="{b2}" y="0" width="{b}" height="{s}" rx="{bb}"/><rect x="{b4}" y="{q}" width="{b}" height="{k}" rx="{bb}"/>',
    "leaf": '<path d="M0 {s}C0 {q} {q} 0 {s} 0C{s} {k} {k} {s} 0 {s}Z"/>',
    "tri": '<path d="M{c} 0L{s} {s}H0Z"/>',
    "half": '<path d="M0 {c}A{c} {c} 0 0 1 {s} {c}V{s}H0Z"/>',
    "grid": '<rect width="{h}" height="{h}" rx="{bb}"/><rect x="{g}" width="{h}" height="{h}" rx="{bb}"/><rect y="{g}" width="{h}" height="{h}" rx="{bb}"/><rect x="{g}" y="{g}" width="{h}" height="{h}" rx="{bb}" opacity=".45"/>',
}


def mark_svg(kind, size):
    s = size
    if kind == "brand":
        k = s / 20
        return (
            f'<rect width="{s:.2f}" height="{s:.2f}" rx="{5.5 * k:.2f}"/>'
            f'<path transform="scale({k:.4f})" d="M7 5v10M7 11.4c0-1.7 1.3-2.9 3-2.9s3 1.2 3 2.9V15" fill="none" '
            f'stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'
        )
    v = dict(
        s=f"{s:.2f}", c=f"{s / 2:.2f}", r=f"{s / 2:.2f}", rr=f"{s * 0.24:.2f}",
        q=f"{s * 0.25:.2f}", h=f"{s * 0.25 if kind == 'ring' else s * 0.46:.2f}", k=f"{s * 0.5:.2f}",
        b=f"{s * 0.26:.2f}", b2=f"{s * 0.37:.2f}", b4=f"{s * 0.74:.2f}", bb=f"{s * 0.08:.2f}", g=f"{s * 0.54:.2f}",
    )
    return MARKS[kind].format(**v)


def build(spec):
    W, H = spec["width"], spec["height"]
    color = spec.get("color", "#0B110F")
    text = spec["text"]
    if spec.get("case") == "upper":
        text = text.upper()
    elif spec.get("case") == "lower":
        text = text.lower()
    d, (x0, y0, x1, y1), upm = text_path(text, spec["font"], spec.get("weight", 600), spec.get("tracking", 0))
    tw, th = x1 - x0, y1 - y0
    pad = spec.get("pad", 0.06) * H
    mark = spec.get("mark")
    mark_size = spec.get("markScale", 0.86) * (H - 2 * pad) if mark else 0
    gap = mark_size * 0.32 if mark else 0
    avail_w = W - 2 * pad - mark_size - gap
    avail_h = H - 2 * pad
    k = min(avail_w / tw, avail_h / th) * spec.get("textScale", 1)
    total = mark_size + gap + tw * k
    left = {"left": pad, "center": (W - total) / 2}[spec.get("align", "center")]
    tx = left + mark_size + gap - x0 * k
    ty = H / 2 - (y0 + th / 2) * k
    parts = []
    if mark:
        my = (H - mark_size) / 2
        parts.append(f'<g transform="translate({left:.2f} {my:.2f})">{mark_svg(mark, mark_size)}</g>')
    parts.append(f'<path transform="translate({tx:.3f} {ty:.3f}) scale({k:.6f})" d="{d}"/>')
    return W, H, color, "".join(parts), spec.get("label", spec["text"])


def main():
    specs = json.load(open(sys.argv[1]))
    for spec in specs:
        W, H, color, body, label = build(spec)
        out = spec["out"]
        os.makedirs(os.path.dirname(out), exist_ok=True)
        if out.endswith(".svg"):
            svg = f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" fill="{color}" role="img" aria-label="{label}">{body}</svg>\n'
            open(out, "w").write(svg)
        else:
            open(out, "w").write(json.dumps({"width": W, "height": H, "color": color, "body": body, "label": label}))
        print("wrote", out)


if __name__ == "__main__":
    main()
