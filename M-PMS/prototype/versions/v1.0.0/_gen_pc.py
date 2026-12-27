# -*- coding: utf-8 -*-
"""生成 v1.0.0 PC + 独立App 原型（HTML+Tailwind+原生JS）"""
from pathlib import Path

ROOT = Path(r"h:\产品\M-PMS\prototype\versions\v1.0.0")
PC = ROOT / "pages"
APP = ROOT / "pages" / "app"
PC.mkdir(parents=True, exist_ok=True)
APP.mkdir(parents=True, exist_ok=True)

CDN = """
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
"""

PC_STYLE = """
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif; }
    .sidebar-link { transition: all .15s ease; }
    .sidebar-link:hover, .sidebar-link.active { background: rgba(255,255,255,.1); }
    .card-hover { transition: transform .2s, box-shadow .2s; box-shadow: 0 4px 12px rgba(0,0,0,.05); }
    .card-hover:hover { transform: translateY(-4px); box-shadow: 0 8px 24px rgba(0,0,0,.08); }
    .btn-cta { background: #334155; }
    .btn-cta:hover { background: #1e293b; }
    .btn-cta:active { transform: scale(.95); }
    .row-hover:hover { background: #f8fafc; }
    .modal-backdrop { background: rgba(15,23,42,.45); }
    .fade-in { animation: fadeIn .2s ease; }
    @keyframes fadeIn { from { opacity:0; transform: translateY(8px);} to { opacity:1; transform:none;} }
  </style>
"""

MENU = [
    ("驾驶舱", "驾驶舱_总览_page.html", "fa-gauge-high"),
    ("模拟数据台", "模拟台_场景包_page.html", "fa-database"),
    ("委托管理", "商务_委托管理_page.html", "fa-file-signature"),
    ("客户账户", "财务_客户账户_page.html", "fa-wallet"),
    ("船舶排泊", "生产_船舶排泊_page.html", "fa-ship"),
    ("调度中心", "生产_调度中心_page.html", "fa-sitemap"),
    ("电子库场图", "生产_电子库场图_page.html", "fa-map"),
    ("理货中心", "生产_理货中心_page.html", "fa-clipboard-check"),
    ("闸口计量", "生产_闸口计量_page.html", "fa-weight-scale"),
    ("铁路作业", "生产_铁路作业_page.html", "fa-train"),
    ("计费结算", "结算_计费中心_page.html", "fa-receipt"),
    ("客户门户", "门户_办单中心_page.html", "fa-globe"),
]


def pc_shell(title: str, active: str, content: str, extra_js: str = "") -> str:
    links = []
    for name, href, icon in MENU:
        act = "active bg-white/10" if name == active else ""
        links.append(
            f'<a href="{href}" class="sidebar-link {act} flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-200">'
            f'<i class="fa-solid {icon} w-5 text-center text-slate-400"></i><span>{name}</span></a>'
        )
    return f"""<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  {CDN}
  <title>{title} · v1.0.0</title>
  {PC_STYLE}
</head>
<body class="bg-slate-50 text-slate-800">
  <div class="flex min-h-screen">
    <aside class="w-60 shrink-0 bg-slate-800 text-white flex flex-col fixed inset-y-0 left-0 z-30">
      <div class="px-4 py-5 border-b border-white/10">
        <div class="text-xs text-slate-400 mb-1">武穴港 · 模拟系统</div>
        <div class="font-semibold tracking-tight">智慧码头生产管理</div>
        <div class="text-[11px] text-slate-500 mt-1">版本 v1.0.0 · PC</div>
      </div>
      <nav class="flex-1 overflow-y-auto p-3 space-y-1">{''.join(links)}</nav>
      <div class="p-3 border-t border-white/10 text-xs text-slate-400">业务用户 · 演示账号</div>
    </aside>
    <div class="flex-1 ml-60 min-h-screen flex flex-col">
      <header class="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-20">
        <div class="flex items-center gap-3 text-sm">
          <span class="font-medium text-slate-900">{title}</span>
          <span class="text-slate-300">|</span>
          <div class="relative">
            <i class="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
            <input class="pl-8 pr-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-sm w-64 focus:outline-none focus:ring-2 focus:ring-slate-300" placeholder="搜索委托号 / 船名 / 客户" />
          </div>
        </div>
        <div class="text-sm text-slate-600">演示环境 · 数据已预制</div>
      </header>
      <main class="flex-1 p-6">
        <div class="max-w-7xl mx-auto">{content}</div>
      </main>
    </div>
  </div>
  <script>{extra_js}</script>
</body>
</html>
"""


def write(path: Path, html: str):
    path.write_text(html, encoding="utf-8")
    print("wrote", path.name)


