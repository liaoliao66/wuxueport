# -*- coding: utf-8 -*-
from pathlib import Path
import subprocess
import tempfile

for ver in ("v1.0.0", "v1.1.0"):
    p = Path(rf"c:\Users\user\Desktop\存档\产品\BMS\prototype\versions\{ver}\pages\经营台账_工作汇报_page.html")
    t = p.read_text(encoding="utf-8")
    marker = '<script src="../assets/common.js"></script>'
    i = t.find(marker)
    j = t.find("<script>", i)
    k = t.rfind("</script>")
    script = t[j + len("<script>") : k]
    out = Path(rf"c:\Users\user\Desktop\存档\产品\BMS\_tmp_report_{ver.replace('.', '')}.js")
    out.write_text(script, encoding="utf-8")
    r = subprocess.run(["node", "--check", str(out)], capture_output=True, text=True)
    print(ver, "len", len(script), "rc", r.returncode)
    if r.stderr:
        print(r.stderr[:800])
    # check key symbols
    for name in ("switchSection", "WEEK_GOALS", "renderGoalsTable", "goalsBody", "page-main"):
        print(" ", name, t.count(name))
