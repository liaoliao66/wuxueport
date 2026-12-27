# -*- coding: utf-8 -*-
"""Remove col M; fill L1 into every B row; retarget summary to SUMIF on B."""
from __future__ import annotations

from pathlib import Path

from openpyxl import load_workbook
from openpyxl.styles import Alignment

SRC = Path(r"c:\Users\user\Desktop\经营管理系统排期表_0909.xlsx")
LOG = Path(r"c:\Users\user\Desktop\存档\产品\BMS\_tmp_m.json")


def main() -> None:
    wb = load_workbook(SRC)
    ws = wb["经管系统"]
    sm = wb["汇总看板"]

    summary_row = None
    for r in range(1, ws.max_row + 1):
        if ws.cell(r, 1).value == "合计":
            summary_row = r
            break
    if not summary_row:
        raise SystemExit("合计 row not found")

    last_data = summary_row - 1
    while last_data > 1 and ws.cell(last_data, 4).value is None:
        last_data -= 1

    # 1) Unmerge all B-column merges in data area
    for m in list(ws.merged_cells.ranges):
        if m.min_col <= 2 <= m.max_col and m.min_row >= 2 and m.max_row <= last_data:
            ws.unmerge_cells(str(m))

    # 2) Fill-forward L1 name into every data row (so SUMIF on B works)
    cur = None
    for r in range(2, last_data + 1):
        b = ws.cell(r, 2).value
        if b is not None and str(b).strip() != "":
            cur = str(b).strip()
        ws.cell(r, 2).value = cur
        ws.cell(r, 2).alignment = Alignment(vertical="center", wrap_text=True, horizontal="center")

    # 3) Ensure helper column M is gone
    if ws.cell(1, 13).value or ws.max_column >= 13:
        for r in range(1, ws.max_row + 1):
            ws.cell(r, 13).value = None
        for m in list(ws.merged_cells.ranges):
            if m.min_col <= 13 <= m.max_col:
                ws.unmerge_cells(str(m))
        if ws.max_column >= 13:
            ws.delete_cols(13)

    # 4) Retarget 汇总看板 formulas: any M/SUMPRODUCT system agg -> SUMIF/COUNTIF on B
    data_ref = f"经管系统!$B$2:$B${last_data}"
    replaced = 0
    for r in range(1, sm.max_row + 1):
        for c in range(1, sm.max_column + 1):
            v = sm.cell(r, c).value
            if not isinstance(v, str):
                continue
            # system section: rows where A is a module name and B/C are aggregates
            if "SUMPRODUCT" in v or "$M$" in v:
                if c == 2:
                    sm.cell(r, c).value = f"=COUNTIF({data_ref},A{r})"
                elif c == 3:
                    sm.cell(r, c).value = f"=SUMIF({data_ref},A{r},经管系统!$H$2:$H${last_data})"
                elif c == 4:
                    sm.cell(r, c).value = f"=SUMIF({data_ref},A{r},经管系统!$G$2:$G${last_data})"
                elif c == 5:
                    sm.cell(r, c).value = f"=SUMIF({data_ref},A{r},经管系统!$I$2:$I${last_data})"
                elif c == 6:
                    sm.cell(r, c).value = f"=SUMIF({data_ref},A{r},经管系统!$J$2:$J${last_data})"
                elif c == 8:
                    sm.cell(r, c).value = f"=SUMIF({data_ref},A{r},经管系统!$K$2:$K${last_data})"
                replaced += 1

    sm["A2"] = (
        "说明：研发人天取自明细H列；按系统汇总直接对「一级模块」列SUMIF（每行已填充模块名）；"
        "约合人月=总工期÷20。改明细后本表自动刷新。明细表已删除辅助列。"
    )

    if "编制说明" in wb.sheetnames:
        note = wb["编制说明"]
        for r in range(1, note.max_row + 1):
            v = note.cell(r, 1).value
            if not v:
                continue
            s = str(v)
            if "一级模块_填充" in s or "M列" in s or "LOOKUP" in s:
                note.cell(r, 1).value = (
                    "「汇总看板」按一级模块汇总：明细「一级模块」每行已写入模块名，"
                    "直接用 SUMIF/COUNTIF 联动，不再使用辅助列。"
                )

    wb.save(SRC)

    wb2 = load_workbook(SRC)
    ws2 = wb2["经管系统"]
    sm2 = wb2["汇总看板"]
    headers = [ws2.cell(1, c).value for c in range(1, 14)]
    m_refs = 0
    samples = []
    for r in range(6, 18):
        samples.append([r, sm2.cell(r, 1).value, sm2.cell(r, 2).value, sm2.cell(r, 3).value])
        for c in range(1, 9):
            v = sm2.cell(r, c).value
            if isinstance(v, str) and ("$M$" in v or "SUMPRODUCT" in v):
                m_refs += 1

    # spot-check fill
    b_vals = []
    for r in (2, 3, 39, 40, 94, 96, 99, 111):
        b_vals.append([r, ws2.cell(r, 2).value])

    LOG.write_text(
        f"headers={headers}\nmax_col={ws2.max_column}\nm_refs={m_refs}\n"
        f"replaced={replaced}\nlast_data={last_data}\n"
        f"b_vals={b_vals}\nsamples={samples}\n",
        encoding="utf-8",
    )
    print("ok")


if __name__ == "__main__":
    main()