# ---------- PC pages ----------
write(PC / "驾驶舱_总览_page.html", pc_shell("驾驶舱总览", "驾驶舱", """
  <div class="grid grid-cols-4 gap-4 mb-6">
    """ + "".join(f'''
    <div class="card-hover bg-white rounded-2xl p-5 border border-slate-100">
      <div class="text-xs text-slate-500 mb-1">{k}</div>
      <div class="text-2xl font-semibold text-slate-900">{v}</div>
      <div class="text-xs text-emerald-600 mt-2">{t}</div>
    </div>''' for k,v,t in [
        ("今日吞吐量", "12,860 吨", "较昨日 +6.2%"),
        ("在港船舶", "6 艘", "泊位占用 4/6"),
        ("待派工任务", "18 单", "含铁路 5 单"),
        ("今日计费额", "¥ 286,400", "已审核 72%"),
    ]) + """
  </div>
  <div class="grid grid-cols-3 gap-4 mb-6">
    <div class="col-span-2 bg-white rounded-2xl border border-slate-100 p-5 card-hover">
      <div class="flex items-center justify-between mb-4">
        <h2 class="font-semibold">重点场景演练入口</h2>
        <a href="模拟台_场景包_page.html" class="text-sm text-slate-600 hover:text-slate-900">打开模拟台 →</a>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <a href="模拟台_场景包_page.html" class="p-4 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-100">
          <div class="font-medium mb-1">B-01 船→场→公</div>
          <div class="text-xs text-slate-500">散货卸船入库公路提运</div>
        </a>
        <a href="模拟台_场景包_page.html" class="p-4 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-100">
          <div class="font-medium mb-1">B-03 船→场→铁</div>
          <div class="text-xs text-slate-500">铁水联运主演示</div>
        </a>
        <a href="生产_调度中心_page.html" class="p-4 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-100">
          <div class="font-medium mb-1">C-02 无人集卡</div>
          <div class="text-xs text-slate-500">集装箱泊位6</div>
        </a>
        <a href="结算_计费中心_page.html" class="p-4 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-100">
          <div class="font-medium mb-1">X-04 计费结算</div>
          <div class="text-xs text-slate-500">商务闭环</div>
        </a>
      </div>
    </div>
    <div class="bg-white rounded-2xl border border-slate-100 p-5 card-hover overflow-hidden">
      <h2 class="font-semibold mb-3">港区态势</h2>
      <img src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80" alt="港口作业" class="rounded-2xl w-full h-40 object-cover mb-3" />
      <p class="text-xs text-slate-500 leading-relaxed">泊位1皮带运行中 · 泊位6无人集卡在线 3 台 · 铁路装卸线作业中</p>
    </div>
  </div>
  <div class="bg-white rounded-2xl border border-slate-100 p-5">
    <div class="flex items-center justify-between mb-4">
      <h2 class="font-semibold">今日作业动态</h2>
      <button class="text-sm px-3 py-1.5 rounded-xl border border-slate-200">刷新</button>
    </div>
    <div class="overflow-x-auto">
      <table class="w-full text-sm">
        <thead><tr class="text-left text-slate-500 border-b">
          <th class="py-2 font-medium">时间</th><th class="font-medium">对象</th><th class="font-medium">事件</th><th class="font-medium">状态</th>
        </tr></thead>
        <tbody>
          <tr class="row-hover border-b border-slate-50"><td class="py-3">14:20</td><td>江海通 168</td><td>靠泊确认（泊位2）</td><td><span class="text-emerald-600">已靠泊</span></td></tr>
          <tr class="row-hover border-b border-slate-50"><td class="py-3">14:05</td><td>WT-20260810-003</td><td>委托审核通过</td><td><span class="text-emerald-600">已生效</span></td></tr>
          <tr class="row-hover border-b border-slate-50"><td class="py-3">13:48</td><td>车次 45012</td><td>装车完毕</td><td><span class="text-sky-700">待计费</span></td></tr>
          <tr class="row-hover"><td class="py-3">13:30</td><td>鄂A·D8821</td><td>闸口进闸</td><td><span class="text-slate-600">在港</span></td></tr>
        </tbody>
      </table>
    </div>
  </div>
"""))

write(PC / "模拟台_场景包_page.html", pc_shell("模拟数据台", "模拟数据台", """
  <div class="mb-4 flex items-center justify-between">
    <div>
      <h1 class="text-lg font-semibold">模拟数据台</h1>
      <p class="text-sm text-slate-500 mt-1">假定外部/设备数据已存在；一键加载场景包后即可端到端演练</p>
    </div>
    <button onclick="toast('主数据已刷新')" class="btn-cta text-white px-4 py-2 rounded-xl text-sm active:scale-95">刷新主数据</button>
  </div>
  <div class="grid grid-cols-3 gap-4 mb-6">
    <div class="bg-white rounded-2xl border border-slate-100 p-5 card-hover">
      <div class="text-sm font-medium mb-2"><i class="fa-solid fa-boxes-stacked mr-2 text-slate-500"></i>主数据预制</div>
      <p class="text-xs text-slate-500 mb-4">泊位/货种/客户/合同/船舶/车辆/堆位/费率</p>
      <button onclick="toast('主数据预制完成')" class="w-full py-2 rounded-xl border border-slate-200 text-sm hover:bg-slate-50">执行预制</button>
    </div>
    <div class="bg-white rounded-2xl border border-slate-100 p-5 card-hover">
      <div class="text-sm font-medium mb-2"><i class="fa-solid fa-bolt mr-2 text-slate-500"></i>实绩数据注入</div>
      <p class="text-xs text-slate-500 mb-4">磅单、皮带班报、现车、闸口识别、AIS</p>
      <button onclick="toast('实绩数据已注入')" class="w-full py-2 rounded-xl border border-slate-200 text-sm hover:bg-slate-50">注入实绩</button>
    </div>
    <div class="bg-white rounded-2xl border border-slate-100 p-5 card-hover">
      <div class="text-sm font-medium mb-2"><i class="fa-solid fa-triangle-exclamation mr-2 text-amber-500"></i>异常包</div>
      <p class="text-xs text-slate-500 mb-4">余额不足、未还卡、计量超差、无人集卡故障</p>
      <button onclick="toast('已注入：余额不足（EX-001）')" class="w-full py-2 rounded-xl border border-amber-200 text-amber-700 text-sm hover:bg-amber-50">注入余额不足</button>
    </div>
  </div>
  <div class="bg-white rounded-2xl border border-slate-100 p-5">
    <h2 class="font-semibold mb-4">场景数据包</h2>
    <div class="overflow-x-auto">
      <table class="w-full text-sm">
        <thead><tr class="text-left text-slate-500 border-b">
          <th class="py-2">场景</th><th>说明</th><th>状态</th><th></th>
        </tr></thead>
        <tbody id="sceneBody">
          <tr class="row-hover border-b border-slate-50"><td class="py-3 font-medium">B-01</td><td>散货 船→场→公</td><td class="text-slate-500">未加载</td><td><button data-s="B-01" class="loadBtn text-sky-700">加载</button></td></tr>
          <tr class="row-hover border-b border-slate-50"><td class="py-3 font-medium">B-03</td><td>散货 船→场→铁（铁水）</td><td class="text-slate-500">未加载</td><td><button data-s="B-03" class="loadBtn text-sky-700">加载</button></td></tr>
          <tr class="row-hover border-b border-slate-50"><td class="py-3 font-medium">C-02</td><td>集装箱 公↔场↔船 · 无人集卡</td><td class="text-slate-500">未加载</td><td><button data-s="C-02" class="loadBtn text-sky-700">加载</button></td></tr>
          <tr class="row-hover"><td class="py-3 font-medium">X-04</td><td>计费→对账→结算→开票</td><td class="text-slate-500">未加载</td><td><button data-s="X-04" class="loadBtn text-sky-700">加载</button></td></tr>
        </tbody>
      </table>
    </div>
  </div>
  <div id="toast" class="fixed bottom-6 right-6 hidden bg-slate-900 text-white text-sm px-4 py-2.5 rounded-xl shadow-lg"></div>
""", """
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.remove('hidden');setTimeout(()=>t.classList.add('hidden'),2200)}
document.querySelectorAll('.loadBtn').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const tr=btn.closest('tr');
    tr.querySelectorAll('td')[2].innerHTML='<span class="text-emerald-600">已加载</span>';
    toast('场景包 '+btn.dataset.s+' 加载成功');
  });
});
"""))

