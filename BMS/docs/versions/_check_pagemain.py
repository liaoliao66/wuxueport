# -*- coding: utf-8 -*-
from pathlib import Path
import re

for ver in ("v1.0.0", "v1.1.0"):
    p = Path(rf"c:\Users\user\Desktop\存档\产品\BMS\prototype\versions\{ver}\pages\经营台账_工作汇报_page.html")
    t = p.read_text(encoding="utf-8")
    start = t.find('id="page-main"')
    # find position of first common.js script
    script_pos = t.find('<script src="../assets/common.js"></script>')
    before = t[start:script_pos]
    opens = len(re.findall(r"<div\b", before, flags=re.I))
    closes = len(re.findall(r"</div>", before, flags=re.I))
    # also check if </div> immediately before script
    tail = before.rstrip()[-80:]
    print(ver, "div open", opens, "close", closes, "balance", opens - closes)
    print("  tail:", repr(tail))
    # is page-main closed?
    print("  has close comment?", "<!-- /page-main -->" in t or '</div>\n\n\n  <script src="../assets/common.js"' in t)
