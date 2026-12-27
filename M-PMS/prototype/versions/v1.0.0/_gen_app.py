# -*- coding: utf-8 -*-
"""生成独立 App 原型（iPhone16 外壳 + 底部业务 Tab）"""
from pathlib import Path

APP = Path(r"h:\产品\M-PMS\prototype\versions\v1.0.0\pages\app")
APP.mkdir(parents=True, exist_ok=True)

CDN = """
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
"""

SHELL_CSS = """
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif; background:#f1f5f9; }
    .phone {
      width: 390px; height: 844px; border-radius: 48px; border: 10px solid #e5e7eb;
      box-shadow: 0 20px 50px rgba(15,23,42,.12); background: #fff; position: relative; overflow: hidden;
    }
    .island { width:120px; height:32px; border-radius:20px; background:#0f172a; margin:10px auto 0; }
    .screen { height: calc(844px - 20px - 32px - 64px); overflow-y: auto; padding: 0 16px 16px; }
    .screen::-webkit-scrollbar { display:none; }
    .tabbar {
      position:absolute; left:0; right:0; bottom:0; height:64px;
      backdrop-filter: blur(20px); background: rgba(255,255,255,.85);
      border-top: 1px solid #e2e8f0; display:flex;
    }
    .tabbar a { flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center;
      font-size:10px; color:#64748b; text-decoration:none; gap:2px; }
    .tabbar a.active { color:#0f172a; font-weight:600; }
    .tabbar a:active { transform: scale(.95); }
    .btn:active { transform: scale(.95); }
  </style>
"""


def phone(title: str, active_tab: str, body: str, tabs: list, extra_js: str = "") -> str:
    """tabs: [(name, href, icon), ...]"""
    tab_html = []
    for name, href, icon in tabs:
        act = "active" if name == active_tab else ""
        tab_html.append(
            f'<a class="{act}" href="{href}"><i class="fa-solid {icon} text-base"></i><span>{name}</span></a>'
        )
    return f"""<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  {CDN}
  <title>{title} · App v1.0.0</title>
  {SHELL_CSS}
</head>
<body class="min-h-screen flex flex-col items-center justify-center p-6 gap-3">
  <div class="text-xs text-slate-500">独立 App 演示 · iPhone16 外壳 · v1.0.0</div>
  <div class="phone">
    <div class="px-4 pt-2 flex items-center justify-between text-[11px] text-slate-700">
      <span>09:41</span><span></span>
    </div>
    <div class="island"></div>
    <div class="px-4 py-2 flex items-center justify-between">
      <div class="text-base font-semibold text-slate-900">{title}</div>
      <button class="text-slate-500 text-sm"><i class="fa-solid fa-ellipsis"></i></button>
    </div>
    <div class="screen">{body}</div>
    <nav class="tabbar">{''.join(tab_html)}</nav>
  </div>
  <a href="../../index.html" class="text-xs text-slate-500 hover:text-slate-800">返回版本入口</a>
  <script>{extra_js}</script>
</body>
</html>
"""


DRIVER_TABS = [
    ("首页", "司机_首页.html", "fa-house"),
    ("任务", "司机_任务.html", "fa-list-check"),
    ("过磅", "司机_过磅.html", "fa-weight-scale"),
    ("我的", "司机_我的.html", "fa-user"),
]

OWNER_TABS = [
    ("首页", "货主_首页.html", "fa-house"),
    ("办单", "货主_办单.html", "fa-file-circle-plus"),
    ("对账", "货主_对账.html", "fa-file-invoice-dollar"),
    ("我的", "货主_我的.html", "fa-user"),
]

TALLY_TABS = [
    ("任务", "理货_任务.html", "fa-clipboard-list"),
    ("录入", "理货_录入.html", "fa-pen-to-square"),
    ("我的", "理货_我的.html", "fa-user"),
]


def w(name, html):
    (APP / name).write_text(html, encoding="utf-8")
    print("app", name)


