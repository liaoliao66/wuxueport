# -*- coding: utf-8 -*-
from pathlib import Path

out = []
for ver in ("v1.0.0", "v1.1.0"):
    p = Path(rf"c:\Users\user\Desktop\存档\产品\BMS\prototype\versions\{ver}\pages\经营台账_工作汇报_page.html")
    t = p.read_text(encoding="utf-8")
    for fn in (
        "rowOps",
        "typeBadge",
        "cmpCell",
        "weekBadgeHtml",
        "planRangeBadge",
        "statusBadgeTask",
        "formatReportRange",
        "refreshSummaryCounts",
        "openGoalDetail",
        "openPlanDetail",
    ):
        out.append(f"{ver} {fn} defined={('function ' + fn) in t}")
    out.append(f'{ver} goalsBody={t.count("id=\\"goalsBody\\"")}')
    i = t.find("function rowOps")
    out.append(f"{ver} rowOps={t[i:i+300]}")
    # scripts after page-main
    out.append(f"{ver} ai-assistant={'ai-assistant' in t}")
    out.append(f"{ver} common.js count={t.count('common.js')}")

Path(r"c:\Users\user\Desktop\存档\产品\BMS\_tmp_rep_analysis.txt").write_text("\n".join(out), encoding="utf-8")
print("ok")
