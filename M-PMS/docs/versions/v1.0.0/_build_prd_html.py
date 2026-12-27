# -*- coding: utf-8 -*-
"""将 prd.md 转为可读 HTML：UTF-8、左侧目录、正文居中、Mermaid 支持。"""
from __future__ import annotations
import html
import re
from pathlib import Path

MD_PATH = Path(r"h:\产品\M-PMS\docs\versions\v1.0.0\prd.md")
HTML_PATH = Path(r"h:\产品\M-PMS\docs\versions\v1.0.0\prd.html")


def slugify(text: str) -> str:
    t = re.sub(r"\s+", "-", text.strip())
    t = re.sub(r"[^\w\u4e00-\u9fff\-]", "", t)
    return t.lower() or "sec"


def md_inline(s: str) -> str:
    s = html.escape(s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"`([^`]+)`", r"<code>\1</code>", s)
    s = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", r'<a href="\2">\1</a>', s)
    return s


def convert(md: str) -> tuple[str, list[tuple[int, str, str]]]:
    lines = md.replace("\r\n", "\n").replace("\r", "\n").split("\n")
    out: list[str] = []
    toc: list[tuple[int, str, str]] = []
    i = 0
    in_code = False
    code_lang = ""
    code_buf: list[str] = []
    in_table = False
    table_rows: list[list[str]] = []

    def flush_table():
        nonlocal in_table, table_rows
        if not table_rows:
            return
        head = table_rows[0]
        body = table_rows[1:]
        # skip separator row
        if body and all(re.match(r"^:?-+:?$", c.strip()) for c in body[0]):
            body = body[1:]
        html_rows = ["<thead><tr>" + "".join(f"<th>{md_inline(c.strip())}</th>" for c in head) + "</tr></thead>"]
        html_rows.append("<tbody>")
        for r in body:
            html_rows.append("<tr>" + "".join(f"<td>{md_inline(c.strip())}</td>" for c in r) + "</tr>")
        html_rows.append("</tbody>")
        out.append('<div class="table-wrap"><table>' + "".join(html_rows) + "</table></div>")
        table_rows = []
        in_table = False

    while i < len(lines):
        line = lines[i]

        if line.startswith("```"):
            if not in_code:
                if in_table:
                    flush_table()
                in_code = True
                code_lang = line[3:].strip()
                code_buf = []
            else:
                code = "\n".join(code_buf)
                if code_lang == "mermaid":
                    out.append(f'<div class="mermaid">{html.escape(code)}</div>')
                else:
                    out.append(f'<pre><code class="lang-{html.escape(code_lang)}">{html.escape(code)}</code></pre>')
                in_code = False
                code_lang = ""
                code_buf = []
            i += 1
            continue

        if in_code:
            code_buf.append(line)
            i += 1
            continue

        if "|" in line and line.strip().startswith("|"):
            cells = [c for c in line.strip().strip("|").split("|")]
            if not in_table:
                in_table = True
                table_rows = []
            table_rows.append(cells)
            i += 1
            continue
        elif in_table:
            flush_table()

        m = re.match(r"^(#{1,4})\s+(.+)$", line)
        if m:
            level = len(m.group(1))
            title = m.group(2).strip()
            sid = slugify(title)
            # avoid duplicate ids
            n = 1
            base = sid
            existing = {t[2] for t in toc}
            while sid in existing:
                n += 1
                sid = f"{base}-{n}"
            if level <= 3:
                toc.append((level, title, sid))
            tag = f"h{level}"
            out.append(f'<{tag} id="{sid}">{md_inline(title)}</{tag}>')
            i += 1
            continue

        if line.strip() == "---":
            out.append("<hr />")
            i += 1
            continue

        if re.match(r"^>\s?", line):
            text = re.sub(r"^>\s?", "", line)
            out.append(f'<blockquote>{md_inline(text)}</blockquote>')
            i += 1
            continue

        if re.match(r"^[-*]\s+", line):
            items = []
            while i < len(lines) and re.match(r"^[-*]\s+", lines[i]):
                items.append("<li>" + md_inline(re.sub(r"^[-*]\s+", "", lines[i])) + "</li>")
                i += 1
            out.append("<ul>" + "".join(items) + "</ul>")
            continue

        if re.match(r"^\d+\.\s+", line):
            items = []
            while i < len(lines) and re.match(r"^\d+\.\s+", lines[i]):
                items.append("<li>" + md_inline(re.sub(r"^\d+\.\s+", "", lines[i])) + "</li>")
                i += 1
            out.append("<ol>" + "".join(items) + "</ol>")
            continue

        if not line.strip():
            i += 1
            continue

        # paragraph (merge consecutive)
        paras = [line]
        i += 1
        while i < len(lines) and lines[i].strip() and not lines[i].startswith("#") and not lines[i].startswith("```") and not lines[i].startswith("|") and not lines[i].startswith(">") and not re.match(r"^[-*]\s+", lines[i]) and not re.match(r"^\d+\.\s+", lines[i]) and lines[i].strip() != "---":
            paras.append(lines[i])
            i += 1
        out.append("<p>" + "<br />".join(md_inline(p) for p in paras) + "</p>")

    if in_table:
        flush_table()
    if in_code:
        out.append("<pre><code>" + html.escape("\n".join(code_buf)) + "</code></pre>")

    return "\n".join(out), toc