w("司机_首页.html", phone("司机端", "首页", """
  <div class="rounded-2xl overflow-hidden mb-3">
    <img src="https://images.unsplash.com/photo-1601584115197-04ecc1da5d9a?auto=format&fit=crop&w=800&q=80" alt="货车进港" class="w-full h-32 object-cover" />
  </div>
  <div class="grid grid-cols-2 gap-3 mb-3">
    <a href="司机_任务.html" class="btn block p-4 rounded-2xl bg-slate-50 border border-slate-100">
      <div class="text-xs text-slate-500">今日任务</div>
      <div class="text-xl font-semibold mt-1">2</div>
    </a>
    <a href="司机_过磅.html" class="btn block p-4 rounded-2xl bg-slate-50 border border-slate-100">
      <div class="text-xs text-slate-500">排队位次</div>
      <div class="text-xl font-semibold mt-1">第 3</div>
    </a>
  </div>
  <div class="p-4 rounded-2xl bg-white border border-slate-100 mb-3">
    <div class="text-sm font-medium mb-2">快捷预约</div>
    <button class="btn w-full py-3 rounded-2xl text-white text-sm" style="background:linear-gradient(135deg,#475569,#1e293b)" onclick="alert('预约成功，已绑定委托 WT-003')">预约进港时段</button>
  </div>
  <div class="p-4 rounded-2xl bg-amber-50 border border-amber-100 text-xs text-amber-800">请佩戴定位卡进港；未还卡将无法出闸。</div>
""", DRIVER_TABS))

w("司机_任务.html", phone("作业任务", "任务", """
  <div class="space-y-3">
    <div class="p-4 rounded-2xl border border-slate-100 bg-white">
      <div class="flex justify-between items-start mb-2">
        <div class="font-medium text-sm">提运 · 煤炭</div>
        <span class="text-xs text-sky-700 bg-sky-50 px-2 py-0.5 rounded-lg">待作业</span>
      </div>
      <div class="text-xs text-slate-500 leading-relaxed">委托 WT-003 · 堆位 A2<br/>路径引导：闸口2 → 散货场 A 区</div>
      <button class="btn mt-3 w-full py-2.5 rounded-2xl bg-slate-900 text-white text-sm" onclick="alert('已确认到达作业点')">确认到达</button>
    </div>
    <div class="p-4 rounded-2xl border border-slate-100 bg-white">
      <div class="flex justify-between mb-2"><div class="font-medium text-sm">集港送货</div><span class="text-xs text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-lg">已完成</span></div>
      <div class="text-xs text-slate-500">磅单 BD-9920 · 净重 31.2t</div>
    </div>
  </div>
""", DRIVER_TABS))

w("司机_过磅.html", phone("过磅提示", "过磅", """
  <div class="p-5 rounded-2xl bg-slate-900 text-white mb-3">
    <div class="text-xs text-slate-300 mb-1">当前地磅</div>
    <div class="text-lg font-semibold">2 号磅 · 请上磅</div>
    <div class="text-sm text-slate-300 mt-2">过磅计划 YB-0810-22 已绑定</div>
  </div>
  <div class="p-4 rounded-2xl border bg-white space-y-2 text-sm mb-3">
    <div class="flex justify-between"><span class="text-slate-500">车牌</span><span>鄂A·D8821</span></div>
    <div class="flex justify-between"><span class="text-slate-500">毛重</span><span>49.8 t</span></div>
    <div class="flex justify-between"><span class="text-slate-500">皮重</span><span>17.2 t</span></div>
    <div class="flex justify-between font-semibold"><span>净重</span><span>32.6 t</span></div>
  </div>
  <button class="btn w-full py-3 rounded-2xl bg-slate-900 text-white text-sm" onclick="alert('磅单已确认')">确认磅单</button>
""", DRIVER_TABS))

