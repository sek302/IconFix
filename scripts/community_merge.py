#!/usr/bin/env python3
"""Moves approved community icons from the review branch into archive/ and updates archive/index.json.

Usage: community_merge.py <review-dir> <stem> [<stem> ...]
<review-dir> holds the community-pending files (<stem>.png + <stem>.json).
"""
import json
import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ARCHIVE = ROOT / "archive"
ICONS = ARCHIVE / "icons"
INDEX = ARCHIVE / "index.json"


def slug(text: str) -> str:
    s = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")[:60]
    return s or "game"


def unique_name(base: str) -> str:
    name, n = f"{base}.png", 2
    while (ICONS / name).exists():
        name, n = f"{base}-{n}.png", n + 1
    return name


def main() -> int:
    review = Path(sys.argv[1])
    stems = sys.argv[2:]
    index = json.loads(INDEX.read_text(encoding="utf-8"))
    added = 0
    for stem in stems:
        stem = stem.strip()
        if not re.fullmatch(r"[A-Za-z0-9-]+", stem):
            print(f"skip (bad name): {stem}")
            continue
        png, meta = review / f"{stem}.png", review / f"{stem}.json"
        if not png.exists() or not meta.exists():
            print(f"skip (missing files): {stem}")
            continue
        record = json.loads(meta.read_text(encoding="utf-8"))
        name = str(record["name"]).strip()
        file_name = unique_name(slug(name))
        shutil.copyfile(png, ICONS / file_name)
        entry = {"file": file_name, "name": name, "aliases": []}
        if record.get("steamAppId"):
            entry["steamAppId"] = str(record["steamAppId"])
        index["icons"].append(entry)
        added += 1
        print(f"added: {file_name}")
    INDEX.write_text(json.dumps(index, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"{added} icon(s) added")
    return 0 if added else 1


if __name__ == "__main__":
    sys.exit(main())