def main():
    # ensure md has UTF-8 BOM for Windows Notepad
    text = MD_PATH.read_text(encoding="utf-8")
    MD_PATH.write_text(text, encoding="utf-8-sig")

    body, toc = convert(text)
    toc_html = []
    for level, title, sid in toc:
        if level == 1:
            continue
        cls = "toc-h2" if level == 2 else "toc-h3"
        toc_html.append(f'<a class="{cls}" href="#{html.escape(sid)}">{html.escape(title)}</a>')

    page = f"""<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>武穴港智慧码头 PRD v1.0.0</title>
  <script src="https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.min.js"></script>
  <style>
    :root {{
      --bg: #f8fafc;
      --panel: #ffffff;
      --text: #0f172a;
      --muted: #64748b;
      --border: #e2e8f0;
      --accent: #334155;
      --sidebar-w: 260px;
    }}
    * {{ box-sizing: border-box; }}
    html {{ scroll-behavior: smooth; }}
    body {{
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.7;
      font-size: 15px;
    }}
    .layout {{
      display: flex;
      min-height: 100vh;
    }}
    .sidebar {{
      position: fixed;
      left: 0; top: 0; bottom: 0;
      width: var(--sidebar-w);
      background: #1e293b;
      color: #e2e8f0;
      overflow-y: auto;
      padding: 20px 14px 40px;
      z-index: 20;
    }}
    .sidebar h2 {{
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 0.04em;
      color: #94a3b8;
      margin: 0 0 12px 8px;
      text-transform: none;
    }}
    .sidebar a {{
      display: block;
      color: #cbd5e1;
      text-decoration: none;
      padding: 6px 10px;
      border-radius: 8px;
      font-size: 13px;
      line-height: 1.4;
    }}
    .sidebar a:hover {{ background: rgba(255,255,255,0.08); color: #fff; }}
    .sidebar .toc-h3 {{ padding-left: 20px; font-size: 12px; color: #94a3b8; }}
    .main {{
      margin-left: var(--sidebar-w);
      flex: 1;
      padding: 32px 24px 80px;
    }}
    .article {{
      max-width: 940px;
      margin: 0 auto;
      background: var(--panel);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 40px 48px;
      box-shadow: 0 4px 12px rgba(15, 23, 42, 0.04);
    }}
    .meta {{
      font-size: 13px;
      color: var(--muted);
      margin-bottom: 24px;
      padding-bottom: 16px;
      border-bottom: 1px solid var(--border);
    }}
    h1 {{ font-size: 1.75rem; margin: 0 0 16px; line-height: 1.35; }}
    h2 {{ font-size: 1.35rem; margin: 40px 0 14px; padding-top: 8px; border-top: 1px solid var(--border); }}
    h3 {{ font-size: 1.1rem; margin: 28px 0 10px; color: #1e293b; }}
    h4 {{ font-size: 1rem; margin: 20px 0 8px; color: #334155; }}
    p {{ margin: 10px 0; }}
    ul, ol {{ margin: 10px 0; padding-left: 1.4em; }}
    li {{ margin: 4px 0; }}
    hr {{ border: none; border-top: 1px solid var(--border); margin: 28px 0; }}
    blockquote {{
      margin: 14px 0;
      padding: 10px 14px;
      background: #f1f5f9;
      border-left: 3px solid #94a3b8;
      color: #334155;
      border-radius: 0 8px 8px 0;
    }}
    code {{
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 0.88em;
      background: #f1f5f9;
      padding: 1px 6px;
      border-radius: 4px;
    }}
    pre {{
      background: #0f172a;
      color: #e2e8f0;
      padding: 14px 16px;
      border-radius: 12px;
      overflow-x: auto;
      font-size: 13px;
    }}
    pre code {{ background: transparent; color: inherit; padding: 0; }}
    .table-wrap {{ overflow-x: auto; margin: 14px 0 20px; border: 1px solid var(--border); border-radius: 12px; }}
    table {{ width: 100%; border-collapse: collapse; font-size: 14px; }}
    th, td {{ border-bottom: 1px solid var(--border); padding: 10px 12px; text-align: left; vertical-align: top; }}
    th {{ background: #f8fafc; color: #334155; font-weight: 600; white-space: nowrap; }}
    tr:last-child td {{ border-bottom: none; }}
    .mermaid {{
      background: #f8fafc;
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 16px;
      margin: 16px 0;
      overflow-x: auto;
    }}
    a {{ color: #0369a1; }}
    @media (max-width: 960px) {{
      .sidebar {{ position: static; width: 100%; height: auto; max-height: 240px; }}
      .main {{ margin-left: 0; padding: 16px; }}
      .layout {{ flex-direction: column; }}
      .article {{ padding: 24px 18px; border-radius: 12px; }}
    }}
  </style>
</head>
<body>
  <div class="layout">
    <nav class="sidebar" aria-label="目录">
      <h2>PRD 目录 · v1.0.0</h2>
      {''.join(toc_html)}
    </nav>
    <main class="main">
      <article class="article">
        <div class="meta">武穴港铁水联运智慧码头 · 产品需求说明书 · 版本 v1.0.0 · 2026-08-07 · 模拟系统</div>
        {body}
      </article>
    </main>
  </div>
  <script>
    mermaid.initialize({{ startOnLoad: true, theme: "neutral", securityLevel: "loose" }});
  </script>
</body>
</html>
"""
    HTML_PATH.write_text(page, encoding="utf-8")
    print("wrote", HTML_PATH, "bytes", HTML_PATH.stat().st_size)
    print("toc entries", len(toc))


if __name__ == "__main__":
    main()