write(PC / "商务_委托管理_page.html", pc_shell("委托管理", "委托管理", """
  <div class="flex items-center justify-between mb-4">
    <div>
      <h1 class="text-lg font-semibold">委托管理</h1>
      <p class="text-sm text-slate-500">港内审核 / 代录；提交时执行账户门禁 G1</p>
    </div>
    <a href="商务_委托管理_新建委托.html" class="btn-cta text-white px-4 py-2 rounded-xl text-sm inline-flex items-center gap-2 active:scale-95"><i class="fa-solid fa-plus"></i>新建委托</a>
  </div>
  <div class="bg-white rounded-2xl border border-slate-100 p-4 mb-4 flex flex-wrap gap-3 items-center">
    <select class="rounded-xl border border-slate-200 px-3 py-2 text-sm"><option>全部状态</option><option>待审核</option><option>已生效</option><option>拦截</option><option>执行中</option></select>
    <select class="rounded-xl border border-slate-200 px-3 py-2 text-sm"><option>全部类型</option><option>装卸船</option><option>集疏港</option><option>水铁联运</option><option>铁水联运</option></select>
    <input class="rounded-xl border border-slate-200 px-3 py-2 text-sm w-48" placeholder="委托号 / 客户" />
    <button class="px-4 py-2 rounded-xl bg-slate-100 text-sm">查询</button>
  </div>
  <div class="bg-white rounded-2xl border border-slate-100 overflow-hidden">
    <table class="w-full text-sm">
      <thead class="bg-slate-50 text-slate-500 text-left"><tr>
        <th class="px-4 py-3"><input type="checkbox" /></th>
        <th>委托号</th><th>客户</th><th>类型</th><th>路径</th><th>预估费用</th><th>G1</th><th>状态</th><th>操作</th>
      </tr></thead>
      <tbody>
        <tr class="row-hover border-t border-slate-100">
          <td class="px-4 py-3"><input type="checkbox" /></td>
          <td class="font-medium">WT-20260810-003</td>
          <td>武穴建材集团</td><td>水铁联运</td><td>船→场→铁</td><td>¥ 86,200</td>
          <td><span class="text-emerald-600">通过</span></td>
          <td><span class="px-2 py-0.5 rounded-lg bg-emerald-50 text-emerald-700 text-xs">已生效</span></td>
          <td><a href="商务_委托管理_委托详情.html" class="text-sky-700">详情</a></td>
        </tr>
        <tr class="row-hover border-t border-slate-100">
          <td class="px-4 py-3"><input type="checkbox" /></td>
          <td class="font-medium">WT-20260810-008</td>
          <td>鄂东物流</td><td>集疏港</td><td>公→场</td><td>¥ 12,800</td>
          <td><span class="text-red-500">不足</span></td>
          <td><span class="px-2 py-0.5 rounded-lg bg-red-50 text-red-600 text-xs">拦截</span></td>
          <td><a href="商务_委托管理_委托详情.html" class="text-sky-700">详情</a> · <button onclick="document.getElementById('tq').classList.remove('hidden')" class="text-amber-600">申请提权</button></td>
        </tr>
        <tr class="row-hover border-t border-slate-100">
          <td class="px-4 py-3"><input type="checkbox" /></td>
          <td class="font-medium">WT-20260810-011</td>
          <td>长江航运</td><td>装卸船</td><td>船→场→公</td><td>¥ 54,000</td>
          <td><span class="text-emerald-600">通过</span></td>
          <td><span class="px-2 py-0.5 rounded-lg bg-amber-50 text-amber-700 text-xs">待审核</span></td>
          <td><button class="text-sky-700" onclick="toast('已审核通过，委托生效')">审核通过</button></td>
        </tr>
      </tbody>
    </table>
    <div class="flex items-center justify-between px-4 py-3 border-t text-sm text-slate-500">
      <span>共 128 条</span>
      <div class="flex gap-2"><button class="px-3 py-1 rounded-lg border">上一页</button><button class="px-3 py-1 rounded-lg border bg-slate-800 text-white">1</button><button class="px-3 py-1 rounded-lg border">2</button><button class="px-3 py-1 rounded-lg border">下一页</button></div>
    </div>
  </div>
  <div id="tq" class="hidden fixed inset-0 modal-backdrop z-50 flex items-center justify-center p-4">
    <div class="bg-white rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.12)] w-full max-w-md p-6 fade-in">
      <h3 class="font-semibold mb-2">申请提权</h3>
      <p class="text-sm text-slate-500 mb-4">提权申请提交后由内部平台审批承接；本系统仅发起并等待回写结果。</p>
      <textarea class="w-full border border-slate-200 rounded-2xl p-3 text-sm mb-3" rows="3" placeholder="说明原因与紧急程度">客户临时到货，缺口约 ¥8,600，申请本单例外放行</textarea>
      <div class="flex justify-end gap-2">
        <button onclick="document.getElementById('tq').classList.add('hidden')" class="px-4 py-2 rounded-xl border text-sm">取消</button>
        <button onclick="document.getElementById('tq').classList.add('hidden');toast('提权申请已提交（待平台回写）')" class="btn-cta text-white px-4 py-2 rounded-xl text-sm">提交申请</button>
      </div>
    </div>
  </div>
  <div id="toast" class="fixed bottom-6 right-6 hidden bg-slate-900 text-white text-sm px-4 py-2.5 rounded-xl"></div>
""", "function toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.remove('hidden');setTimeout(()=>t.classList.add('hidden'),2200)}"))

