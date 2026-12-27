# -*- coding: utf-8 -*-
"""Re-apply schedule rows from bak, handling merged L1 cells."""
from __future__ import annotations

from copy import copy
from pathlib import Path

from openpyxl import load_workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

SRC = Path(r"c:\Users\user\Desktop\经营管理系统排期表_0909.xlsx")
BAK = Path(r"c:\Users\user\Desktop\经营管理系统排期表_0909_bak.xlsx")

FILL = {
    "P0": PatternFill("solid", fgColor="FCE4EC"),
    "P3": PatternFill("solid", fgColor="E8F5E9"),
}


def formulas_for_row(r: int) -> dict[str, str]:
    return {
        "A": "=ROW()-1",
        "G": f'=IF(H{r}="","",ROUND(H{r}*0.3,1))',
        "I": f'=IF(H{r}="","",ROUND(H{r}*0.4,1))',
        "J": f'=IF(H{r}="","",G{r}+H{r}+I{r})',
        "K": (
            f'=IF(OR(H{r}="",参数配置!$B$2="",参数配置!$B$3="",参数配置!$B$4="",参数配置!$B$5=""),"",'
            f"ROUND((G{r}*参数配置!$B$2+H{r}*参数配置!$B$7*参数配置!$B$3+"
            f"H{r}*(1-参数配置!$B$7)*参数配置!$B$4+I{r}*参数配置!$B$5)/10000,2))"
        ),
    }


def copy_row_style(ws, src_r: int, dst_r: int) -> None:
    for col in range(1, 13):
        s, d = ws.cell(src_r, col), ws.cell(dst_r, col)
        if s.has_style:
            d.font = copy(s.font)
            d.border = copy(s.border)
            d.fill = copy(s.fill)
            d.number_format = s.number_format
            d.protection = copy(s.protection)
            d.alignment = copy(s.alignment)


def main() -> None:
    # restore from bak
    SRC.write_bytes(BAK.read_bytes())
    wb = load_workbook(SRC)
    ws = wb["经管系统"]

    # find 合计
    summary_row = None
    for r in range(1, ws.max_row + 1):
        if ws.cell(r, 1).value == "合计":
            summary_row = r
            break
    if summary_row is None:
        raise SystemExit("no summary")

    # unmerge any ranges that intersect insert point / will shift
    # Safer: unmerge all merges that start at or after last data row
    last_data = summary_row - 1
    while last_data > 1 and ws.cell(last_data, 4).value is None:
        last_data -= 1

    to_unmerge = []
    for m in list(ws.merged_cells.ranges):
        if m.min_row >= last_data or (m.min_row <= summary_row <= m.max_row) or m.min_row >= summary_row:
            to_unmerge.append(str(m))
    for m in to_unmerge:
        ws.unmerge_cells(m)

    # Insert before 合计 (which may have blank row above)
    insert_at = summary_row
    # If blank row immediately above 合计, insert there keeping one blank? Use insert at summary.
    new_rows = [
        ("全域电子围栏", "围栏管理", "围栏划定与启用", "港区/作业区电子围栏配置、启用停用", "P0"),
        (None, None, "进出事件与告警", "越界/进出事件采集、告警与处置", "P0"),
        (None, None, "台账与查询", "事件台账、按时间/区域检索", "P0"),
        ("AI智能分析", "视频分析", "视频流接入与任务配置", "监控视频接入、分析任务与区域配置（视频AI，区别于AI智能助手）", "P3"),
        (None, None, "事件识别与告警", "违章/异常行为等视频识别结果与告警", "P3"),
        ("人力资源系统", "组织人事", "组织与人员主数据", "人事组织人员主数据；与经管组织同步/对账", "P3"),
        (None, None, "考勤与编制基础", "编制/考勤基础数据对接经营人力口径", "P3"),
    ]
    n = len(new_rows)
    ws.insert_rows(insert_at, amount=n)
    new_summary = insert_at + n
    style_row = last_data

    # write rows
    fence_start = fence_end = None
    ai_start = ai_end = None
    hr_start = hr_end = None

    for i, (b, c, d, e, f) in enumerate(new_rows):
        r = insert_at + i
        copy_row_style(ws, style_row, r)
        fml = formulas_for_row(r)
        ws.cell(r, 1).value = fml["A"]
        # write B only on master of merge group
        if b is not None:
            ws.cell(r, 2).value = b
            if b == "全域电子围栏":
                fence_start = r
            elif b == "AI智能分析":
                ai_start = r
            elif b == "人力资源系统":
                hr_start = r
        else:
            ws.cell(r, 2).value = None

        if c is not None:
            ws.cell(r, 3).value = c
        else:
            ws.cell(r, 3).value = None

        ws.cell(r, 4).value = d
        ws.cell(r, 5).value = e
        ws.cell(r, 6).value = f
        ws.cell(r, 6).fill = FILL[f]
        ws.cell(r, 7).value = fml["G"]
        ws.cell(r, 8).value = None
        ws.cell(r, 9).value = fml["I"]
        ws.cell(r, 10).value = fml["J"]
        ws.cell(r, 11).value = fml["K"]
        ws.cell(r, 12).value = None

        if b == "全域电子围栏" or (fence_start and fence_end is None and i == 2):
            fence_end = insert_at + 2
        if b == "AI智能分析" or (ai_start and i == 4):
            ai_end = insert_at + 4
        if b == "人力资源系统" or (hr_start and i == 6):
            hr_end = insert_at + 6

    fence_end = insert_at + 2
    ai_end = insert_at + 4
    hr_end = insert_at + 6

    # merge L1 column B like other modules (vertical)
    align = Alignment(vertical="center", wrap_text=True, horizontal="center")
    for start, end in ((fence_start, fence_end), (ai_start, ai_end), (hr_start, hr_end)):
        if start and end and end > start:
            ws.merge_cells(start_row=start, start_column=2, end_row=end, end_column=2)
            ws.cell(start, 2).alignment = align
    # merge C for fence rows 2-3? Looking at original - C is often repeated or merged per二级. Keep simple: set C only on first of each group.
    # For fence row2-3 C stays None - set C on first only already. Optionally merge C for fence:
    ws.merge_cells(start_row=fence_start, start_column=3, end_row=fence_end, end_column=3)
    ws.cell(fence_start, 3).alignment = align
    # AI C merge
    ws.merge_cells(start_row=ai_start, start_column=3, end_row=ai_end, end_column=3)
    ws.cell(ai_start, 3).alignment = align
    # HR C merge
    ws.merge_cells(start_row=hr_start, start_column=3, end_row=hr_end, end_column=3)
    ws.cell(hr_start, 3).alignment = align

    # fix 合计 formulas
    end = new_summary - 1
    ws.cell(new_summary, 1).value = "合计"
    for col, letter in [(7, "G"), (8, "H"), (9, "I"), (10, "J"), (11, "K"), (12, "L")]:
        ws.cell(new_summary, col).value = f"=SUM({letter}2:{letter}{end})"

    wb.save(SRC)
    Path(r"c:\Users\user\Desktop\存档\产品\BMS\_tmp_schedule_update_log.txt").write_text(
        f"restored_from_bak=1\ninsert_at={insert_at}\nnew_summary={new_summary}\n"
        f"fence={fence_start}-{fence_end}\nai={ai_start}-{ai_end}\nhr={hr_start}-{hr_end}\n"
        f"r_fence_d={ws.cell(fence_start,4).value}\nsumG={ws.cell(new_summary,7).value}\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
