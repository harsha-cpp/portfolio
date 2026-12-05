"""Minimal .riv reader/writer used to hide brand artwork baked into Rive scenes.

Property encodings come from rive-runtime's generated core registry (rive-defs.json).
"""
import json
import os
import struct
import sys

DEFS = json.load(open(os.path.join(os.path.dirname(__file__), "rive-defs.json")))
TYPE_NAMES = {int(k): v for k, v in DEFS["types"].items()}
CORE = {int(k): v for k, v in DEFS["props"].items()}
TOC_KIND = {0: "Uint", 1: "String", 2: "Double", 3: "Color"}


def read_varuint(b, i):
    result = shift = 0
    while True:
        byte = b[i]
        i += 1
        result |= (byte & 0x7F) << shift
        if not byte & 0x80:
            return result, i
        shift += 7


def write_varuint(n):
    out = bytearray()
    while True:
        byte = n & 0x7F
        n >>= 7
        if n:
            out.append(byte | 0x80)
        else:
            out.append(byte)
            return bytes(out)


class Riv:
    def __init__(self, data):
        self.data = data
        assert data[:4] == b"RIVE"
        i = 4
        self.major, i = read_varuint(data, i)
        self.minor, i = read_varuint(data, i)
        self.file_id, i = read_varuint(data, i)
        keys = []
        while True:
            k, i = read_varuint(data, i)
            if k == 0:
                break
            keys.append(k)
        toc = {}
        bit = cur = 0
        for k in keys:
            if bit == 0:
                cur = struct.unpack_from("<I", data, i)[0]
                i += 4
            toc[k] = TOC_KIND[(cur >> bit) & 3]
            bit = (bit + 2) % 8
        self.toc = toc
        self.header_end = i
        self.objects = []
        while i < len(data):
            type_key, i = read_varuint(data, i)
            props = []
            while True:
                key, i = read_varuint(data, i)
                if key == 0:
                    break
                kind = self.kind(key)
                if kind in ("Uint", "Id", "Int"):
                    v, i = read_varuint(data, i)
                elif kind == "Bool":
                    v = data[i]
                    i += 1
                elif kind in ("String", "Bytes"):
                    n, i = read_varuint(data, i)
                    v = bytes(data[i : i + n])
                    i += n
                elif kind == "Double":
                    v = struct.unpack_from("<f", data, i)[0]
                    i += 4
                elif kind == "Color":
                    v = struct.unpack_from("<I", data, i)[0]
                    i += 4
                else:
                    raise ValueError(f"unknown property {key} on {type_key}")
                props.append([key, v])
            self.objects.append({"type": type_key, "props": props})

    def kind(self, key):
        if key in CORE:
            return CORE[key][0]
        return self.toc.get(key)

    def encode(self):
        out = bytearray(self.data[: self.header_end])
        for o in self.objects:
            out += write_varuint(o["type"])
            for key, v in o["props"]:
                out += write_varuint(key)
                kind = self.kind(key)
                if kind in ("Uint", "Id", "Int"):
                    out += write_varuint(v)
                elif kind == "Bool":
                    out.append(v)
                elif kind in ("String", "Bytes"):
                    out += write_varuint(len(v)) + v
                elif kind == "Double":
                    out += struct.pack("<f", v)
                else:
                    out += struct.pack("<I", v)
            out += b"\x00"
        return bytes(out)

    @staticmethod
    def type_name(t):
        return TYPE_NAMES.get(t, str(t))

    @staticmethod
    def prop_name(k):
        return CORE[k][1] if k in CORE else str(k)


if __name__ == "__main__":
    from collections import Counter

    r = Riv(open(sys.argv[1], "rb").read())
    print("version", r.major, r.minor, "objects", len(r.objects), "roundtrip", r.encode() == r.data)
    print(Counter(Riv.type_name(o["type"]) for o in r.objects).most_common(30))
