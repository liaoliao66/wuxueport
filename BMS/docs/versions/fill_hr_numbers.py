# -*- coding: utf-8 -*-
"""Fill HR rows with numeric 工期/费用 (no formulas)."""
from __future__ import annotations

from pathlib import Path

from openpyxl import load_workbook

SRC = Path(r"c:\Users\user\Desktop\经营管理系统排期表_0909.xlsx")
LOG = Path(r"c:\Users\user\Desktop\存档\产品\BMS\_tmp_hr2.json")

# 与参数配置一致：产品/前/后/测日薪=1000，前端占比=0.5；产品=研发×0.3，测试=研发×0.4
RATE_PROD = 1000
RATE_FE = 1000
RATE_BE = 1000
RATE_QA = 1000
FE_RATIO = 0.5


def calc(h: float) -> tuple[float, float, float, float]:
    g = round(h * 0.3, 1)
    i = round(h * 0.4, 1)
    j = round(g + h + i, 1)
    fee = round(
        (g * RATE_PROD + h * FE_RATIO * RATE_FE + h * (1 - FE_RATIO) * RATE_BE + i * RATE_QA)
        / 10000,
        2,
    )
    return g, i, j, fee


def main() -> None:
    wb = load_workbook(SRC)
    ws = wb["经管系统"]

    out_rows = []
    for r in range(99, 112):
        h = ws.cell(r, 8).value
        if not isinstance(h, (int, float)):
            continue
        g, i, j, fee = calc(float(h))
        ws.cell(r, 7).value = g  # 产品设计工期
        ws.cell(r, 8).value = h  # 研发工期（保持）
        ws.cell(r, 9).value = i  # 测试部署工期
        ws.cell(r, 10).value = j  # 总工期
        ws.cell(r, 11).value = fee  # 预估费用(万元)
        ws.cell(r, 12).value = round(j / 20, 1)  # 排期约合人月（按总工期）
        out_rows.append(
            {
                "r": r,
                "D": ws.cell(r, 4).value,
                "H": h,
                "G": g,
                "I": i,
                "J": j,
                "K": fee,
                "L": round(j / 20, 1),
            }
        )

    total_j = sum(x["J"] for x in out_rows)
    total_k = round(sum(x["K"] for x in out_rows), 2)
    wb.save(SRC)
    LOG.write_text(
        __import__("json").dumps(
            {"rows": out_rows, "total_J": total_j, "total_K": total_k},
            ensure_ascii=False,
            indent=2,
        ),
        encoding="utf-8",
    )
    print("ok")


if __name__ == "__main__":
    main()
