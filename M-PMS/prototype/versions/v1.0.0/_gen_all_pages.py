# -*- coding: utf-8 -*-
"""按 PRD v1.0.0 生成全部一二级 PC 页面 + 全端口（仅独立 App，不含企微）"""
from __future__ import annotations
from pathlib import Path
import re
import html as html_lib

ROOT = Path(r"h:\产品\M-PMS\prototype\versions\v1.0.0")
PC = ROOT / "pages"
APP = ROOT / "pages" / "app"
PRD = Path(r"h:\产品\M-PMS\docs\versions\v1.0.0\prd.md")

for d in (PC, APP):
    d.mkdir(parents=True, exist_ok=True)

CDN = """
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
"""

STYLE = """
<style>
body{font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI","PingFang SC","Microsoft YaHei",sans-serif}
.card-hover{transition:transform .2s,box-shadow .2s;box-shadow:0 4px 12px rgba(0,0,0,.05)}
.card-hover:hover{transform:translateY(-4px);box-shadow:0 8px 24px rgba(0,0,0,.08)}
.btn-cta{background:#334155}.btn-cta:hover{background:#1e293b}.btn-cta:active{transform:scale(.95)}
.row-hover:hover{background:#f8fafc}
.phone{width:390px;height:844px;border-radius:48px;border:10px solid #e5e7eb;box-shadow:0 20px 50px rgba(15,23,42,.12);background:#fff;position:relative;overflow:hidden}
.island{width:120px;height:32px;border-radius:20px;background:#0f172a;margin:10px auto 0}
.screen{height:calc(844px - 20px - 32px - 64px);overflow-y:auto;padding:0 16px 16px}
.screen::-webkit-scrollbar{display:none}
.tabbar{position:absolute;left:0;right:0;bottom:0;height:64px;backdrop-filter:blur(20px);background:rgba(255,255,255,.85);border-top:1px solid #e2e8f0;display:flex}
.tabbar a{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:10px;color:#64748b;text-decoration:none;gap:2px}
.tabbar a.active{color:#0f172a;font-weight:600}
.btn:active{transform:scale(.95)}
</style>
"""

L1_ICON = {
    "1": "fa-globe", "2": "fa-file-signature", "3": "fa-wallet", "4": "fa-ship",
    "5": "fa-calendar-days", "6": "fa-map", "7": "fa-clipboard-check", "8": "fa-sitemap",
    "9": "fa-weight-scale", "10": "fa-train", "11": "fa-users", "12": "fa-receipt",
    "13": "fa-right-left", "14": "fa-microchip", "15": "fa-database", "16": "fa-chart-line",
    "17": "fa-mobile-screen",
}

L1_SHORT = {
    "1": "门户", "2": "商务", "3": "账户", "4": "船舶", "5": "计划", "6": "堆场",
    "7": "理货", "8": "调度", "9": "闸口计量", "10": "铁路", "11": "劳务", "12": "结算",
    "13": "转换", "14": "智慧", "15": "模拟台", "16": "报表", "17": "终端入口",
}


def parse_prd():
    text = PRD.read_text(encoding="utf-8-sig")
    l1 = None
    items = []
    for line in text.splitlines():
        m = re.match(r"^### (\d+)\. (.+)$", line)
        if m:
            l1 = (m.group(1), m.group(2))
            continue
        m = re.match(r"^#### (\d+\.\d+) (.+)$", line)
        if m and l1:
            items.append({"l1_no": l1[0], "l1": l1[1], "id": m.group(1), "name": m.group(2)})
    # read 4 dims for each - next table after ####
    blocks = re.split(r"^#### ", text, flags=re.M)[1:]
    dim_map = {}
    for b in blocks:
        first = b.split("\n", 1)[0]
        m = re.match(r"(\d+\.\d+) (.+)$", first.strip())
        if not m:
            continue
        fid = m.group(1)
        dims = {}
        for row in re.findall(r"\| \*\*(.+?)\*\* \| (.+?) \|", b):
            dims[row[0]] = row[1]
        dim_map[fid] = dims
    for it in items:
        it["dims"] = dim_map.get(it["id"], {})
    return items