write(PC / "商务_委托管理_新建委托.html", pc_shell("新建委托", "委托管理", """
  <div class="mb-4"><a href="商务_委托管理_page.html" class="text-sm text-slate-500 hover:text-slate-800"><i class="fa-solid fa-arrow-left mr-1"></i>返回列表</a></div>
  <div class="bg-white rounded-2xl border border-slate-100 p-6 max-w-3xl">
    <h1 class="text-lg font-semibold mb-4">新建委托</h1>
    <div class="grid grid-cols-2 gap-4 text-sm">
      <label class="block">客户<select class="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"><option>武穴建材集团</option><option>鄂东物流</option></select></label>
      <label class="block">合同<select class="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"><option>HT-2026-0018（有效）</option></select></label>
      <label class="block">委托类型<select id="typ" class="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"><option>水铁联运</option><option>铁水联运</option><option>装卸船</option><option>集疏港</option></select></label>
      <label class="block">货种<select class="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"><option>煤炭</option><option>矿石</option><option>木材</option><option>集装箱</option></select></label>
      <label class="block">计划量（吨）<input class="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2" value="3500" /></label>
      <label class="block">作业路径<select class="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"><option>船→场→铁</option><option>船→场→公</option><option>公→船（直取）</option></select></label>
      <label class="block col-span-2">是否直取<div class="mt-2 flex gap-4"><label class="flex items-center gap-2"><input type="radio" name="zq" /> 是</label><label class="flex items-center gap-2"><input type="radio" name="zq" checked /> 否（经堆场）</label></div></label>
    </div>
    <div class="mt-5 p-4 rounded-2xl bg-slate-50 text-sm flex justify-between items-center">
      <div>预估费用 <span class="text-lg font-semibold text-slate-900">¥ 86,200</span><div class="text-xs text-slate-500 mt-1">账户可用余额 ¥ 120,000 · G1 预计通过</div></div>
      <div class="flex gap-2">
        <a href="商务_委托管理_page.html" class="px-4 py-2 rounded-xl border">取消</a>
        <button onclick="toast('委托已提交，待审核');setTimeout(()=>location.href='商务_委托管理_page.html',800)" class="btn-cta text-white px-4 py-2 rounded-xl active:scale-95">提交</button>
      </div>
    </div>
  </div>
  <div id="toast" class="fixed bottom-6 right-6 hidden bg-slate-900 text-white text-sm px-4 py-2.5 rounded-xl"></div>
""", "function toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.remove('hidden');}"))

write(PC / "商务_委托管理_委托详情.html", pc_shell("委托详情", "委托管理", """
  <div class="mb-4"><a href="商务_委托管理_page.html" class="text-sm text-slate-500"><i class="fa-solid fa-arrow-left mr-1"></i>返回列表</a></div>
  <div class="grid grid-cols-3 gap-4">
    <div class="col-span-2 bg-white rounded-2xl border border-slate-100 p-6">
      <div class="flex items-start justify-between mb-4">
        <div><h1 class="text-lg font-semibold">WT-20260810-003</h1><p class="text-sm text-slate-500 mt-1">水铁联运 · 船→场→铁 · 煤炭 3500 吨</p></div>
        <span class="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs">已生效</span>
      </div>
      <div class="grid grid-cols-2 gap-3 text-sm">
        <div class="p-3 rounded-xl bg-slate-50"><div class="text-slate-500 text-xs">客户</div><div class="font-medium mt-1">武穴建材集团</div></div>
        <div class="p-3 rounded-xl bg-slate-50"><div class="text-slate-500 text-xs">合同</div><div class="font-medium mt-1">HT-2026-0018</div></div>
        <div class="p-3 rounded-xl bg-slate-50"><div class="text-slate-500 text-xs">联运号</div><div class="font-medium mt-1">LT-WX-20260810-09</div></div>
        <div class="p-3 rounded-xl bg-slate-50"><div class="text-slate-500 text-xs">预估费用</div><div class="font-medium mt-1">¥ 86,200</div></div>
      </div>
      <div class="mt-5">
        <h2 class="font-medium mb-2 text-sm">状态轨迹</h2>
        <ol class="text-sm space-y-2 text-slate-600">
          <li>08:12 门户提交 · G1 通过</li>
          <li>08:40 商务审核通过 · 已生效</li>
          <li>09:15 排泊/工班/堆场计划已关联</li>
        </ol>
      </div>
    </div>
    <div class="bg-white rounded-2xl border border-slate-100 p-5 space-y-3">
      <a href="生产_调度中心_page.html" class="block p-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-sm">前往调度派工 →</a>
      <a href="生产_理货中心_page.html" class="block p-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-sm">查看理货任务 →</a>
      <a href="结算_计费中心_page.html" class="block p-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-sm">查看关联计费 →</a>
      <button class="w-full p-3 rounded-xl border text-sm">预览 DOC-01 委托单</button>
    </div>
  </div>
"""))

write(PC / "财务_客户账户_page.html", pc_shell("客户账户", "客户账户", """
  <div class="flex items-center justify-between mb-4">
    <div><h1 class="text-lg font-semibold">客户账户</h1><p class="text-sm text-slate-500">预存余额 / 信用额度 / 流水；演示可用模拟充值</p></div>
  </div>
  <div class="bg-white rounded-2xl border border-slate-100 overflow-hidden mb-4">
    <table class="w-full text-sm">
      <thead class="bg-slate-50 text-slate-500 text-left"><tr>
        <th class="px-4 py-3">客户</th><th>账户状态</th><th>可用余额</th><th>信用额度</th><th>已占用</th><th>操作</th>
      </tr></thead>
      <tbody>
        <tr class="row-hover border-t"><td class="px-4 py-3 font-medium">武穴建材集团</td><td><span class="text-emerald-600">正常</span></td><td>¥ 120,000</td><td>¥ 200,000</td><td>¥ 86,200</td>
          <td><a href="财务_客户账户_模拟充值.html" class="text-sky-700">模拟充值</a> · <a href="财务_客户账户_流水.html" class="text-sky-700">流水</a></td></tr>
        <tr class="row-hover border-t"><td class="px-4 py-3 font-medium">鄂东物流</td><td><span class="text-emerald-600">正常</span></td><td class="text-red-500">¥ 4,200</td><td>¥ 50,000</td><td>¥ 12,800</td>
          <td><a href="财务_客户账户_模拟充值.html" class="text-sky-700">模拟充值</a> · <a href="财务_客户账户_流水.html" class="text-sky-700">流水</a></td></tr>
      </tbody>
    </table>
  </div>
  <div class="p-4 rounded-2xl bg-amber-50 border border-amber-100 text-sm text-amber-800">鄂东物流余额偏低，委托 WT-20260810-008 处于拦截态，可模拟充值或由商务发起提权。</div>
"""))

