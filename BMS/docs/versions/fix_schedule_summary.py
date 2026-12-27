# -*- coding: utf-8 -*-
"""Fix new-module estimates, helper column, and linked summary sheet."""
from __future__ import annotations

from copy import copy
from pathlib import Path

from openpyxl import load_workbook
from openpyxl.styles import Alignment, Font, PatternFill, Border, Side
from openpyxl.utils import get_column_letter

SRC = Path(r"c:\Users\user\Desktop\经营管理系统排期表_0909.xlsx")

FILL_P = {
    "P0": PatternFill("solid", fgColor="FCE4EC"),
    "P1": PatternFill("solid", fgColor="FFF8E1"),
    "P2": PatternFill("solid", fgColor="E3F2FD"),
    "P3": PatternFill("solid", fgColor="E8F5E9"),
}
HEADER_FILL = PatternFill("solid", fgColor="334155")
HEADER_FONT = Font(color="FFFFFF", bold=True)
SECTION_FILL = PatternFill("solid", fgColor="F1F5F9")
THIN = Border(
    left=Side(style="thin", color="CBD5E1"),
    right=Side(style="thin", color="CBD5E1"),
    top=Side(style="thin", color="CBD5E1"),
    bottom=Side(style="thin", color="CBD5E1"),
)

# Reasonable 研发人天 estimates (not sequential placeholders)
ESTIMATES = {
    # 全域电子围栏 P0
    94: ("P0", 20, "港区/作业区电子围栏配置、启用停用"),
    95: ("P0", 25, "越界/进出事件采集、告警与处置"),
    96: ("P0", 12, "事件台账、按时间/区域检索"),
    # AI智能分析（视频）P3
    97: ("P3", 30, "监控视频接入、分析任务与区域配置（视频AI，区别于AI智能助手）"),
    98: ("P3", 40, "违章/异常行为等视频识别结果与告警"),
    # 人力资源系统 P3（完整）
    99: ("P3", 18, "部门树、岗位编制、汇报关系"),
    100: ("P3", 28, "基础信息、履历、家庭/教育/工作经历"),
    101: ("P3", 25, "入职、转正、调动、离职全流程"),
    102: ("P3", 16, "身份证/证书/上岗证等登记与有效期"),
    103: ("P3", 10, "证件临期/过期提醒与催办"),
    104: ("P3", 22, "劳动合同签订、续签、变更、终止"),
    105: ("P3", 24, "班次、考勤组、打卡规则"),
    106: ("P3", 20, "假勤申请、加班、月度汇总"),
    107: ("P3", 35, "薪级、补贴项、核算与发放台账"),
    108: ("P3", 22, "参保、缴费基数、台账"),
    109: ("P3", 16, "培训安排、参训记录、证书挂钩"),
    110: ("P3", 28, "周期考核、结果归档"),
    111: ("P3", 12, "与经营管理系统组织人员对账/同步"),
}


def formulas_for_row(r: int) -> dict[str, str]:
    return {
        "G": f'=IF(H{r}="","",ROUND(H{r}*0.3,1))',
        "I": f'=IF(H{r}="","",ROUND(H{r}*0.4,1))',
        "J": f'=IF(H{r}="","",G{r}+H{r}+I{r})',
        "K": (
            f'=IF(OR(H{r}="",参数配置!$B$2="",参数配置!$B$3="",参数配置!$B$4="",参数配置!$B$5=""),"",'
            f"ROUND((G{r}*参数配置!$B$2+H{r}*参数配置!$B$7*参数配置!$B$3+"
            f"H{r}*(1-参数配置!$B$7)*参数配置!$B$4+I{r}*参数配置!$B$5)/10000,2))"
        ),
    }


def style_header(cell) -> None:
    cell.fill = HEADER_FILL
    cell.font = HEADER_FONT
    cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
    cell.border = THIN