def fname(it):
    short = L1_SHORT.get(it["l1_no"], it["l1_no"])
    name = it["name"]
    for ch in '\\/:*?"<>|':
        name = name.replace(ch, "／")
    name = name.replace("（", "(").replace("）", ")")
    return f"{short}_{name}_page.html"


def safe(s):
    return html_lib.escape(s or "")


def pc_shell(title, active_file, content, menu_items):
    from _menu_render import render_pc_page

    # title 可能带 PRD 编号，页眉只展示功能名
    page_title = title
    if re.match(r"^\d+\.\d+\s+", title):
        page_title = re.sub(r"^\d+\.\d+\s+", "", title)
    return render_pc_page(page_title, active_file, content, STYLE, CDN)


def page_body(it):
    d = it["dims"]
    intro = d.get("功能介绍", "本页对应 PRD 二级功能，用于模拟系统演示。")
    pre = d.get("前置条件", "相关主数据已由模拟台预制。")
    perm = d.get("数据权限", "按角色业务范围可见。")
    nav = d.get("页面跳转", "侧栏进入本页；操作后返回列表或详情。")
    pri = d.get("优先级", "P0")
    # sample table rows
    rows = "".join(
        f'<tr class="row-hover border-t border-slate-100"><td class="px-4 py-3">{i:02d}</td>'
        f'<td>示例业务对象 {i}</td><td class="text-slate-500">关联 {safe(it["id"])}</td>'
        f'<td><span class="text-emerald-600 text-xs">正常</span></td>'
        f'<td><button class="text-sky-700 text-sm" onclick="toast(\'已处理\')">操作</button></td></tr>'
        for i in range(1, 6)
    )
    return f"""
<div class="mb-4 flex flex-wrap items-start justify-between gap-3">
  <div>
    <div class="text-xs text-slate-500 mb-1">{safe(L1_SHORT.get(it['l1_no'],''))} · {safe(it['id'])} · {safe(pri)}</div>
    <h1 class="text-lg font-semibold">{safe(it['name'])}</h1>
    <p class="text-sm text-slate-500 mt-1 max-w-3xl">{safe(intro)}</p>
  </div>
  <button class="btn-cta text-white px-4 py-2 rounded-xl text-sm" onclick="toast('已保存（模拟）')">新建 / 提交</button>
</div>
<div class="grid md:grid-cols-3 gap-3 mb-4 text-sm">
  <div class="bg-white rounded-2xl border border-slate-100 p-4 card-hover"><div class="text-xs text-slate-500 mb-1">前置条件</div><div>{safe(pre)}</div></div>
  <div class="bg-white rounded-2xl border border-slate-100 p-4 card-hover"><div class="text-xs text-slate-500 mb-1">数据权限</div><div>{safe(perm)}</div></div>
  <div class="bg-white rounded-2xl border border-slate-100 p-4 card-hover"><div class="text-xs text-slate-500 mb-1">页面跳转</div><div>{safe(nav)}</div></div>
</div>
<div class="bg-white rounded-2xl border border-slate-100 p-4 mb-4 flex flex-wrap gap-2 items-center">
  <input class="rounded-xl border border-slate-200 px-3 py-2 text-sm w-48" placeholder="关键字筛选" />
  <select class="rounded-xl border border-slate-200 px-3 py-2 text-sm"><option>全部状态</option><option>待处理</option><option>已完成</option></select>
  <button class="px-4 py-2 rounded-xl bg-slate-100 text-sm" onclick="toast('已查询')">查询</button>
</div>
<div class="bg-white rounded-2xl border border-slate-100 overflow-hidden">
  <table class="w-full text-sm">
    <thead class="bg-slate-50 text-slate-500 text-left"><tr>
      <th class="px-4 py-3">序号</th><th>业务对象</th><th>关联</th><th>状态</th><th>操作</th>
    </tr></thead>
    <tbody>{rows}</tbody>
  </table>
  <div class="flex justify-between px-4 py-3 border-t text-xs text-slate-500">
    <span>共 5 条演示数据</span>
    <div class="flex gap-2"><button class="px-2 py-1 border rounded-lg">上一页</button><button class="px-2 py-1 border rounded-lg bg-slate-800 text-white">1</button><button class="px-2 py-1 border rounded-lg">下一页</button></div>
  </div>
</div>
"""


