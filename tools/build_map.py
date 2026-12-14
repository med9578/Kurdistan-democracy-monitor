"""Build the monitor's base map from the Kurdistan Strike Map sources.

Usage: python3 tools/build_map.py PATH/TO/kurdistan-map/source index.html

Crops the grey terrain relief to the monitor's extent (Web Mercator, as in the
Strike Map), clips rivers and lakes to it, and writes them into index.html
between the /*MAP*/ markers. No state borders are taken over.
"""
import base64, io, json, math, sys
from PIL import Image, ImageOps

SRC, PAGE = sys.argv[1], sys.argv[2]
RB = dict(s=24.527134822597795, w=26.71875, n=46.07323062540836, e=56.25)  # relief bounds
EXT = dict(w=35.9, e=48.3, s=33.45, n=39.45)  # monitor extent
OUT_W = 1100

def my(lat): return math.log(math.tan(math.pi / 4 + math.radians(lat) / 2))

im = Image.open(f"{SRC}/terrain/relief_gray.jpg")
W, H = im.size
fx = lambda lon: (lon - RB["w"]) / (RB["e"] - RB["w"]) * W
fy = lambda lat: (my(RB["n"]) - my(lat)) / (my(RB["n"]) - my(RB["s"])) * H
box = tuple(round(v) for v in (fx(EXT["w"]), fy(EXT["n"]), fx(EXT["e"]), fy(EXT["s"])))
crop = im.crop(box)
out_h = round(OUT_W * crop.size[1] / crop.size[0])
crop = ImageOps.autocontrast(crop.resize((OUT_W, out_h), Image.LANCZOS), cutoff=1)
buf = io.BytesIO(); crop.save(buf, "JPEG", quality=62, optimize=True, progressive=True)
img = "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode()

X = lambda lon: (lon - EXT["w"]) / (EXT["e"] - EXT["w"]) * OUT_W
Y = lambda lat: (my(EXT["n"]) - my(lat)) / (my(EXT["n"]) - my(EXT["s"])) * out_h
inside = lambda lon, lat: EXT["w"] - .5 < lon < EXT["e"] + .5 and EXT["s"] - .5 < lat < EXT["n"] + .5

def path(coords, close=False):
    pts, last = [], None
    for lon, lat in coords:
        p = (round(X(lon), 1), round(Y(lat), 1))
        if last and abs(p[0] - last[0]) + abs(p[1] - last[1]) < 2: continue
        pts.append(p); last = p
    if len(pts) < 2: return ""
    return "M" + "L".join(f"{x},{y}" for x, y in pts) + ("Z" if close else "")

def lines(name):
    out = []
    for f in json.load(open(f"{SRC}/geo/{name}.json"))["features"]:
        g = f["geometry"]
        if not g: continue
        parts = g["coordinates"] if g["type"].startswith("Multi") else [g["coordinates"]]
        for part in parts:
            ring = part[0] if g["type"].endswith("Polygon") else part
            if any(inside(*c[:2]) for c in ring):
                out.append(path([c[:2] for c in ring], g["type"].endswith("Polygon")))
    return "".join(out)

data = dict(w=OUT_W, h=out_h, ext=EXT, img=img, riv=lines("riv"), lak=lines("lak"))
s = open(PAGE).read()
a, b = s.index("/*MAP*/") + 7, s.index("/*END MAP*/")
open(PAGE, "w").write(s[:a] + "const MAP=" + json.dumps(data, separators=(",", ":")) + ";" + s[b:])
print("map", OUT_W, "x", out_h, "image", len(buf.getvalue()) // 1024, "KB, rivers", len(data["riv"]), "lakes", len(data["lak"]))
crop.save("/tmp/claude-0/s/517042970141/scratchpad/relief-preview.jpg")