def main() -> None:
    wb = load_workbook(SRC)
    ws = wb["经管系统"]

    # find summary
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

    # Ensure header for helper col M
    if ws.cell(1, 13).value in (None, ""):
        ws.cell(1, 13).value = "一级模块_填充"
        copy_style = ws.cell(1, 2)
        if copy_style.has_style:
            ws.cell(1, 13).font = copy(copy_style.font)
            ws.cell(1, 13).fill = copy(copy_style.fill)
            ws.cell(1, 13).alignment = copy(copy_style.alignment)

    # Apply estimates + fill helper + L≈H/20
    for r, (prio, days, desc) in ESTIMATES.items():
        if r > last_data:
            continue
        ws.cell(r, 5).value = desc
        ws.cell(r, 6).value = prio
        ws.cell(r, 6).fill = FILL_P.get(prio, ws.cell(r, 6).fill)
        ws.cell(r, 8).value = days
        fml = formulas_for_row(r)
        ws.cell(r, 7).value = fml["G"]
        ws.cell(r, 9).value = fml["I"]
        ws.cell(r, 10).value = fml["J"]
        ws.cell(r, 11).value = fml["K"]
        ws.cell(r, 12).value = round(days / 20, 1)  # 约合人月（按20人天/人月）

    # Unmerge all C-column merges overlapping new modules (94-111)
    for m in list(ws.merged_cells.ranges):
        if m.min_col <= 3 <= m.max_col and m.max_row >= 94 and m.min_row <= 111:
            ws.unmerge_cells(str(m))

    # set C values for HR / fence / AI block
    c_map = {
        94: "围栏管理",
        95: None,
        96: None,
        97: "视频分析",
        98: None,
        99: "组织人事",
        100: None,
        101: None,
        102: "证件管理",
        103: None,
        104: "合同管理（人事）",
        105: "考勤休假",
        106: None,
        107: "薪酬福利",
        108: None,
        109: "培训发展",
        110: "绩效管理",
        111: "系统对接",
    }
    for r, c in c_map.items():
        if r <= last_data:
            ws.cell(r, 3).value = c
    # remarge C groups
    for start, end in ((94, 96), (97, 98), (99, 101), (102, 103), (105, 106), (107, 108)):
        if end <= last_data:
            ws.merge_cells(start_row=start, start_column=3, end_row=end, end_column=3)
            ws.cell(start, 3).alignment = Alignment(vertical="center", wrap_text=True, horizontal="center")

    # Ensure every data row has L1 module name in B (no helper column M)
    for m in list(ws.merged_cells.ranges):
        if m.min_col <= 2 <= m.max_col and m.min_row >= 2 and m.max_row <= last_data:
            ws.unmerge_cells(str(m))
    cur = None
    for r in range(2, last_data + 1):
        b = ws.cell(r, 2).value
        if b is not None and str(b).strip() != "":
            cur = str(b).strip()
        ws.cell(r, 2).value = cur
    # Drop helper col M if present
    if ws.cell(1, 13).value or ws.max_column >= 13:
        for r in range(1, ws.max_row + 1):
            ws.cell(r, 13).value = None
        if ws.max_column >= 13:
            ws.delete_cols(13)

    # Fix 合计 formulas to last_data
    for col, letter in [(7, "G"), (8, "H"), (9, "I"), (10, "J"), (11, "K"), (12, "L")]:
        ws.cell(summary_row, col).value = f"=SUM({letter}2:{letter}{last_data})"

    # ---- Summary sheet ----
    name = "汇总看板"
    if name in wb.sheetnames:
        del wb[name]
    sm = wb.create_sheet(name, 1)  # after 经管系统

    sm["A1"] = "经营管理系统 · 工期汇总看板（联动「经管系统」明细）"
    sm["A1"].font = Font(bold=True, size=14, color="0F172A")
    sm.merge_cells("A1:H1")
    sm["A2"] = "说明：研发人天取自明细H列；总工期/费用随明细公式自动变化；约合人月=总工期÷20（1人月≈20人天）。改明细后本表自动刷新。"
    sm["A2"].font = Font(size=10, color="64748B")
    sm.merge_cells("A2:H2")

    # Collect unique L1 modules by scanning B (first of merge)
    modules = []
    for r in range(2, last_data + 1):
        b = ws.cell(r, 2).value
        if b and str(b).strip() and b not in modules:
            modules.append(str(b).strip())

    # Section 1: by system
    sm["A4"] = "一、按系统（一级模块）汇总"
    sm["A4"].font = Font(bold=True, size=12)
    sm["A4"].fill = SECTION_FILL
    sm.merge_cells("A4:H4")

    headers1 = ["一级模块", "功能点数", "研发工期(人天)", "产品设计(人天)", "测试部署(人天)", "总工期(人天)", "约合人月", "预估费用(万元)"]
    for i, h in enumerate(headers1, 1):
        cell = sm.cell(5, i, h)
        style_header(cell)

    data_ref = f"经管系统!$B$2:$B${last_data}"
    for i, mod in enumerate(modules):
        r = 6 + i
        sm.cell(r, 1).value = mod
        sm.cell(r, 2).value = f'=COUNTIF({data_ref},A{r})'
        sm.cell(r, 3).value = f'=SUMIF({data_ref},A{r},经管系统!$H$2:$H${last_data})'
        sm.cell(r, 4).value = f'=SUMIF({data_ref},A{r},经管系统!$G$2:$G${last_data})'
        sm.cell(r, 5).value = f'=SUMIF({data_ref},A{r},经管系统!$I$2:$I${last_data})'
        sm.cell(r, 6).value = f'=SUMIF({data_ref},A{r},经管系统!$J$2:$J${last_data})'
        sm.cell(r, 7).value = f'=IF(F{r}="","",ROUND(F{r}/20,2))'
        sm.cell(r, 8).value = f'=SUMIF({data_ref},A{r},经管系统!$K$2:$K${last_data})'
        for c in range(1, 9):
            sm.cell(r, c).border = THIN
            if c > 1:
                sm.cell(r, c).alignment = Alignment(horizontal="center")

    sys_end = 5 + len(modules)
    total_r = sys_end + 1
    sm.cell(total_r, 1).value = "合计"
    sm.cell(total_r, 1).font = Font(bold=True)
    sm.cell(total_r, 2).value = f"=SUM(B6:B{sys_end})"
    sm.cell(total_r, 3).value = f"=SUM(C6:C{sys_end})"
    sm.cell(total_r, 4).value = f"=SUM(D6:D{sys_end})"
    sm.cell(total_r, 5).value = f"=SUM(E6:E{sys_end})"
    sm.cell(total_r, 6).value = f"=SUM(F6:F{sys_end})"
    sm.cell(total_r, 7).value = f'=IF(F{total_r}="","",ROUND(F{total_r}/20,2))'
    sm.cell(total_r, 8).value = f"=SUM(H6:H{sys_end})"
    for c in range(1, 9):
        sm.cell(total_r, c).border = THIN
        sm.cell(total_r, c).fill = SECTION_FILL

    # Section 2: by priority
    prio_start = total_r + 3
    sm.cell(prio_start, 1).value = "二、按优先级汇总"
    sm.cell(prio_start, 1).font = Font(bold=True, size=12)
    sm.cell(prio_start, 1).fill = SECTION_FILL
    sm.merge_cells(start_row=prio_start, start_column=1, end_row=prio_start, end_column=8)

    hdr_r = prio_start + 1
    headers2 = ["优先级", "功能点数", "研发工期(人天)", "产品设计(人天)", "测试部署(人天)", "总工期(人天)", "约合人月", "预估费用(万元)"]
    for i, h in enumerate(headers2, 1):
        cell = sm.cell(hdr_r, i, h)
        style_header(cell)

    prios = ["P0", "P1", "P2", "P3", "P4", "P5"]
    for i, p in enumerate(prios):
        r = hdr_r + 1 + i
        sm.cell(r, 1).value = p
        sm.cell(r, 1).fill = FILL_P.get(p, PatternFill())
        sm.cell(r, 2).value = f'=COUNTIF(经管系统!$F$2:$F${last_data},A{r})'
        sm.cell(r, 3).value = f'=SUMIF(经管系统!$F$2:$F${last_data},A{r},经管系统!$H$2:$H${last_data})'
        sm.cell(r, 4).value = f'=SUMIF(经管系统!$F$2:$F${last_data},A{r},经管系统!$G$2:$G${last_data})'
        sm.cell(r, 5).value = f'=SUMIF(经管系统!$F$2:$F${last_data},A{r},经管系统!$I$2:$I${last_data})'
        sm.cell(r, 6).value = f'=SUMIF(经管系统!$F$2:$F${last_data},A{r},经管系统!$J$2:$J${last_data})'
        sm.cell(r, 7).value = f'=IF(F{r}="","",ROUND(F{r}/20,2))'
        sm.cell(r, 8).value = f'=SUMIF(经管系统!$F$2:$F${last_data},A{r},经管系统!$K$2:$K${last_data})'
        for c in range(1, 9):
            sm.cell(r, c).border = THIN
            if c > 1:
                sm.cell(r, c).alignment = Alignment(horizontal="center")

    prio_end = hdr_r + len(prios)
    prio_total = prio_end + 1
    sm.cell(prio_total, 1).value = "合计"
    sm.cell(prio_total, 1).font = Font(bold=True)
    sm.cell(prio_total, 2).value = f"=SUM(B{hdr_r+1}:B{prio_end})"
    sm.cell(prio_total, 3).value = f"=SUM(C{hdr_r+1}:C{prio_end})"
    sm.cell(prio_total, 4).value = f"=SUM(D{hdr_r+1}:D{prio_end})"
    sm.cell(prio_total, 5).value = f"=SUM(E{hdr_r+1}:E{prio_end})"
    sm.cell(prio_total, 6).value = f"=SUM(F{hdr_r+1}:F{prio_end})"
    sm.cell(prio_total, 7).value = f'=IF(F{prio_total}="","",ROUND(F{prio_total}/20,2))'
    sm.cell(prio_total, 8).value = f"=SUM(H{hdr_r+1}:H{prio_end})"
    for c in range(1, 9):
        sm.cell(prio_total, c).border = THIN
        sm.cell(prio_total, c).fill = SECTION_FILL

    # Section 3: 新增三系统速览
    note_r = prio_total + 3
    sm.cell(note_r, 1).value = "三、新增系统工期速览（人天/约合人月）"
    sm.cell(note_r, 1).font = Font(bold=True, size=12)
    sm.cell(note_r, 1).fill = SECTION_FILL
    sm.merge_cells(start_row=note_r, start_column=1, end_row=note_r, end_column=5)
    for i, h in enumerate(["系统", "研发人天", "总工期(联动)", "约合人月", "备注"], 1):
        cell = sm.cell(note_r + 1, i, h)
        style_header(cell)

    quick = [
        ("全域电子围栏", "P0 首期"),
        ("AI智能分析", "视频AI，非对话助手"),
        ("人力资源系统", "完整HR"),
    ]
    for i, (mod, tip) in enumerate(quick):
        r = note_r + 2 + i
        sm.cell(r, 1).value = mod
        # VLOOKUP-like via SUMIF on system table above
        sm.cell(r, 2).value = f'=SUMIF($A$6:$A${sys_end},A{r},$C$6:$C${sys_end})'
        sm.cell(r, 3).value = f'=SUMIF($A$6:$A${sys_end},A{r},$F$6:$F${sys_end})'
        sm.cell(r, 4).value = f'=IF(C{r}="","",ROUND(C{r}/20,2))'
        sm.cell(r, 5).value = tip
        for c in range(1, 6):
            sm.cell(r, c).border = THIN

    widths = [22, 12, 14, 14, 14, 14, 12, 14]
    for i, w in enumerate(widths, 1):
        sm.column_dimensions[get_column_letter(i)].width = w

    # Update 编制说明 briefly
    if "编制说明" in wb.sheetnames:
        note = wb["编制说明"]
        # append if not present
        max_r = note.max_row
        marker = "汇总看板"
        exists = False
        for r in range(1, max_r + 1):
            v = note.cell(r, 1).value
            if v and marker in str(v):
                exists = True
                break
        if not exists:
            note.cell(max_r + 2, 1).value = "四、汇总看板"
            note.cell(max_r + 3, 1).value = "「汇总看板」按一级模块、按优先级汇总功能点数/工期/费用，公式联动「经管系统」明细；约合人月=总工期÷20。"
            note.cell(max_r + 4, 1).value = "明细「一级模块」每行已写入模块名，汇总直接 SUMIF/COUNTIF，无需辅助列。"

    wb.save(SRC)
    Path(r"c:\Users\user\Desktop\存档\产品\BMS\_tmp_sch_done.txt").write_text(
        f"last_data={last_data}\nsummary={summary_row}\nmodules={len(modules)}\n"
        f"fence_days={20+25+12}\nai_days={30+40}\nhr_days={18+28+25+16+10+22+24+20+35+22+16+28+12}\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