write(PC / "财务_客户账户_模拟充值.html", pc_shell("模拟充值", "客户账户", """
  <div class="mb-4"><a href="财务_客户账户_page.html" class="text-sm text-slate-500"><i class="fa-solid fa-arrow-left mr-1"></i>返回账户</a></div>
  <div class="bg-white rounded-2xl border border-slate-100 p-6 max-w-lg">
    <h1 class="text-lg font-semibold mb-4">模拟充值</h1>
    <p class="text-sm text-slate-500 mb-4">演示环境专用，写入流水类型「模拟充值」，立即更新余额。</p>
    <label class="block text-sm mb-3">客户<input class="mt-1 w-full rounded-xl border px-3 py-2" value="鄂东物流" readonly /></label>
    <label class="block text-sm mb-3">金额（元）<input id="amt" class="mt-1 w-full rounded-xl border px-3 py-2" value="20000" /></label>
    <label class="block text-sm mb-4">备注<input class="mt-1 w-full rounded-xl border px-3 py-2" value="演示充值，解除拦截" /></label>
    <button onclick="toast('充值成功，余额已更新');setTimeout(()=>location.href='财务_客户账户_page.html',900)" class="btn-cta text-white px-4 py-2 rounded-xl text-sm active:scale-95">确认充值</button>
  </div>
  <div id="toast" class="fixed bottom-6 right-6 hidden bg-slate-900 text-white text-sm px-4 py-2.5 rounded-xl"></div>
""", "function toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.remove('hidden')}"))

write(PC / "财务_客户账户_流水.html", pc_shell("账户流水", "客户账户", """
  <div class="mb-4"><a href="财务_客户账户_page.html" class="text-sm text-slate-500"><i class="fa-solid fa-arrow-left mr-1"></i>返回账户</a></div>
  <div class="bg-white rounded-2xl border border-slate-100 overflow-hidden">
    <table class="w-full text-sm">
      <thead class="bg-slate-50 text-slate-500 text-left"><tr><th class="px-4 py-3">时间</th><th>类型</th><th>金额</th><th>关联单据</th><th>余额</th></tr></thead>
      <tbody>
        <tr class="row-hover border-t"><td class="px-4 py-3">2026-08-10 10:20</td><td>模拟充值</td><td class="text-emerald-600">+20,000</td><td>—</td><td>24,200</td></tr>
        <tr class="row-hover border-t"><td class="px-4 py-3">2026-08-10 09:00</td><td>预估占用</td><td class="text-amber-600">-12,800</td><td>WT-20260810-008</td><td>4,200</td></tr>
        <tr class="row-hover border-t"><td class="px-4 py-3">2026-08-09 16:40</td><td>计费扣款</td><td class="text-red-500">-32,600</td><td>JF-20260809-22</td><td>17,000</td></tr>
      </tbody>
    </table>
  </div>
"""))

write(PC / "生产_船舶排泊_page.html", pc_shell("船舶排泊", "船舶排泊", """
  <div class="flex justify-between mb-4"><div><h1 class="text-lg font-semibold">智能排泊</h1><p class="text-sm text-slate-500">泊位 1～6 · 靠泊确认后才允许派工（G2）</p></div>
  <button class="btn-cta text-white px-4 py-2 rounded-xl text-sm" onclick="toast('已保存排泊计划')">保存计划</button></div>
  <div class="grid grid-cols-6 gap-3 mb-6">
    """ + "".join(f'''
    <div class="bg-white rounded-2xl border border-slate-100 p-3 card-hover min-h-[140px]">
      <div class="text-xs text-slate-500 mb-2">泊位 {i}</div>
      <div class="text-sm font-medium">{ship}</div>
      <div class="text-xs text-slate-500 mt-1">{cargo}</div>
      <div class="mt-3 text-xs {stc}">{st}</div>
    </div>''' for i, ship, cargo, st, stc in [
        (1, "江海通 168", "散货·皮带", "作业中", "text-emerald-600"),
        (2, "皖江 9", "煤炭", "已靠泊", "text-sky-700"),
        (3, "空闲", "件杂", "可排", "text-slate-400"),
        (4, "华通 3", "木材", "预排 18:00", "text-amber-600"),
        (5, "空闲", "件杂", "可排", "text-slate-400"),
        (6, "新丝路", "集装箱", "作业中·无人集卡", "text-emerald-600"),
    ]) + """
  </div>
  <div class="bg-white rounded-2xl border border-slate-100 p-5">
    <h2 class="font-semibold mb-3">在港船舶</h2>
    <table class="w-full text-sm"><thead class="text-slate-500 text-left border-b"><tr><th class="py-2">船名</th><th>泊位</th><th>状态</th><th>操作</th></tr></thead>
    <tbody>
      <tr class="row-hover border-b border-slate-50"><td class="py-3">皖江 9</td><td>2</td><td>已靠泊</td><td><span class="text-slate-400">可派工</span></td></tr>
      <tr class="row-hover"><td class="py-3">华通 3</td><td>4</td><td>预报</td><td><button class="text-sky-700" onclick="toast('靠泊确认成功（G2）')">靠泊确认</button></td></tr>
    </tbody></table>
  </div>
  <div id="toast" class="fixed bottom-6 right-6 hidden bg-slate-900 text-white text-sm px-4 py-2.5 rounded-xl"></div>
""", "function toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.remove('hidden');setTimeout(()=>t.classList.add('hidden'),2000)}"))

