# -*- coding: utf-8 -*-
"""PC 侧栏 HTML 渲染（与 _menu_config 配套）。"""
from __future__ import annotations

import html as html_lib

from _menu_config import (
    PINNED,
    build_menu_entries,
    existing_files,
    parse_prd,
    pick_active_group,
    resolve_active_file,
)

MENU_EXTRA_CSS = """
.menu-group-btn{width:100%;display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:12px;font-size:13px;color:#e2e8f0;transition:background .15s}
.menu-group-btn:hover{background:rgba(255,255,255,.06)}
.menu-group-btn .chev{transition:transform .2s;font-size:10px;color:#64748b;margin-left:auto}
.menu-group.collapsed .menu-group-body{display:none}
.menu-group.collapsed .chev{transform:rotate(-90deg)}
.menu-group-body{padding:2px 0 6px 4px}
.sidebar-link{display:flex;align-items:center;gap:8px;padding:7px 10px 7px 14px;border-radius:12px;font-size:13px;color:#cbd5e1;transition:all .15s;border-left:2px solid transparent;text-decoration:none}
.sidebar-link:hover{background:rgba(255,255,255,.08);color:#fff}
.sidebar-link.active{background:rgba(255,255,255,.12);color:#fff;border-left-color:rgba(255,255,255,.55)}
.sidebar-link .dot{width:4px;height:4px;border-radius:9999px;background:#64748b;flex-shrink:0}
.sidebar-link.active .dot{background:#f8fafc}
.menu-pinned .sidebar-link{padding-left:10px;border-left-width:2px}
.menu-search{width:100%;padding:8px 10px 8px 32px;border-radius:12px;border:1px solid rgba(255,255,255,.08);background:rgba(15,23,42,.35);color:#e2e8f0;font-size:12px}
.menu-search::placeholder{color:#64748b}
.menu-search:focus{outline:none;border-color:rgba(255,255,255,.2)}
"""

MENU_JS = """
function initSidebarMenu(){
  const root=document.getElementById('appSidebar');
  if(!root)return;
  root.querySelectorAll('.menu-group-btn').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const g=btn.closest('.menu-group');
      if(g)g.classList.toggle('collapsed');
    });
  });
  const search=document.getElementById('menuSearch');
  if(search){
    search.addEventListener('input',()=>{
      const q=search.value.trim().toLowerCase();
      root.querySelectorAll('.menu-group').forEach(g=>{
        let any=false;
        g.querySelectorAll('.sidebar-link').forEach(a=>{
          const hit=!q||a.textContent.toLowerCase().includes(q)||(a.dataset.keywords||'').includes(q);
          a.style.display=hit?'':'none';
          if(hit)any=true;
        });
        g.style.display=any||!q?'':'none';
        if(q&&any)g.classList.remove('collapsed');
      });
      root.querySelectorAll('.menu-pinned .sidebar-link').forEach(a=>{
        const hit=!q||a.textContent.toLowerCase().includes(q);
        a.style.display=hit?'':'none';
      });
    });
  }
}
document.addEventListener('DOMContentLoaded',initSidebarMenu);
"""


def esc(s):
    return html_lib.escape(s or "")