def phone_page(title, body, tabs=None, active=None, footnote=""):
    tab_html = ""
    if tabs:
        parts = []
        for name, href, icon in tabs:
            act = "active" if name == active else ""
            parts.append(f'<a class="{act}" href="{href}"><i class="fa-solid {icon} text-base"></i><span>{name}</span></a>')
        tab_html = f'<nav class="tabbar">{"".join(parts)}</nav>'
    note = footnote or "独立 App · iPhone16 外壳"
    return f"""<!DOCTYPE html>
<html lang="zh-CN">
<head><meta charset="UTF-8" />{CDN}<title>{safe(title)}</title>{STYLE}</head>
<body class="min-h-screen flex flex-col items-center justify-center p-6 gap-3 bg-slate-100">
  <div class="text-xs text-slate-500">{safe(note)}</div>
  <div class="phone">
    <div class="px-4 pt-2 flex justify-between text-[11px] text-slate-700"><span>09:41</span><span>●●●</span></div>
    <div class="island"></div>
    <div class="px-4 py-2 flex items-center justify-between">
      <div class="text-[15px] font-semibold">{safe(title)}</div>
      <span class="text-slate-400 text-sm"><i class="fa-solid fa-ellipsis"></i></span>
    </div>
    <div class="screen">{body}</div>
    {tab_html}
  </div>
  <a href="index.html" class="text-xs text-slate-500">返回端口入口</a>
</body>
</html>
"""