write(PC / "生产_调度中心_page.html", pc_shell("调度中心", "调度中心", """
  <div class="flex justify-between mb-4">
    <div><h1 class="text-lg font-semibold">智能调度</h1><p class="text-sm text-slate-500">派工须委托已过 G1；船作业须已靠泊</p></div>
    <button class="btn-cta text-white px-4 py-2 rounded-xl text-sm" onclick="document.getElementById('pg').classList.remove('hidden')">新建派工</button>
  </div>
  <div class="grid grid-cols-4 gap-3 mb-4">
    <div class="bg-white rounded-2xl p-4 border card-hover"><div class="text-xs text-slate-500">待派工</div><div class="text-xl font-semibold">18</div></div>
    <div class="bg-white rounded-2xl p-4 border card-hover"><div class="text-xs text-slate-500">执行中</div><div class="text-xl font-semibold">11</div></div>
    <div class="bg-white rounded-2xl p-4 border card-hover"><div class="text-xs text-slate-500">无人集卡任务</div><div class="text-xl font-semibold">3</div></div>
    <div class="bg-white rounded-2xl p-4 border card-hover"><div class="text-xs text-slate-500">待完工确认</div><div class="text-xl font-semibold">5</div></div>
  </div>
  <div class="bg-white rounded-2xl border overflow-hidden">
    <table class="w-full text-sm">
      <thead class="bg-slate-50 text-slate-500 text-left"><tr><th class="px-4 py-3">派工单</th><th>委托</th><th>作业段</th><th>资源</th><th>状态</th><th>操作</th></tr></thead>
      <tbody>
        <tr class="row-hover border-t"><td class="px-4 py-3 font-medium">PG-0821</td><td>WT-003</td><td>卸船入库</td><td>门机2+班组A</td><td class="text-sky-700">执行中</td><td><button class="text-emerald-600" onclick="toast('调度确认完工，已触发计费事件')">确认完工</button></td></tr>
        <tr class="row-hover border-t"><td class="px-4 py-3 font-medium">PG-0825</td><td>WT-003</td><td>装火车</td><td>铁路线1</td><td class="text-amber-600">待下发</td><td><button class="text-sky-700" onclick="toast('派工已下发')">下发</button></td></tr>
        <tr class="row-hover border-t"><td class="px-4 py-3 font-medium">UC-011</td><td>箱任务</td><td>场→船</td><td>无人集卡 #2</td><td class="text-emerald-600">路径中</td><td><button class="text-slate-500" onclick="toast('已降级为有人集卡任务')">故障降级</button></td></tr>
        <tr class="row-hover border-t"><td class="px-4 py-3 font-medium">PG-0830</td><td>预报船</td><td>卸船</td><td>—</td><td class="text-red-500">拦截</td><td><span class="text-xs text-slate-400">未靠泊不可派工</span></td></tr>
      </tbody>
    </table>
  </div>
  <div id="pg" class="hidden fixed inset-0 modal-backdrop z-50 flex items-center justify-center p-4">
    <div class="bg-white rounded-2xl w-full max-w-md p-6 fade-in shadow-[0_12px_40px_rgba(0,0,0,0.12)]">
      <h3 class="font-semibold mb-3">新建派工</h3>
      <select class="w-full rounded-xl border px-3 py-2 text-sm mb-3"><option>WT-20260810-003 / 装火车</option></select>
      <select class="w-full rounded-xl border px-3 py-2 text-sm mb-4"><option>铁路线1 + 班组B</option></select>
      <div class="flex justify-end gap-2">
        <button onclick="document.getElementById('pg').classList.add('hidden')" class="px-4 py-2 rounded-xl border text-sm">取消</button>
        <button onclick="document.getElementById('pg').classList.add('hidden');toast('派工单已创建')" class="btn-cta text-white px-4 py-2 rounded-xl text-sm">创建</button>
      </div>
    </div>
  </div>
  <div id="toast" class="fixed bottom-6 right-6 hidden bg-slate-900 text-white text-sm px-4 py-2.5 rounded-xl"></div>
""", "function toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.remove('hidden');setTimeout(()=>t.classList.add('hidden'),2000)}"))

write(PC / "生产_电子库场图_page.html", pc_shell("电子库场图", "电子库场图", """
  <div class="flex items-center justify-between mb-4">
    <div><h1 class="text-lg font-semibold">电子库场图 · 三场区</h1><p class="text-sm text-slate-500">散货 / 件杂 / 集装箱独立视图 · 默认禁止跨场倒运</p></div>
    <div class="flex gap-2 text-sm">
      <button class="tabBtn px-3 py-1.5 rounded-xl bg-slate-800 text-white" data-t="bulk">散货堆场</button>
      <button class="tabBtn px-3 py-1.5 rounded-xl border" data-t="gen">件杂堆场</button>
      <button class="tabBtn px-3 py-1.5 rounded-xl border" data-t="ctn">集装箱堆场</button>
    </div>
  </div>
  <div id="yard" class="bg-white rounded-2xl border p-5 min-h-[420px]">
    <div class="grid grid-cols-5 gap-3" id="yardGrid"></div>
    <p class="text-xs text-slate-500 mt-4" id="yardTip">当前：散货堆场（泊位1、2）· 拖拽演示请点击堆位查看</p>
  </div>
""", """
const data={
 bulk:[['A1','实占','煤炭 820t'],['A2','实占','煤炭 640t'],['A3','预占','计划入库'],['A4','空闲','—'],['A5','锁定','维保'],['B1','实占','矿石 500t'],['B2','待出库','提运中'],['B3','空闲','—'],['B4','空闲','—'],['B5','实占','皮带接料']],
 gen:[['C1','实占','木材票01'],['C2','实占','钢材'],['C3','空闲','—'],['C4','预占','件杂入库'],['C5','空闲','—']],
 ctn:[['R1C1','重箱','20GP'],['R1C2','空箱','40HQ'],['R1C3','空闲','无人集卡通道'],['R2C1','重箱','40GP'],['R2C2','预占','待落箱']]
};
const tip={bulk:'散货堆场（泊位1、2）',gen:'件杂堆场（泊位3～5）',ctn:'集装箱堆场（泊位6·含无人集卡图层）'};
function render(t){
  const g=document.getElementById('yardGrid');
  g.innerHTML=(data[t]||data.bulk).map(([c,s,d])=>{
    const color=s==='实占'?'bg-sky-50 border-sky-200':s==='预占'?'bg-amber-50 border-amber-200':s==='锁定'?'bg-slate-100 border-slate-300':s==='待出库'?'bg-violet-50 border-violet-200':'bg-white border-slate-200';
    return `<button class="text-left p-3 rounded-2xl border ${color} card-hover" onclick="alert('${c} · ${s} · ${d}')"><div class="text-xs text-slate-500">${c}</div><div class="font-medium text-sm mt-1">${s}</div><div class="text-xs text-slate-500 mt-1">${d}</div></button>`;
  }).join('');
  document.getElementById('yardTip').textContent='当前：'+tip[t];
}
document.querySelectorAll('.tabBtn').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.tabBtn').forEach(x=>{x.className='tabBtn px-3 py-1.5 rounded-xl border'});
  b.className='tabBtn px-3 py-1.5 rounded-xl bg-slate-800 text-white';
  render(b.dataset.t);
}));
render('bulk');
"""))

