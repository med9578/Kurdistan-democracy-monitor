"""Write the records in data/records.json into index.html.

Usage: python3 tools/apply_data.py
The page keeps its places (PL) and records (DATA) inline, between
`const PL=` and `let lang=`. This replaces that block with the JSON file,
newest records first.
"""
import json, pathlib, sys
root = pathlib.Path(__file__).resolve().parent.parent
data = json.loads((root / "data/records.json").read_text())
PL, DATA = data["PL"], sorted(data["DATA"], key=lambda r: r["date"], reverse=True)
uids = [r["uid"] for r in DATA]
if len(uids) != len(set(uids)):
    sys.exit("duplicate uid")
for r in DATA:
    if r["pl"] not in PL:
        sys.exit(f"{r['uid']}: unknown place {r['pl']}")
page = (root / "index.html").read_text()
i, j = page.index("const PL="), page.index("\nlet lang=")
block = ("const PL=" + json.dumps(PL, ensure_ascii=False, separators=(",", ":")) + ";\n"
         "const DATA=" + json.dumps(DATA, ensure_ascii=False, separators=(",", ":")) + ";\n")
(root / "index.html").write_text(page[:i] + block + page[j:])
print(f"{len(DATA)} records, {len(PL)} places")