def gen_mobile_suite():
    # App suites with tabs
    suites = {
        "司机": {
            "tabs": [("首页", "司机_首页.html", "fa-house"), ("任务", "司机_任务.html", "fa-list"), ("过磅", "司机_过磅.html", "fa-weight-scale"), ("我的", "司机_我的.html", "fa-user")],
            "pages": {
                "首页": ("今日概览", "<div class='p-4 rounded-2xl bg-slate-900 text-white mb-3'><div class='text-xs text-slate-300'>今日任务</div><div class='text-2xl font-semibold'>2</div></div><button class='btn w-full py-3 rounded-2xl bg-slate-900 text-white text-sm' onclick=\"alert('预约成功')\">预约进港</button>"),
                "任务": ("作业任务", "<div class='p-4 rounded-2xl border bg-white text-sm mb-2'><div class='font-medium'>提运煤炭</div><div class='text-xs text-slate-500 mt-1'>WT-003 · 堆位A2</div><button class='btn mt-3 w-full py-2 rounded-2xl bg-slate-900 text-white text-sm' onclick=\"alert('已确认到达')\">确认到达</button></div>"),
                "过磅": ("过磅提示", "<div class='p-4 rounded-2xl bg-slate-900 text-white mb-3'><div class='font-semibold'>2号磅请上磅</div></div><div class='p-4 rounded-2xl border text-sm'>净重 32.6t<button class='btn mt-3 w-full py-2 rounded-2xl bg-slate-900 text-white' onclick=\"alert('磅单已确认')\">确认</button></div>"),
                "我的": ("我的", "<div class='p-4 rounded-2xl bg-slate-50 text-sm'><div class='font-medium'>张师傅</div><div class='text-xs text-slate-500 mt-1'>鄂A·D8821</div></div>"),
            },
        },
        "三方司机": {
            "tabs": [("首页", "三方司机_首页.html", "fa-house"), ("任务", "三方司机_任务.html", "fa-list"), ("我的", "三方司机_我的.html", "fa-user")],
            "pages": {
                "首页": ("三方司机", "<div class='p-4 rounded-2xl border bg-amber-50 text-xs text-amber-800 mb-3'>三方车辆权限隔离账号</div><button class='btn w-full py-3 rounded-2xl bg-slate-900 text-white text-sm' onclick=\"alert('预约成功')\">预约进港</button>"),
                "任务": ("任务", "<div class='p-4 rounded-2xl border text-sm'>外协集港任务 · 待进闸</div>"),
                "我的": ("我的", "<div class='p-4 rounded-2xl bg-slate-50 text-sm'>三方车队 · 已备案</div>"),
            },
        },
        "货主": {
            "tabs": [("首页", "货主_首页.html", "fa-house"), ("办单", "货主_办单.html", "fa-file"), ("对账", "货主_对账.html", "fa-file-invoice"), ("我的", "货主_我的.html", "fa-user")],
            "pages": {
                "首页": ("货主端", "<div class='p-4 rounded-2xl bg-slate-900 text-white mb-3'><div class='text-xs text-slate-300'>可用余额</div><div class='text-xl font-semibold'>¥120,000</div></div><div class='p-4 rounded-2xl border text-sm'>在途委托 2 单</div>"),
                "办单": ("在线办单", "".join(f"<button class='btn w-full mb-2 p-4 rounded-2xl border text-left text-sm' onclick=\"alert('{n}')\">{n}</button>" for n in ["装卸船","集疏港","水铁联运","铁水联运"])),
                "对账": ("对账确认", "<div class='p-4 rounded-2xl border text-sm mb-3'>DZ-0810 · ¥63,800</div><button class='btn w-full py-3 rounded-2xl bg-slate-900 text-white' onclick=\"alert('已确认')\">确认无误</button>"),
                "我的": ("我的", "<div class='p-4 rounded-2xl bg-slate-50 text-sm'>武穴建材集团 · 已备案</div>"),
            },
        },
        "理货": {
            "tabs": [("任务", "理货_任务.html", "fa-clipboard"), ("录入", "理货_录入.html", "fa-pen"), ("我的", "理货_我的.html", "fa-user")],
            "pages": {
                "任务": ("理货任务", "<a href='理货_录入.html' class='block p-4 rounded-2xl border text-sm mb-2'>LH-771 卸船 · 待确认</a><div class='p-4 rounded-2xl border text-sm'>LH-790 木材AI · 待复核</div>"),
                "录入": ("理货录入", "<input class='w-full mb-3 px-3 py-3 rounded-2xl border text-sm' value='3488' /><button class='btn w-full py-3 rounded-2xl bg-slate-900 text-white' onclick=\"alert('理货已确认')\">确认理货</button>"),
                "我的": ("我的", "<div class='p-4 rounded-2xl bg-slate-50 text-sm'>理货员 · 李工</div>"),
            },
        },
        "船方": {
            "tabs": [("航次", "船方_航次.html", "fa-ship"), ("确认", "船方_确认.html", "fa-check"), ("我的", "船方_我的.html", "fa-user")],
            "pages": {
                "航次": ("本航次", "<div class='p-4 rounded-2xl border text-sm'><div class='font-medium'>江海通168</div><div class='text-xs text-slate-500 mt-1'>预报 → 待靠泊</div></div>"),
                "确认": ("靠离确认", "<button class='btn w-full py-3 rounded-2xl bg-slate-900 text-white mb-2' onclick=\"alert('靠泊确认已提交')\">靠泊确认</button><button class='btn w-full py-3 rounded-2xl border' onclick=\"alert('离泊确认已提交')\">离泊确认</button>"),
                "我的": ("我的", "<div class='p-4 rounded-2xl bg-slate-50 text-sm'>船方账号 · 进港须领卡</div>"),
            },
        },
        "堆场手持": {
            "tabs": [("任务", "堆场手持_任务.html", "fa-list"), ("确认", "堆场手持_确认.html", "fa-map-pin"), ("我的", "堆场手持_我的.html", "fa-user")],
            "pages": {
                "任务": ("堆场任务", "<div class='p-4 rounded-2xl border text-sm'>倒运 A2→B1 · 待确认</div>"),
                "确认": ("堆位确认", "<button class='btn w-full py-3 rounded-2xl bg-slate-900 text-white' onclick=\"alert('堆位已确认')\">确认堆位</button>"),
                "我的": ("我的", "<div class='p-4 rounded-2xl bg-slate-50 text-sm'>仓管 · 散货场</div>"),
            },
        },
        "闸口手持": {
            "tabs": [("验放", "闸口手持_验放.html", "fa-door-open"), ("记录", "闸口手持_记录.html", "fa-clock"), ("我的", "闸口手持_我的.html", "fa-user")],
            "pages": {
                "验放": ("异常验放", "<div class='p-4 rounded-2xl border text-sm mb-3'>识别失败车辆</div><button class='btn w-full py-3 rounded-2xl bg-slate-900 text-white' onclick=\"alert('已验放并留痕')\">原因码验放</button>"),
                "记录": ("验放记录", "<div class='p-4 rounded-2xl border text-sm'>今日人工验放 3 次</div>"),
                "我的": ("我的", "<div class='p-4 rounded-2xl bg-slate-50 text-sm'>闸口员</div>"),
            },
        },
        "机械终端": {
            "tabs": [("任务", "机械终端_任务.html", "fa-gears"), ("执行", "机械终端_执行.html", "fa-play"), ("我的", "机械终端_我的.html", "fa-user")],
            "pages": {
                "任务": ("设备任务", "<div class='p-4 rounded-2xl border text-sm'>门机2 · 卸船作业 · 待接单</div>"),
                "执行": ("执行反馈", "<button class='btn w-full py-3 rounded-2xl bg-slate-900 text-white mb-2' onclick=\"alert('已开工')\">开工</button><button class='btn w-full py-3 rounded-2xl border' onclick=\"alert('已完工反馈')\">完工</button>"),
                "我的": ("我的", "<div class='p-4 rounded-2xl bg-slate-50 text-sm'>机械号 MH-02</div>"),
            },
        },
    }

    for role, cfg in suites.items():
        tabs = cfg["tabs"]
        for tab_name, (title, body) in cfg["pages"].items():
            # find href for this tab
            href = next(h for n, h, _ in tabs if n == tab_name)
            (APP / href).write_text(phone_page(title, body, tabs, tab_name), encoding="utf-8")

    # indexes — 仅独立 App，不生成企微
    app_cards = []
    for role in suites:
        first = suites[role]["tabs"][0][1]
        app_cards.append(f'<a href="{first}" class="block p-4 rounded-2xl border hover:bg-slate-50 text-sm font-medium">{role}端</a>')
    (APP / "index.html").write_text(f"""<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="UTF-8" />{CDN}<title>App端口入口</title>{STYLE}</head>
<body class="bg-slate-50 min-h-screen flex items-center justify-center p-6">
<div class="bg-white rounded-2xl border p-8 max-w-lg w-full shadow-[0_4px_12px_rgba(0,0,0,0.05)]">
  <div class="text-xs text-slate-500 mb-1">v1.0.0 · 独立 App（全部移动端口）</div>
  <h1 class="text-xl font-semibold mb-4">全部业务端口</h1>
  <div class="space-y-2">{''.join(app_cards)}</div>
  <a href="../终端入口_端口导航_page.html" class="block text-center text-xs text-slate-400 mt-6">PC 终端说明页</a>
  <a href="../../index.html" class="block text-center text-xs text-slate-400 mt-2">版本入口</a>
</div></body></html>""", encoding="utf-8")


