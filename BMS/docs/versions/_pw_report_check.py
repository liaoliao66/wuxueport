# -*- coding: utf-8 -*-
"""Load work report page in headless Chromium and capture console + table rows."""
from pathlib import Path
import json

try:
    from playwright.sync_api import sync_playwright
except ImportError:
    import subprocess
    subprocess.check_call(["pip", "install", "playwright", "-q"])
    subprocess.check_call(["playwright", "install", "chromium"])
    from playwright.sync_api import sync_playwright

html = Path(r"c:\Users\user\Desktop\存档\产品\BMS\prototype\versions\v1.0.0\pages\经营台账_工作汇报_page.html").resolve().as_uri()
out = Path(r"c:\Users\user\Desktop\存档\产品\BMS\_tmp_pw_report.json")

logs = []
with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()
    page.on("console", lambda m: logs.append({"type": m.type, "text": m.text}))
    page.on("pageerror", lambda e: logs.append({"type": "pageerror", "text": str(e)}))
    page.goto(html, wait_until="domcontentloaded")
    page.wait_for_timeout(800)
    result = page.evaluate(
        """() => ({
          goalsRows: document.querySelectorAll('#goalsBody tr').length,
          goalsHtml: (document.getElementById('goalsBody')||{}).innerHTML?.slice(0,200) || null,
          hasGoalsBody: !!document.getElementById('goalsBody'),
          hasSwitch: typeof switchSection,
          hasRender: typeof renderTables,
          hasBMS: typeof window.BMS,
          sectionGoalsHidden: document.getElementById('section-goals')?.classList.contains('hidden'),
        })"""
    )
    # click plans tab
    page.click('button[data-section="plans"]')
    page.wait_for_timeout(200)
    after = page.evaluate(
        """() => ({
          plansHidden: document.getElementById('section-plans')?.classList.contains('hidden'),
          plansRows: document.querySelectorAll('#plansBody tr').length,
          goalsHidden: document.getElementById('section-goals')?.classList.contains('hidden'),
        })"""
    )
    browser.close()

out.write_text(json.dumps({"logs": logs, "result": result, "after": after}, ensure_ascii=False, indent=2), encoding="utf-8")
print("ok")
