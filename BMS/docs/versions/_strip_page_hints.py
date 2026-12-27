# -*- coding: utf-8 -*-
import re
from pathlib import Path

root = Path(r"H:/产品/BMS/prototype/versions/v5.0.0/pages")
# page intro paragraphs
pats = [
    re.compile(r"\n\s*<p class=\"text-xs text-slate-500 mb-4\">[\s\S]*?</p>\s*", re.M),
    re.compile(r"\n\s*<p class=\"text-xs text-slate-500 mb-3\">[\s\S]*?</p>\s*", re.M),
]
changed = []
for f in sorted(root.glob("*.html")):
    t = f.read_text(encoding="utf-8")
    nt = t
    total = 0
    for pat in pats:
        nt, n = pat.subn("\n", nt)
        total += n
    if total:
        f.write_text(nt, encoding="utf-8")
        changed.append(f"{f.name}:{total}")
print("\n".join(changed) if changed else "none")