def main():
    items = parse_prd()
    print("L2 count", len(items))

    # module 17：终端入口仅链到 App
    for it in items:
        f = fname(it)
        if it["l1_no"] == "17":
            content = f"""
<div class="mb-4"><h1 class="text-lg font-semibold">{safe(it['name'])}</h1>
<p class="text-sm text-slate-500 mt-1">{safe(it['dims'].get('功能介绍',''))}</p></div>
<div class="grid md:grid-cols-2 gap-3">
  <a class="p-5 rounded-2xl bg-white border card-hover" href="app/index.html">独立 App 全端口入口 →</a>
  <a class="p-5 rounded-2xl bg-white border card-hover" href="终端入口_端口导航_page.html">按角色查看 App 端口 →</a>
</div>
<p class="text-xs text-slate-500 mt-4">含：司机 / 三方司机 / 货主 / 理货 / 船方 / 堆场手持 / 闸口手持 / 机械终端（均为 App，无企微）</p>
"""
        else:
            content = page_body(it)
        (PC / f).write_text(pc_shell(f"{it['id']} {it['name']}", f, content, items), encoding="utf-8")
        print("pc", f)

    hub_name = "终端入口_端口导航_page.html"
    (PC / hub_name).write_text(pc_shell("端口导航", hub_name, """
<div class="mb-4"><h1 class="text-lg font-semibold">全部 App 业务端口</h1>
<p class="text-sm text-slate-500 mt-1">移动端均为独立 App，带 iPhone16 外壳与底部业务 Tab。</p></div>
<div class="grid sm:grid-cols-2 gap-3 text-sm">
  <a class="p-4 rounded-2xl border card-hover" href="app/司机_首页.html">司机端</a>
  <a class="p-4 rounded-2xl border card-hover" href="app/三方司机_首页.html">三方司机端</a>
  <a class="p-4 rounded-2xl border card-hover" href="app/货主_首页.html">货主端</a>
  <a class="p-4 rounded-2xl border card-hover" href="app/理货_任务.html">理货终端</a>
  <a class="p-4 rounded-2xl border card-hover" href="app/船方_航次.html">船方端</a>
  <a class="p-4 rounded-2xl border card-hover" href="app/堆场手持_任务.html">堆场手持</a>
  <a class="p-4 rounded-2xl border card-hover" href="app/闸口手持_验放.html">闸口手持</a>
  <a class="p-4 rounded-2xl border card-hover" href="app/机械终端_任务.html">机械终端</a>
</div>
<a href="app/index.html" class="inline-block mt-6 text-sm text-sky-700">App 端口总入口 →</a>
""", items), encoding="utf-8")

    gen_mobile_suite()

    first_pc = fname(items[0])
    (ROOT / "index.html").write_text(f"""<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="UTF-8" />{CDN}<title>v1.0.0 全量原型入口</title>{STYLE}</head>
<body class="bg-slate-50 min-h-screen p-8">
<div class="max-w-4xl mx-auto">
  <div class="text-xs text-slate-500 mb-1">版本 v1.0.0</div>
  <h1 class="text-2xl font-semibold mb-2">全量一二级页面 · 全端口原型</h1>
  <p class="text-sm text-slate-500 mb-6">PC 共 {len(items)} 个二级功能页；移动端为独立 App 全角色（无企微 H5）。</p>
  <div class="grid md:grid-cols-2 gap-4 mb-6">
    <a href="pages/{first_pc}" class="block p-5 bg-white rounded-2xl border card-hover"><div class="font-semibold mb-1">PC 端</div><div class="text-xs text-slate-500">{len(items)} 个二级页面</div></a>
    <a href="pages/app/index.html" class="block p-5 bg-white rounded-2xl border card-hover"><div class="font-semibold mb-1">独立 App</div><div class="text-xs text-slate-500">8 类业务端口</div></a>
  </div>
  <a href="../../index.html" class="text-sm text-sky-700">返回全局总入口</a>
  · <a href="../../../docs/versions/v1.0.0/prd.html" class="text-sm text-sky-700">PRD 阅读页</a>
</div></body></html>""", encoding="utf-8")

    print("DONE pc=", len(items))


if __name__ == "__main__":
    main()
