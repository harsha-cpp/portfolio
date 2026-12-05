"""Approximate artboard-space bounding boxes for every Shape in a .riv file."""
import math
import sys

from rivparse import Riv

COMPONENT_TYPES = None


def artboards(riv):
    """Split objects into per-artboard component lists (index 0 is the artboard)."""
    boards = []
    cur = None
    for idx, o in enumerate(riv.objects):
        name = Riv.type_name(o["type"])
        if name == "Artboard":
            cur = {"start": idx, "items": [idx]}
            boards.append(cur)
            continue
        if cur is None:
            continue
        if name in ("LinearAnimation", "StateMachine"):
            cur = None
            continue
        cur["items"].append(idx)
    return boards


def props(o):
    return {k: v for k, v in o["props"]}


def matrix(p):
    x, y = p.get(13, 0.0), p.get(14, 0.0)
    r = p.get(15, 0.0)
    sx, sy = p.get(16, 1.0), p.get(17, 1.0)
    c, s = math.cos(r), math.sin(r)
    return (c * sx, s * sx, -s * sy, c * sy, x, y)


def mul(a, b):
    return (
        a[0] * b[0] + a[2] * b[1],
        a[1] * b[0] + a[3] * b[1],
        a[0] * b[2] + a[2] * b[3],
        a[1] * b[2] + a[3] * b[3],
        a[0] * b[4] + a[2] * b[5] + a[4],
        a[1] * b[4] + a[3] * b[5] + a[5],
    )


def apply(m, x, y):
    return (m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5])


def shape_boxes(riv, board_index=0):
    board = artboards(riv)[board_index]
    items = board["items"]
    objs = [riv.objects[i] for i in items]
    ps = [props(o) for o in objs]
    names = [Riv.type_name(o["type"]) for o in objs]
    world = {}

    def wt(i):
        if i in world:
            return world[i]
        if i == 0:
            world[i] = (1, 0, 0, 1, 0, 0)
            return world[i]
        parent = ps[i].get(5, 0)
        m = mul(wt(parent), matrix(ps[i])) if names[i] not in ("SolidColor", "Fill", "Stroke") else wt(parent)
        world[i] = m
        return m

    pts = {}
    for i, n in enumerate(names):
        if n in ("StraightVertex", "CubicDetachedVertex", "CubicMirroredVertex", "CubicAsymmetricVertex"):
            path = ps[i].get(5, 0)
            m = wt(path)
            pts.setdefault(path, []).append(apply(m, ps[i].get(24, 0.0), ps[i].get(25, 0.0)))
    boxes = []
    for i, n in enumerate(names):
        if n != "Shape":
            continue
        children = [j for j in range(len(objs)) if ps[j].get(5) == i and j in pts]
        allp = [p for j in children for p in pts[j]]
        rects = [j for j in range(len(objs)) if ps[j].get(5) == i and names[j] == "Rectangle"]
        for j in rects:
            m = wt(j)
            w, h = ps[j].get(20, 0.0), ps[j].get(21, 0.0)
            ox, oy = ps[j].get(123, 0.5), ps[j].get(124, 0.5)
            for cx, cy in ((-w * ox, -h * oy), (w * (1 - ox), -h * oy), (-w * ox, h * (1 - oy)), (w * (1 - ox), h * (1 - oy))):
                allp.append(apply(m, cx, cy))
        if not allp:
            continue
        xs, ys = zip(*allp)
        boxes.append(
            {
                "local": i,
                "global": items[i],
                "name": ps[i].get(4, b"").decode("utf8", "replace") if isinstance(ps[i].get(4), bytes) else "",
                "parent": ps[i].get(5, 0),
                "box": (min(xs), min(ys), max(xs), max(ys)),
                "paths": len(children),
            }
        )
    return board, ps, names, boxes


if __name__ == "__main__":
    riv = Riv(open(sys.argv[1], "rb").read())
    bi = int(sys.argv[2]) if len(sys.argv) > 2 else 0
    board, ps, names, boxes = shape_boxes(riv, bi)
    a = ps[0]
    print("artboard", a.get(7), a.get(8), "items", len(board["items"]))
    for b in boxes:
        x0, y0, x1, y1 = b["box"]
        print(f'{b["local"]:5d} parent={b["parent"]:4d} paths={b["paths"]:3d} box=({x0:7.1f},{y0:7.1f})-({x1:7.1f},{y1:7.1f}) {b["name"]}')