write(PC / "生产_理货中心_page.html", pc_shell("理货中心", "理货中心", """
  <div class="flex justify-between mb-4"><div><h1 class="text-lg font-semibold">智能理货</h1><p class="text-sm text-slate-500">船/车/铁路任务 · 三量比对 · 未确认不计费</p></div></div>
  <div class="bg-white rounded-2xl border overflow-hidden mb-4">
    <table class="w-full text-sm">
      <thead class="bg-slate-50 text-slate-500 text-left"><tr><th class="px-4 py-3">任务</th><th>类型</th><th>计划量</th><th>理货量</th><th>计量</th><th>比对</th><th>操作</th></tr></thead>
      <tbody>
        <tr class="row-hover border-t"><td class="px-4 py-3 font-medium">LH-771</td><td>卸船</td><td>3500t</td><td>3488t</td><td>皮带 3492t</td><td class="text-emerald-600">正常</td><td><button class="text-sky-700" onclick="toast('理货已确认')">确认</button></td></tr>
        <tr class="row-hover border-t"><td class="px-4 py-3 font-medium">LH-780</td><td>装火车</td><td>1200t</td><td>1180t</td><td>衡器 1210t</td><td class="text-amber-600">超差</td><td><button class="text-amber-600" onclick="toast('已提交超差确认，通过后可计费')">处理超差</button></td></tr>
        <tr class="row-hover border-t"><td class="px-4 py-3 font-medium">LH-790</td><td>木材AI</td><td>800件</td><td>待复核</td><td>—</td><td class="text-slate-500">AI 92%</td><td><button class="text-sky-700" onclick="toast('人工复核通过，写入理货单')">人工确认</button></td></tr>
      </tbody>
    </table>
  </div>
  <div id="toast" class="fixed bottom-6 right-6 hidden bg-slate-900 text-white text-sm px-4 py-2.5 rounded-xl"></div>
""", "function toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.remove('hidden');setTimeout(()=>t.classList.add('hidden'),2000)}"))

write(PC / "生产_闸口计量_page.html", pc_shell("闸口计量", "闸口计量", """
  <div class="grid grid-cols-2 gap-4">
    <div class="bg-white rounded-2xl border p-5">
      <h2 class="font-semibold mb-3">闸口通行（模拟识别）</h2>
      <table class="w-full text-sm"><thead class="text-slate-500 text-left border-b"><tr><th class="py-2">车牌</th><th>方向</th><th>校验</th><th>结果</th></tr></thead>
      <tbody>
        <tr class="row-hover border-b border-slate-50"><td class="py-3">鄂A·D8821</td><td>进</td><td>预约+委托</td><td class="text-emerald-600">抬杆</td></tr>
        <tr class="row-hover border-b border-slate-50"><td class="py-3">鄂E·11902</td><td>出</td><td>未还卡</td><td class="text-red-500">拦截</td></tr>
        <tr class="row-hover"><td class="py-3">无法识别</td><td>进</td><td>—</td><td><button class="text-sky-700" onclick="toast('已手持验放并留痕')">人工验放</button></td></tr>
      </tbody></table>
    </div>
    <div class="bg-white rounded-2xl border p-5">
      <h2 class="font-semibold mb-3">计量（磅单 / 皮带班报）</h2>
      <table class="w-full text-sm"><thead class="text-slate-500 text-left border-b"><tr><th class="py-2">单号</th><th>类型</th><th>净重</th><th>关联</th></tr></thead>
      <tbody>
        <tr class="row-hover border-b border-slate-50"><td class="py-3">BD-9921</td><td>地磅</td><td>32.6t</td><td>提运</td></tr>
        <tr class="row-hover"><td class="py-3">PD-0810-B</td><td>皮带班报</td><td>3492t</td><td>卸船</td></tr>
      </tbody></table>
      <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80" alt="仓储计量" class="mt-4 rounded-2xl w-full h-32 object-cover" />
    </div>
  </div>
  <div id="toast" class="fixed bottom-6 right-6 hidden bg-slate-900 text-white text-sm px-4 py-2.5 rounded-xl"></div>
""", "function toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.remove('hidden');setTimeout(()=>t.classList.add('hidden'),2000)}"))

write(PC / "生产_铁路作业_page.html", pc_shell("铁路作业", "铁路作业", """
  <div class="mb-4"><h1 class="text-lg font-semibold">铁路作业</h1><p class="text-sm text-slate-500">铁路接堆场、不接泊位 · 现车数据来自模拟台</p></div>
  <div class="grid grid-cols-3 gap-4 mb-4">
    <div class="bg-white rounded-2xl border p-4 card-hover"><div class="text-xs text-slate-500">今日车次</div><div class="text-xl font-semibold">6</div></div>
    <div class="bg-white rounded-2xl border p-4 card-hover"><div class="text-xs text-slate-500">装车完毕待计费</div><div class="text-xl font-semibold">2</div></div>
    <div class="bg-white rounded-2xl border p-4 card-hover"><div class="text-xs text-slate-500">交接单 DOC-11</div><div class="text-xl font-semibold">4</div></div>
  </div>
  <div class="bg-white rounded-2xl border overflow-hidden">
    <table class="w-full text-sm">
      <thead class="bg-slate-50 text-slate-500 text-left"><tr><th class="px-4 py-3">车次</th><th>股道</th><th>货种</th><th>现车</th><th>状态</th><th>操作</th></tr></thead>
      <tbody>
        <tr class="row-hover border-t"><td class="px-4 py-3 font-medium">45012</td><td>线1</td><td>煤炭</td><td>28 车</td><td>装车中</td><td><button class="text-emerald-600" onclick="toast('装车完毕，已生成交接单并触发铁路费')">装车完毕</button></td></tr>
        <tr class="row-hover border-t"><td class="px-4 py-3 font-medium">45018</td><td>线2</td><td>矿石</td><td>16 车</td><td>待对货</td><td><button class="text-sky-700" onclick="toast('已打开 DOC-11 预览')">交接单</button></td></tr>
      </tbody>
    </table>
  </div>
  <div id="toast" class="fixed bottom-6 right-6 hidden bg-slate-900 text-white text-sm px-4 py-2.5 rounded-xl"></div>
""", "function toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.remove('hidden');setTimeout(()=>t.classList.add('hidden'),2000)}"))