w("司机_我的.html", phone("我的", "我的", """
  <div class="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 mb-3">
    <div class="w-12 h-12 rounded-full bg-slate-800 text-white flex items-center justify-center"><i class="fa-solid fa-user"></i></div>
    <div><div class="font-medium">张师傅</div><div class="text-xs text-slate-500">鄂A·D8821 · 内部车队</div></div>
  </div>
  <div class="rounded-2xl border divide-y text-sm bg-white">
    <div class="p-4 flex justify-between"><span>今日趟次</span><span>2</span></div>
    <div class="p-4 flex justify-between"><span>定位卡</span><span class="text-emerald-600">已领取</span></div>
    <a href="../驾驶舱_总览_page.html" class="p-4 block text-slate-500">切换到 PC 原型预览</a>
  </div>
""", DRIVER_TABS))

w("货主_首页.html", phone("货主端", "首页", """
  <div class="p-4 rounded-2xl text-white mb-3" style="background:linear-gradient(135deg,#334155,#0f172a)">
    <div class="text-xs text-slate-300">武穴建材集团</div>
    <div class="text-lg font-semibold mt-1">账户可用 ¥ 120,000</div>
    <div class="text-xs text-slate-400 mt-2">信用额度 ¥ 200,000 · 正常</div>
  </div>
  <div class="grid grid-cols-2 gap-3 mb-3">
    <a href="货主_办单.html" class="btn p-4 rounded-2xl bg-white border text-center"><i class="fa-solid fa-file-circle-plus text-slate-700 mb-1"></i><div class="text-xs">去办单</div></a>
    <a href="货主_对账.html" class="btn p-4 rounded-2xl bg-white border text-center"><i class="fa-solid fa-file-invoice text-slate-700 mb-1"></i><div class="text-xs">对账确认</div></a>
  </div>
  <div class="p-4 rounded-2xl bg-white border text-sm">
    <div class="font-medium mb-2">在途委托</div>
    <div class="flex justify-between py-2 border-b border-slate-50"><span>WT-003 水铁</span><span class="text-emerald-600 text-xs">已生效</span></div>
    <div class="flex justify-between py-2"><span>WT-011 卸船</span><span class="text-amber-600 text-xs">待审核</span></div>
  </div>
""", OWNER_TABS))

w("货主_办单.html", phone("在线办单", "办单", """
  <div class="space-y-2 mb-3">
    """ + "".join(f'<button class="btn w-full text-left p-4 rounded-2xl bg-white border text-sm" onclick="alert(\'进入{n}\')">{n}<div class="text-xs text-slate-500 mt-1">{d}</div></button>' for n,d in [
        ("装卸船办单","装/卸船"),("集疏港办单","集港/疏港"),("水铁联运办单","推荐演示"),("铁水联运办单","铁→船")
    ]) + """
  </div>
  <div class="p-3 rounded-2xl bg-slate-50 text-xs text-slate-500">提交时将校验账户余额/信用；不足将提示拦截并可申请提权。</div>
""", OWNER_TABS))

w("货主_对账.html", phone("对账确认", "对账", """
  <div class="p-4 rounded-2xl bg-white border mb-3">
    <div class="flex justify-between items-start mb-2">
      <div><div class="font-medium text-sm">DZ-0810-建材</div><div class="text-xs text-slate-500 mt-1">2026-08-10 · 3 张计费单</div></div>
      <div class="font-semibold">¥ 63,800</div>
    </div>
    <ul class="text-xs text-slate-500 space-y-1 mb-3">
      <li>装卸费 ¥42,000</li><li>铁路费 ¥18,600</li><li>堆存费 ¥3,200</li>
    </ul>
    <button class="btn w-full py-3 rounded-2xl bg-slate-900 text-white text-sm" onclick="alert('对账已确认')">确认无误</button>
  </div>
""", OWNER_TABS))

