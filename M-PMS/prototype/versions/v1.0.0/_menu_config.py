# -*- coding: utf-8 -*-
"""统一 PC 侧栏菜单：分组名称、展示文案、页面文件映射。"""
from __future__ import annotations

from pathlib import Path
import re

PRD = Path(r"h:\产品\M-PMS\docs\versions\v1.0.0\prd.md")
PC = Path(r"h:\产品\M-PMS\prototype\versions\v1.0.0\pages")

L1_ICON = {
    "1": "fa-globe",
    "2": "fa-file-signature",
    "3": "fa-wallet",
    "4": "fa-ship",
    "5": "fa-calendar-days",
    "6": "fa-map",
    "7": "fa-clipboard-check",
    "8": "fa-sitemap",
    "9": "fa-weight-scale",
    "10": "fa-train",
    "11": "fa-users",
    "12": "fa-receipt",
    "13": "fa-right-left",
    "14": "fa-microchip",
    "15": "fa-database",
    "16": "fa-chart-line",
    "17": "fa-mobile-screen",
}

L1_SHORT = {
    "1": "门户",
    "2": "商务",
    "3": "账户",
    "4": "船舶",
    "5": "计划",
    "6": "堆场",
    "7": "理货",
    "8": "调度",
    "9": "闸口计量",
    "10": "铁路",
    "11": "劳务",
    "12": "结算",
    "13": "转换",
    "14": "智慧",
    "15": "模拟台",
    "16": "报表",
    "17": "终端入口",
}

# 侧栏展示名（一级用 PRD 全称；二级可略化技术括号）
ITEM_LABEL = {
    "1.8": "合同与账户查询",
    "2.4": "委托受理与审核",
    "2.5": "账户门禁校验",
    "2.6": "提权申请",
    "4.2": "靠离泊管理",
    "6.1": "三场区堆场计划",
    "7.3": "公路铁路理货",
    "7.5": "AI木材理货",
    "9.1": "预约核验与放行",
    "14.1": "远控与联锁演示",
    "14.2": "AI告警与巡检",
    "14.3": "GIS一张图",
    "17.5": "堆场闸口手持",
}

# 优先链到已打磨的聚合页
FILE_OVERRIDE = {
    "2.4": "商务_委托管理_page.html",
    "3.1": "财务_客户账户_page.html",
    "3.2": "财务_客户账户_page.html",
    "4.3": "生产_船舶排泊_page.html",
    "6.2": "生产_电子库场图_page.html",
    "7.1": "生产_理货中心_page.html",
    "8.1": "生产_调度中心_page.html",
    "9.1": "生产_闸口计量_page.html",
    "10.1": "生产_铁路作业_page.html",
    "12.1": "结算_计费中心_page.html",
    "16.1": "驾驶舱_总览_page.html",
    "15.1": "模拟台_场景包_page.html",
    "15.2": "模拟台_场景包_page.html",
    "15.3": "模拟台_场景包_page.html",
    "17.1": "终端入口_端口导航_page.html",
    "17.2": "终端入口_端口导航_page.html",
    "17.3": "终端入口_端口导航_page.html",
    "17.4": "终端入口_端口导航_page.html",
    "17.5": "终端入口_端口导航_page.html",
    "17.6": "终端入口_端口导航_page.html",
}

# 子页高亮归属父级菜单
ACTIVE_ALIAS = {
    "商务_委托管理_新建委托.html": "商务_委托管理_page.html",
    "商务_委托管理_委托详情.html": "商务_委托管理_page.html",
    "财务_客户账户_模拟充值.html": "财务_客户账户_page.html",
    "财务_客户账户_流水.html": "财务_客户账户_page.html",
}


def resolve_active_file(filename: str) -> str:
    return ACTIVE_ALIAS.get(filename, filename)

# 置顶快捷入口（不走 PRD 编号）
PINNED = [
    ("管理驾驶舱", "驾驶舱_总览_page.html", "fa-gauge-high"),
    ("客户门户办单", "门户_办单中心_page.html", "fa-globe"),
]

PINNED_HREFS = {x[1] for x in PINNED}

# 聚合模块在侧栏只展示一条
HUB_LABEL = {
    "15.1": "场景包与数据预制",
    "17.1": "移动终端中心",
}


def parse_prd():
    text = PRD.read_text(encoding="utf-8-sig")
    l1 = None
    items = []
    for line in text.splitlines():
        m = re.match(r"^### (\d+)\. (.+)$", line)
        if m and 1 <= int(m.group(1)) <= 17:
            l1 = (m.group(1), m.group(2).strip())
            continue
        m = re.match(r"^#### (\d+\.\d+) (.+)$", line)
        if m and l1:
            items.append(
                {
                    "l1_no": l1[0],
                    "l1": l1[1],
                    "id": m.group(1),
                    "name": m.group(2).strip(),
                }
            )
    return items


def fname(it):
    short = L1_SHORT.get(it["l1_no"], it["l1_no"])
    name = it["name"]
    for ch in '\\/:*?"<>|':
        name = name.replace(ch, "／")
    name = name.replace("（", "(").replace("）", ")")
    return f"{short}_{name}_page.html"


def resolve_file(it):
    fid = it["id"]
    if fid in FILE_OVERRIDE:
        return FILE_OVERRIDE[fid]
    return fname(it)


def item_label(it):
    if it["id"] in HUB_LABEL:
        return HUB_LABEL[it["id"]]
    return ITEM_LABEL.get(it["id"], it["name"])


def group_items(items):
    groups = []
    cur = None
    bucket = []
    for it in items:
        if it["l1_no"] != cur:
            if bucket:
                groups.append(bucket)
            cur = it["l1_no"]
            bucket = []
        bucket.append(it)
    if bucket:
        groups.append(bucket)
    return groups


def existing_files():
    return {p.name for p in PC.glob("*.html")}


def build_menu_entries(items, files):
    """返回 [(group_no, group_title, icon, [(label, href, fid)])]"""
    entries = []
    seen_href = set()
    for bucket in group_items(items):
        l1_no = bucket[0]["l1_no"]
        title = bucket[0]["l1"]
        icon = L1_ICON.get(l1_no, "fa-circle")
        children = []
        for it in bucket:
            href = resolve_file(it)
            if href not in files:
                href = fname(it)
            if href not in files:
                continue
            if href in PINNED_HREFS:
                continue
            # 移动终端 / 模拟台：侧栏只保留一个入口
            if l1_no in ("15", "17") and href in seen_href:
                continue
            seen_href.add(href)
            children.append((item_label(it), href, it["id"]))
        if children:
            entries.append((l1_no, title, icon, children))
    return entries


def pick_active_group(entries, active_file):
    active_file = resolve_active_file(active_file)
    for l1_no, _, _, children in entries:
        for _, href, _ in children:
            if href == active_file:
                return l1_no
    for _, href, _ in PINNED:
        if href == active_file:
            return "pinned"
    return entries[0][0] if entries else "pinned"