write(PC / "结算_计费中心_page.html", pc_shell("计费结算", "计费结算", """
  <div class="flex gap-2 mb-4 text-sm" id="tabs">
    <button class="px-3 py-1.5 rounded-xl bg-slate-800 text-white" data-p="bill">计费单</button>
    <button class="px-3 py-1.5 rounded-xl border" data-p="dz">对账单</button>
    <button class="px-3 py-1.5 rounded-xl border" data-p="js">结算开票</button>
  </div>
  <div id="bill" class="panel bg-white rounded-2xl border overflow-hidden">
    <table class="w-full text-sm"><thead class="bg-slate-50 text-slate-500 text-left"><tr><th class="px-4 py-3">计费单</th><th>费目</th><th>金额</th><th>触发</th><th>状态</th><th>操作</th></tr></thead>
    <tbody>
      <tr class="row-hover border-t"><td class="px-4 py-3">JF-0810-01</td><td>装卸费</td><td>¥ 42,000</td><td>调度完工</td><td>待审核</td><td><button class="text-sky-700" onclick="toast('计费单已审核')">审核</button></td></tr>
      <tr class="row-hover border-t"><td class="px-4 py-3">JF-0810-02</td><td>铁路费</td><td>¥ 18,600</td><td>装车完毕</td><td>待审核</td><td><button class="text-sky-700" onclick="toast('计费单已审核')">审核</button></td></tr>
      <tr class="row-hover border-t"><td class="px-4 py-3">JF-0810-03</td><td>堆存费</td><td>¥ 3,200</td><td>堆位实占</td><td>已审核</td><td><span class="text-slate-400">—</span></td></tr>
    </tbody></table>
  </div>
  <div id="dz" class="panel hidden bg-white rounded-2xl border p-5 text-sm">
    <div class="flex justify-between items-center mb-3"><div class="font-medium">DZ-0810-建材</div><button class="btn-cta text-white px-3 py-1.5 rounded-xl text-sm" onclick="toast('对账已确认，可生成结算单')">货主确认（模拟）</button></div>
    <p class="text-slate-500">含计费单 3 张，合计 ¥ 63,800 · 差异无</p>
  </div>
  <div id="js" class="panel hidden bg-white rounded-2xl border p-5 text-sm space-y-3">
    <div class="flex justify-between p-3 rounded-xl bg-slate-50"><span>结算单 JS-0810-09</span><span class="font-semibold">¥ 63,800</span></div>
    <button class="btn-cta text-white px-4 py-2 rounded-xl text-sm" onclick="toast('已开具电子发票（模拟税控号 INV-模拟-8891）')">开票</button>
    <button class="px-4 py-2 rounded-xl border text-sm" onclick="toast('收款核销成功，已写账户流水')">收付款核销</button>
  </div>
  <div id="toast" class="fixed bottom-6 right-6 hidden bg-slate-900 text-white text-sm px-4 py-2.5 rounded-xl"></div>
""", """
function toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.remove('hidden');setTimeout(()=>t.classList.add('hidden'),2200)}
document.querySelectorAll('#tabs button').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('#tabs button').forEach(x=>x.className='px-3 py-1.5 rounded-xl border');
  b.className='px-3 py-1.5 rounded-xl bg-slate-800 text-white';
  document.querySelectorAll('.panel').forEach(p=>p.classList.add('hidden'));
  document.getElementById(b.dataset.p).classList.remove('hidden');
}));
"""))

write(PC / "门户_办单中心_page.html", pc_shell("客户门户 · 办单", "客户门户", """
  <div class="mb-4"><h1 class="text-lg font-semibold">客户门户 · 办单中心</h1><p class="text-sm text-slate-500">外部货主视角（PC 预览）；移动端见独立 App 货主端</p></div>
  <div class="grid grid-cols-4 gap-4 mb-6">
    """ + "".join(f'<a href="#" class="card-hover bg-white rounded-2xl border p-5 block" onclick="toast(\'已打开{n}表单\');return false;"><div class="font-medium mb-1">{n}</div><div class="text-xs text-slate-500">{d}</div></a>' for n,d in [
        ("装卸船办单","装/卸船委托"),("集疏港办单","集港/疏港"),("水铁联运办单","船→场→铁"),("铁水联运办单","铁→场→船")
    ]) + """
  </div>
  <div class="bg-white rounded-2xl border p-5">
    <h2 class="font-semibold mb-3">我的委托</h2>
    <table class="w-full text-sm"><thead class="text-slate-500 text-left border-b"><tr><th class="py-2">委托号</th><th>类型</th><th>状态</th></tr></thead>
    <tbody>
      <tr class="row-hover border-b border-slate-50"><td class="py-3">WT-20260810-003</td><td>水铁联运</td><td class="text-emerald-600">已生效</td></tr>
      <tr class="row-hover"><td class="py-3">WT-20260810-011</td><td>装卸船</td><td class="text-amber-600">待审核</td></tr>
    </tbody></table>
  </div>
  <div id="toast" class="fixed bottom-6 right-6 hidden bg-slate-900 text-white text-sm px-4 py-2.5 rounded-xl"></div>
""", "function toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.remove('hidden');setTimeout(()=>t.classList.add('hidden'),1800)}"))

print("PC pages done")