w("货主_我的.html", phone("我的", "我的", """
  <div class="p-4 rounded-2xl bg-slate-50 mb-3">
    <div class="font-medium">武穴建材集团</div>
    <div class="text-xs text-slate-500 mt-1">门户企业用户 · 已备案</div>
  </div>
  <div class="rounded-2xl border bg-white divide-y text-sm">
    <div class="p-4">港存查询（只读）</div>
    <div class="p-4">船舶装卸动态</div>
    <div class="p-4 text-slate-400">消息/审批由平台提供</div>
  </div>
""", OWNER_TABS))

w("理货_任务.html", phone("理货任务", "任务", """
  <div class="space-y-3">
    <a href="理货_录入.html" class="block p-4 rounded-2xl bg-white border">
      <div class="flex justify-between"><span class="font-medium text-sm">LH-771 卸船</span><span class="text-xs text-sky-700">待确认</span></div>
      <div class="text-xs text-slate-500 mt-1">江海通168 · 计划 3500t</div>
    </a>
    <div class="p-4 rounded-2xl bg-white border">
      <div class="flex justify-between"><span class="font-medium text-sm">LH-790 木材AI</span><span class="text-xs text-amber-600">待复核</span></div>
      <div class="text-xs text-slate-500 mt-1">置信度 92% · 需人工确认</div>
    </div>
  </div>
""", TALLY_TABS))

w("理货_录入.html", phone("理货录入", "录入", """
  <div class="p-4 rounded-2xl bg-slate-50 mb-3 text-sm">
    <div class="font-medium">LH-771 · 卸船理货</div>
    <div class="text-xs text-slate-500 mt-1">工票 PG-0821 · 皮带秤参考 3492t</div>
  </div>
  <label class="block text-xs text-slate-500 mb-1">理货量（吨）</label>
  <input class="w-full mb-3 px-3 py-3 rounded-2xl border text-sm" value="3488" />
  <label class="block text-xs text-slate-500 mb-1">备注</label>
  <input class="w-full mb-4 px-3 py-3 rounded-2xl border text-sm" placeholder="舱口/作业线" />
  <button class="btn w-full py-3 rounded-2xl bg-slate-900 text-white text-sm mb-2" onclick="alert('理货已确认，已回写进度')">确认理货</button>
  <button class="btn w-full py-3 rounded-2xl border text-sm" onclick="alert('已打开相机（模拟）')">拍照 / 扫码</button>
""", TALLY_TABS))

w("理货_我的.html", phone("我的", "我的", """
  <div class="p-4 rounded-2xl bg-slate-50 mb-3">
    <div class="font-medium">理货员 · 李工</div>
    <div class="text-xs text-slate-500 mt-1">今日已确认 6 单</div>
  </div>
  <div class="text-xs text-slate-400 p-3">消息与审批由内部平台提供，本端不展示。</div>
""", TALLY_TABS))

# App hub
hub = f"""<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  {CDN}
  <title>App 端入口 · v1.0.0</title>
</head>
<body class="bg-slate-50 min-h-screen flex items-center justify-center p-6">
  <div class="bg-white rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] p-8 max-w-md w-full border border-slate-100">
    <div class="text-xs text-slate-500 mb-1">v1.0.0 · 独立 App</div>
    <h1 class="text-xl font-semibold mb-2">选择演示角色端</h1>
    <p class="text-sm text-slate-500 mb-6 leading-relaxed">均带 iPhone16 外壳与底部业务 Tab；不含消息/审批/权限模块。</p>
    <div class="space-y-3">
      <a href="司机_首页.html" class="block p-4 rounded-2xl bg-slate-900 text-white text-center text-sm hover:bg-slate-800">司机端</a>
      <a href="货主_首页.html" class="block p-4 rounded-2xl border text-center text-sm hover:bg-slate-50">货主端</a>
      <a href="理货_任务.html" class="block p-4 rounded-2xl border text-center text-sm hover:bg-slate-50">理货终端</a>
    </div>
    <a href="../../index.html" class="block text-center text-xs text-slate-400 mt-6">返回版本入口</a>
  </div>
</body>
</html>
"""
w("index.html", hub)
print("app done")