def build_aside(active_file: str, entries, open_group: str) -> str:
    pinned_html = []
    for label, href, icon in PINNED:
        act = "active" if href == active_file else ""
        pinned_html.append(
            f'<a href="{esc(href)}" class="sidebar-link {act}" title="{esc(label)}">'
            f'<i class="fa-solid {icon} w-4 text-center text-slate-400 text-xs"></i>'
            f'<span>{esc(label)}</span></a>'
        )

    groups_html = []
    for l1_no, title, icon, children in entries:
        collapsed = "collapsed" if open_group == "pinned" or (open_group and l1_no != open_group) else ""
        links = []
        for label, href, fid in children:
            act = "active" if href == active_file else ""
            kw = f"{title} {label} {fid}".lower()
            links.append(
                f'<a href="{esc(href)}" class="sidebar-link {act}" title="{esc(label)}" data-keywords="{esc(kw)}">'
                f'<span class="dot"></span><span class="truncate">{esc(label)}</span></a>'
            )
        groups_html.append(
            f'<div class="menu-group {collapsed}" data-group="{esc(l1_no)}">'
            f'<button type="button" class="menu-group-btn" aria-expanded="{l1_no == open_group}">'
            f'<i class="fa-solid {icon} w-4 text-center text-slate-400 text-xs"></i>'
            f'<span class="truncate font-medium">{esc(title)}</span>'
            f'<i class="fa-solid fa-chevron-down chev"></i></button>'
            f'<div class="menu-group-body">{"".join(links)}</div></div>'
        )

    return f"""
  <aside id="appSidebar" class="w-[272px] shrink-0 bg-slate-800 text-white flex flex-col fixed inset-y-0 left-0 z-30 border-r border-white/5">
    <div class="px-4 py-5 border-b border-white/10">
      <div class="text-[11px] text-slate-400 tracking-wide">武穴港铁水联运智慧码头</div>
      <div class="font-semibold text-[15px] tracking-tight mt-0.5">生产管理平台</div>
      <div class="text-[11px] text-slate-500 mt-1">模拟系统 · v1.0.0</div>
    </div>
    <div class="px-3 py-3 border-b border-white/5">
      <div class="relative">
        <i class="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-xs"></i>
        <input id="menuSearch" class="menu-search" type="search" placeholder="搜索菜单功能" autocomplete="off" />
      </div>
    </div>
    <nav class="flex-1 overflow-y-auto py-2 px-2">
      <div class="menu-pinned space-y-0.5 mb-2 pb-2 border-b border-white/5">{"".join(pinned_html)}</div>
      <div class="menu-groups space-y-1">{"".join(groups_html)}</div>
    </nav>
    <div class="px-4 py-3 border-t border-white/10 text-[11px] text-slate-500">演示账号 · 数据已预制</div>
  </aside>"""


def build_header(page_title: str) -> str:
    return f"""
    <header class="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-20">
      <div class="flex items-center gap-3 min-w-0">
        <span class="text-sm font-semibold text-slate-900 truncate">{esc(page_title)}</span>
        <span class="text-slate-300 hidden sm:inline">|</span>
        <span class="text-xs text-slate-500 hidden sm:inline truncate">港内业务操作台</span>
      </div>
      <div class="text-xs text-slate-500 shrink-0">演示环境</div>
    </header>"""


def render_pc_page(page_title: str, active_file: str, content: str, base_style: str, cdn: str) -> str:
    items = parse_prd()
    files = existing_files()
    entries = build_menu_entries(items, files)
    menu_active = resolve_active_file(active_file)
    open_g = pick_active_group(entries, menu_active)
    aside = build_aside(menu_active, entries, open_g)
    header = build_header(page_title)
    style = base_style.replace("</style>", MENU_EXTRA_CSS + "</style>", 1)
    return f"""<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
{cdn}
<title>{esc(page_title)} · PC v1.0.0</title>
{style}
</head>
<body class="bg-slate-50 text-slate-800">
<div class="flex min-h-screen">
{aside}
  <div class="flex-1 ml-[272px] min-h-screen flex flex-col">
{header}
    <main class="flex-1 p-6"><div class="max-w-7xl mx-auto">{content}</div></main>
  </div>
</div>
<script>
function toast(m){{let t=document.getElementById('toast');if(!t){{t=document.createElement('div');t.id='toast';t.className='fixed bottom-6 right-6 bg-slate-900 text-white text-sm px-4 py-2.5 rounded-xl z-50';document.body.appendChild(t)}}t.textContent=m;t.style.display='block';setTimeout(()=>t.style.display='none',2200)}}
</script>
<script>{MENU_JS}</script>
</body>
</html>
"""
