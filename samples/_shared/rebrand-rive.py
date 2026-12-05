"""Replace the brand lockup baked into a .riv scene with an embedded raster logo.

The original logo shapes are set to zero opacity and an Image (backed by a new
in-band ImageAsset) is parented to the same group, so it follows every animation
the group takes part in.
"""
import struct
import sys

from rivparse import Riv
from rivgeom import shape_boxes

TEMPLATE = "../bytebase/public/rives/homepage/before-after-mobile-after-390x700.riv"
ASSET_TYPES = {"ImageAsset", "FontAsset", "AudioAsset"}


def type_key(riv, name):
    return next(k for k, v in __import__("rivparse").TYPE_NAMES.items() if v == name)


def prop_key(name):
    from rivparse import CORE

    return next(k for k, v in CORE.items() if v[1] == name)


def png_size(data):
    w, h = struct.unpack(">II", data[16:24])
    return w, h


def patch(path, board_index, group, shapes, png_path, scale):
    riv = Riv(open(path, "rb").read())
    png = open(png_path, "rb").read()
    pw, ph = png_size(png)
    board, ps, names, boxes = shape_boxes(riv, board_index)
    items = board["items"]

    lock = [b for b in boxes if b["local"] in shapes]
    x0 = min(b["box"][0] for b in lock)
    y0 = min(b["box"][1] for b in lock)
    y1 = max(b["box"][3] for b in lock)

    from rivgeom import mul, matrix

    m = (1, 0, 0, 1, 0, 0)
    chain = []
    i = group
    while i:
        chain.append(i)
        i = ps[i].get(5, 0)
    for i in reversed(chain):
        m = mul(m, matrix(ps[i]))
    assert abs(m[0] - 1) < 1e-4 and abs(m[3] - 1) < 1e-4 and abs(m[1]) < 1e-4 and abs(m[2]) < 1e-4, m
    gx, gy = m[4], m[5]

    # Rive draws earlier objects on top, so the image reuses the first logo shape's slot
    # (keeping its draw position and every index in the file) and that shape's own
    # children move onto another hidden logo shape.
    slot, spare = shapes[0], shapes[1]
    parent_key = prop_key("Component.parentId")
    for gi in items:
        o = riv.objects[gi]
        o["props"] = [[k, spare if (k == parent_key and v == slot) else v] for k, v in o["props"]]

    opacity = prop_key("WorldTransformComponent.opacity")
    for local in shapes[1:]:
        o = riv.objects[items[local]]
        o["props"] = [p for p in o["props"] if p[0] != opacity] + [[opacity, 0.0]]

    asset_index = sum(1 for o in riv.objects if Riv.type_name(o["type"]) in ASSET_TYPES)
    dw, dh = pw * scale, ph * scale
    riv.objects[items[slot]] = {
        "type": type_key(riv, "Image"),
        "props": [
            [prop_key("Component.parentId"), group],
            [prop_key("TransformComponent.scaleX"), scale],
            [prop_key("TransformComponent.scaleY"), scale],
            [prop_key("Node.x"), (x0 + dw / 2) - gx],
            [prop_key("Node.y"), ((y0 + y1) / 2) - gy],
            [prop_key("Image.assetId"), asset_index],
        ],
    }

    last_asset = max(
        (i for i, o in enumerate(riv.objects) if Riv.type_name(o["type"]) in ASSET_TYPES | {"FileAssetContents"}),
        default=None,
    )
    if last_asset is None:
        last_asset = next(i for i, o in enumerate(riv.objects) if Riv.type_name(o["type"]) == "Backboard")
    asset = {
        "type": type_key(riv, "ImageAsset"),
        "props": [
            [prop_key("Asset.name"), b"brand-logo"],
            [prop_key("FileAsset.assetId"), 9100000 + asset_index],
            [prop_key("DrawableAsset.height"), float(ph)],
            [prop_key("DrawableAsset.width"), float(pw)],
        ],
    }
    contents = {"type": type_key(riv, "FileAssetContents"), "props": [[prop_key("FileAssetContents.bytes"), png]]}
    riv.objects[last_asset + 1 : last_asset + 1] = [asset, contents]

    out = riv.encode()
    Riv(out)
    open(path, "wb").write(out)
    print(f"patched {path}: logo at ({x0:.1f},{(y0 + y1) / 2:.1f}) size {dw:.1f}x{dh:.1f}, asset #{asset_index}")


if __name__ == "__main__":
    path, board_index, group, shapes, png, scale = sys.argv[1:7]
    patch(path, int(board_index), int(group), [int(s) for s in shapes.split(",")], png, float(scale))
