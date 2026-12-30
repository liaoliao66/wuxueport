/* v4.3.0 PC 壳 · 四角色菜单（计划管理员=全菜单管理员；含企微推送；档案管理） */
(function () {
  const NAV = {
    总经理: [
      {
        group: "工作台",
        items: [{ id: "cockpit", name: "落实驾驶舱", href: "落实驾驶舱_page.html", icon: "fa-gauge-high" }],
      },
      {
        group: "经营主表",
        items: [
          { id: "companyPlan", name: "公司计划表", href: "经营总台账_page.html", icon: "fa-building-columns" },
          { id: "deptPlans", name: "部门计划表", href: "部门计划表_page.html", icon: "fa-diagram-project" },
          { id: "allTasks", name: "整体任务", href: "整体计划_任务监督_page.html", icon: "fa-list" },
        ],
      },
      {
        group: "经营闭环",
        items: [
          { id: "taskWeekReport", name: "任务周报", href: "任务周报_page.html", icon: "fa-calendar-week" },
          { id: "taskMonthReport", name: "任务月报", href: "任务月报_page.html", icon: "fa-calendar" },
          { id: "appraisal", name: "绩效考核", href: "绩效考核_page.html", icon: "fa-ranking-star" },
          { id: "supervise", name: "任务督办", href: "任务督办_page.html", icon: "fa-clipboard-check" },
          { id: "meetingMinutes", name: "会议纪要", href: "会议纪要_page.html", icon: "fa-file-lines" },
        ],
      },
      {
        group: "系统",
        items: [
          { id: "basicConfig", name: "基础配置", href: "基础配置_page.html", icon: "fa-sliders" },
          { id: "wecomChannel", name: "企微通道", href: "企微机器人配置_page.html", icon: "fa-comments" },
          { id: "wecomTpl", name: "消息模板", href: "推送消息模板_page.html", icon: "fa-file-lines" },
        ],
      },
      {
        group: "查看",
        items: [
          { id: "archives", name: "档案管理", href: "档案管理_page.html", icon: "fa-folder-tree" },
          { id: "archiveTags", name: "标签管理", href: "标签管理_page.html", icon: "fa-tags" },
        ],
      },
      // 经营一表 / 数据分析：本期不做，全角色菜单不展示
    ],
    /** 计划管理员 = 系统管理员：同页同名，靠权限控功能与数据范围 */
    计划管理员: [
      {
        group: "工作台",
        items: [
          { id: "cockpit", name: "落实驾驶舱", href: "落实驾驶舱_page.html", icon: "fa-gauge-high" },
          { id: "todo", name: "我的待办", href: "工作台_待办_page.html", icon: "fa-inbox" },
        ],
      },
      {
        group: "计划任务",
        items: [
          { id: "plans", name: "计划管理", href: "计划管理_page.html", icon: "fa-sitemap" },
          { id: "mine", name: "任务管理", href: "任务管理_page.html", icon: "fa-list-check" },
          { id: "basicConfig", name: "基础配置", href: "基础配置_page.html", icon: "fa-sliders" },
          { id: "wecomChannel", name: "企微通道", href: "企微机器人配置_page.html", icon: "fa-comments" },
          { id: "wecomTpl", name: "消息模板", href: "推送消息模板_page.html", icon: "fa-file-lines" },
        ],
        // 计划/任务导入：不进侧栏，入口在对应管理页（仅计划管理员可见）
      },
      {
        group: "经营主表",
        items: [
          { id: "companyPlan", name: "公司计划表", href: "经营总台账_page.html", icon: "fa-building-columns" },
          { id: "deptPlans", name: "部门计划表", href: "部门计划表_page.html", icon: "fa-diagram-project" },
          { id: "allTasks", name: "整体任务", href: "整体计划_任务监督_page.html", icon: "fa-list" },
        ],
      },
      {
        group: "经营闭环",
        items: [
          { id: "taskWeekReport", name: "任务周报", href: "任务周报_page.html", icon: "fa-calendar-week" },
          { id: "taskMonthReport", name: "任务月报", href: "任务月报_page.html", icon: "fa-calendar" },
          { id: "appraisal", name: "绩效考核", href: "绩效考核_page.html", icon: "fa-ranking-star" },
          { id: "supervise", name: "任务督办", href: "任务督办_page.html", icon: "fa-clipboard-check" },
          { id: "meetingMinutes", name: "会议纪要", href: "会议纪要_page.html", icon: "fa-file-lines" },
        ],
      },
      {
        group: "查看",
        items: [
          { id: "archives", name: "档案管理", href: "档案管理_page.html", icon: "fa-folder-tree" },
          { id: "archiveTags", name: "标签管理", href: "标签管理_page.html", icon: "fa-tags" },
        ],
      },
      // 经营一表 / 数据分析：本期不做，菜单不展示（页面文件可保留）
    ],
    部门长: [
      { group: "工作台", items: [{ id: "todo", name: "我的待办", href: "工作台_待办_page.html", icon: "fa-inbox" }] },
      {
        group: "本部门",
        items: [
          { id: "deptPlans", name: "部门计划表", href: "部门计划表_page.html", icon: "fa-diagram-project" },
          { id: "mine", name: "任务管理", href: "任务管理_page.html", icon: "fa-list-check" },
        ],
      },
      {
        group: "填报",
        items: [
          { id: "taskWeekReport", name: "任务周报", href: "任务周报_page.html", icon: "fa-calendar-week" },
          { id: "taskMonthReport", name: "任务月报", href: "任务月报_page.html", icon: "fa-calendar" },
          { id: "supervise", name: "任务督办", href: "任务督办_page.html", icon: "fa-clipboard-check" },
        ],
      },
      {
        group: "查看",
        items: [
          { id: "meetingMinutes", name: "会议纪要", href: "会议纪要_page.html", icon: "fa-file-lines" },
          { id: "archives", name: "档案管理", href: "档案管理_page.html", icon: "fa-folder-tree" },
          { id: "archiveTags", name: "标签管理", href: "标签管理_page.html", icon: "fa-tags" },
        ],
      },
    ],
    员工: [
      { group: "工作台", items: [{ id: "todo", name: "我的待办", href: "工作台_待办_page.html", icon: "fa-inbox" }] },
      {
        group: "执行",
        items: [
          { id: "mine", name: "任务管理", href: "任务管理_page.html", icon: "fa-list-check" },
        ],
      },
      {
        group: "查看",
        items: [
          { id: "taskWeekReport", name: "任务周报", href: "任务周报_page.html", icon: "fa-calendar-week" },
          { id: "taskMonthReport", name: "任务月报", href: "任务月报_page.html", icon: "fa-calendar" },
          { id: "meetingMinutes", name: "会议纪要", href: "会议纪要_page.html", icon: "fa-file-lines" },
          { id: "archives", name: "档案管理", href: "档案管理_page.html", icon: "fa-folder-tree" },
          { id: "archiveTags", name: "标签管理", href: "标签管理_page.html", icon: "fa-tags" },
        ],
      },
    ],
  };

  const pageId = document.body.getAttribute("data-page") || "";
  const title = document.body.getAttribute("data-title") || "经营管理系统";

  function statusBadge(st) {
    const map = {
      正常: "bg-emerald-50 text-emerald-700 border-emerald-100",
      进行中: "bg-sky-50 text-sky-700 border-sky-100",
      关注: "bg-amber-50 text-amber-700 border-amber-100",
      临期: "bg-amber-50 text-amber-700 border-amber-100",
      延期: "bg-rose-50 text-rose-700 border-rose-100",
      逾期: "bg-rose-50 text-rose-700 border-rose-100",
      已完成: "bg-emerald-50 text-emerald-700 border-emerald-100",
      已关闭: "bg-slate-100 text-slate-500 border-slate-200",
      未开始: "bg-slate-50 text-slate-500 border-slate-200",
      待办: "bg-violet-50 text-violet-700 border-violet-100",
      待回复: "bg-rose-50 text-rose-700 border-rose-100",
      已回复: "bg-amber-50 text-amber-700 border-amber-100",
      已闭环: "bg-emerald-50 text-emerald-700 border-emerald-100",
    };
    const cls = map[st] || "bg-slate-50 text-slate-600 border-slate-200";
    return `<span class="inline-flex px-2 py-0.5 rounded-full text-xs border ${cls}">${st}</span>`;
  }

  /** 计划详情：公司计划 id 如 cp1；部门计划 id 如 a_p1（大弹窗，不跳页） */
  function resolvePlanKind(id) {
    if (!id) return null;
    if (typeof BMS4 !== "undefined") {
      if (BMS4.COMPANY_PLANS && BMS4.COMPANY_PLANS.some((c) => c.id === id)) return "company";
      if (BMS4.planById && BMS4.planById(id)) return "dept";
    }
    if (String(id).indexOf("cp") === 0) return "company";
    return "dept";
  }

  function escapeAttr(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function escapeHtmlLite(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /** @deprecated 兼容旧调用；请用 openPlanDetail / planNameLink */
  function planDetailHref(id, kind) {
    if (!id) return "javascript:void(0)";
    const k = kind || resolvePlanKind(id) || "dept";
    return (
      "javascript:void(BMSUI.openPlanDetail('" +
      String(id).replace(/'/g, "\\'") +
      "','" +
      String(k).replace(/'/g, "\\'") +
      "'))"
    );
  }

  /**
   * 可点击计划名称 → 大弹窗详情
   * opts: { id, kind?, className?, title? }
   */
  function planNameLink(text, opts) {
    opts = opts || {};
    const id = opts.id;
    if (!id) return escapeHtmlLite(text == null ? "—" : text);
    const k = opts.kind || resolvePlanKind(id) || "dept";
    const cls =
      opts.className ||
      "plan-name-link text-teal-700 hover:underline cursor-pointer font-medium leading-snug";
    const title = opts.title != null ? opts.title : "查看计划详情";
    return (
      `<a href="javascript:void(0)" role="button" class="${cls}" title="${escapeAttr(title)}" ` +
      `data-plan-detail="${escapeAttr(id)}" data-plan-kind="${escapeAttr(k)}" ` +
      `onclick="event.preventDefault();event.stopPropagation();BMSUI.openPlanDetail(this.getAttribute('data-plan-detail'),this.getAttribute('data-plan-kind'))">` +
      `${escapeHtmlLite(text == null ? "—" : text)}</a>`
    );
  }

  let _pdTimelineTab = "urge"; // urge | log
  let _pdCtx = { kind: "", id: "", roots: [] };

  function ensureModalFsStyles() {
    if (document.getElementById("bms4-modal-fs-style")) return;
    const st = document.createElement("style");
    st.id = "bms4-modal-fs-style";
    st.textContent = `
      .bms4-modal-panel.is-modal-fs {
        position: fixed !important; inset: 0 !important; width: 100% !important; max-width: none !important;
        height: 100% !important; max-height: none !important; border-radius: 0 !important; margin: 0 !important;
      }
      .bms4-modal-overlay.is-modal-fs-host { padding: 0 !important; align-items: stretch !important; }
      .bms4-tl-dot { width: 10px; height: 10px; border-radius: 999px; background: #0f766e; box-shadow: 0 0 0 3px rgba(15,118,110,0.15); margin-top: 4px; flex-shrink: 0; }
      .bms4-tl-dot.warn { background: #e37400; box-shadow: 0 0 0 3px rgba(227,116,0,0.15); }
      .bms4-tl-dot.mute { background: #94a3b8; box-shadow: 0 0 0 3px rgba(148,163,184,0.18); }
      .bms4-tl-line { width: 1px; flex: 1; background: #e2e8f0; margin: 4px 0; min-height: 12px; }
      .bms4-tab { font-size: 12px; padding: 6px 10px; border-radius: 999px; border: 1px solid #e2e8f0; background: #fff; color: #64748b; }
      .bms4-tab.active { background: #0f766e; border-color: #0f766e; color: #fff; }
      .bms4-pt-tree { min-width: 820px; }
      .bms4-pt-tree td { vertical-align: middle; }
      .bms4-pt-tree th, .bms4-pt-tree td:not(:first-child) { white-space: nowrap; }
      .bms4-pt-caret { width: 18px; height: 18px; display: inline-flex; align-items: center; justify-content: center; border: none; background: transparent; color: #0f766e; cursor: pointer; padding: 0; }
      .bms4-tag-plan { display: inline-flex; padding: 0 6px; border-radius: 4px; font-size: 11px; background: #e8f0fe; color: #1a73e8; border: 1px solid #c6dafc; }
      .bms4-tag-task { display: inline-flex; padding: 0 6px; border-radius: 4px; font-size: 11px; background: #fef7e0; color: #e37400; border: 1px solid #fde293; }
    `;
    document.head.appendChild(st);
  }

  function wireModalFullscreen(overlay, panel) {
    ensureModalFsStyles();
    if (!overlay || !panel || panel.dataset.fsWired === "1") return;
    panel.dataset.fsWired = "1";
    panel.classList.add("bms4-modal-panel");
    overlay.classList.add("bms4-modal-overlay");
    let btn = panel.querySelector("[data-bms4-modal-fs]");
    if (!btn) {
      const headerBtns = panel.querySelector(".border-b.flex, .border-b.flex.items-start, .border-b.flex.items-center, [class*='border-b']");
      const closeBtn =
        panel.querySelector("[data-plan-detail-close], [data-task-detail-close], button .fa-xmark, button[onclick*='closeModal']") &&
        (panel.querySelector("button[data-plan-detail-close]") ||
          panel.querySelector("button[data-task-detail-close]") ||
          Array.from(panel.querySelectorAll("button")).find((b) => b.querySelector(".fa-xmark")));
      btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("data-bms4-modal-fs", "1");
      btn.className = "w-9 h-9 rounded-xl border border-slate-200 text-slate-400 hover:text-slate-600 shrink-0";
      btn.title = "全屏展示";
      btn.innerHTML = '<i class="fa-solid fa-expand"></i>';
      if (closeBtn && closeBtn.parentElement) {
        closeBtn.parentElement.insertBefore(btn, closeBtn);
      } else if (headerBtns) {
        headerBtns.appendChild(btn);
      } else {
        panel.style.position = panel.style.position || "relative";
        btn.style.position = "absolute";
        btn.style.top = "12px";
        btn.style.right = "48px";
        btn.style.zIndex = "5";
        panel.appendChild(btn);
      }
    }
    const sync = () => {
      const on = panel.classList.contains("is-modal-fs");
      overlay.classList.toggle("is-modal-fs-host", on);
      const icon = btn.querySelector("i");
      if (icon) icon.className = on ? "fa-solid fa-compress" : "fa-solid fa-expand";
      btn.title = on ? "退出全屏（Esc）" : "全屏展示";
    };
    btn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      panel.classList.toggle("is-modal-fs");
      sync();
    };
    sync();
  }

  function exitModalFullscreen(overlay) {
    if (!overlay) return;
    const panel = overlay.querySelector(".bms4-modal-panel, :scope > .relative");
    if (panel) panel.classList.remove("is-modal-fs");
    overlay.classList.remove("is-modal-fs-host");
    const btn = overlay.querySelector("[data-bms4-modal-fs]");
    if (btn) {
      const icon = btn.querySelector("i");
      if (icon) icon.className = "fa-solid fa-expand";
      btn.title = "全屏展示";
    }
  }

  function ensurePlanDetailModal() {
    ensureModalFsStyles();
    let root = document.getElementById("bms4-plan-detail-modal");
    if (
      root &&
      (!document.getElementById("bms4-pd-side") ||
        !document.getElementById("bms4-pd-log") ||
        !document.getElementById("bms4-pd-week") ||
        document.getElementById("bms4-pd-tabs") ||
        document.getElementById("bms4-pd-timeline") ||
        document.getElementById("bms4-pd-follow-wrap"))
    ) {
      root.remove();
      root = null;
    }
    if (root) return root;
    root = document.createElement("div");
    root.id = "bms4-plan-detail-modal";
    root.className = "fixed inset-0 z-[90] hidden items-center justify-center p-3 sm:p-6 bms4-modal-overlay";
    root.innerHTML = `
      <div class="absolute inset-0 bg-slate-900/45" data-plan-detail-close></div>
      <div class="relative bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[92vh] flex flex-col overflow-hidden border border-slate-200 bms4-modal-panel">
        <div class="px-5 py-4 border-b border-slate-100 flex items-start justify-between gap-3 shrink-0">
          <div class="min-w-0">
            <div class="text-[11px] text-slate-400" id="bms4-pd-bread"></div>
            <h3 class="text-lg font-semibold text-slate-900 leading-snug mt-0.5" id="bms4-pd-title">计划详情</h3>
            <p class="text-xs text-slate-500 mt-1" id="bms4-pd-sub"></p>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button type="button" class="w-9 h-9 rounded-xl border border-slate-200 text-slate-400 hover:text-slate-600" data-bms4-modal-fs title="全屏展示">
              <i class="fa-solid fa-expand"></i>
            </button>
            <button type="button" class="w-9 h-9 rounded-xl border border-slate-200 text-slate-400 hover:text-slate-600" data-plan-detail-close title="关闭">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>
        </div>
        <div class="px-5 py-2 border-b border-slate-50 flex flex-wrap gap-2 shrink-0" id="bms4-pd-actions"></div>
        <div class="flex-1 min-h-0 overflow-y-auto">
          <div class="flex flex-col lg:flex-row min-h-[280px]">
            <div class="flex-1 px-5 py-4 space-y-4 min-w-0 border-b lg:border-b-0 lg:border-r border-slate-100" id="bms4-pd-body"></div>
            <aside class="w-full lg:w-[360px] shrink-0 bg-slate-50/70 flex flex-col min-h-[240px]" id="bms4-pd-side">
              <div class="px-4 py-3 border-b border-slate-200 shrink-0">
                <div class="flex flex-wrap gap-1.5 mb-0" id="bms4-pd-side-tabs">
                  <button type="button" class="bms4-tab active" data-pd-side-tab="log">操作日志</button>
                  <button type="button" class="bms4-tab hidden" data-pd-side-tab="week">周报汇总</button>
                </div>
                <div class="text-[11px] text-slate-400 mt-2" id="bms4-pd-side-hint">关键节点变更 · 时间树</div>
              </div>
              <div class="flex-1 overflow-y-auto px-4 py-3" id="bms4-pd-log"></div>
              <div class="flex-1 overflow-y-auto px-4 py-3 hidden" id="bms4-pd-week"></div>
            </aside>
          </div>
        </div>
        <div class="px-5 py-3 border-t border-slate-100 flex justify-end shrink-0 bg-slate-50/80">
          <button type="button" class="text-sm px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-600" data-plan-detail-close>关闭</button>
        </div>
      </div>`;
    document.body.appendChild(root);
    const panel = root.querySelector(".bms4-modal-panel");
    wireModalFullscreen(root, panel);
    root.addEventListener("click", (e) => {
      if (e.target.closest("[data-plan-detail-close]")) closePlanDetail();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || root.classList.contains("hidden")) return;
      if (panel && panel.classList.contains("is-modal-fs")) {
        exitModalFullscreen(root);
        e.stopPropagation();
        return;
      }
      closePlanDetail();
    });
    return root;
  }

  function metaItem(label, val, editAttrs) {
    const body = editAttrs ? wrapDetailEditHit(val, editAttrs) : val;
    return `<div><div class="text-[11px] text-slate-400">${label}</div><div class="text-sm text-slate-800 mt-0.5">${body}</div></div>`;
  }

  let _pdTreeCollapsed = new Set();
  let _pdTreeOpts = null;

  function pdTypeTag(kind) {
    return kind === "task"
      ? '<span class="bms4-tag-task">任务</span>'
      : '<span class="bms4-tag-plan">计划</span>';
  }

  function pdOwnerName(ownerId) {
    const u = BMS4.userById(ownerId);
    return u ? u.name : "—";
  }

  function planDirectTasks(planId) {
    return (BMS4.taskItems || []).filter((t) => t.annualId === planId);
  }

  function taskKidsOf(planId, parentId) {
    const list = planDirectTasks(planId);
    const ids = new Set(list.map((t) => t.id));
    return list.filter((t) => {
      if (!parentId) return !t.parentId || !ids.has(t.parentId);
      return t.parentId === parentId;
    });
  }

  function collectPlanTaskTreeRows(opts) {
    const rows = [];
    const o = opts || {};
    function walkTask(planId, parentId, depth) {
      taskKidsOf(planId, parentId).forEach((t) => {
        const kids = taskKidsOf(planId, t.id);
        rows.push({ kind: "task", node: t, depth: depth, hasKids: kids.length > 0, key: "t:" + t.id });
        if (kids.length && !_pdTreeCollapsed.has("t:" + t.id)) walkTask(planId, t.id, depth + 1);
      });
    }
    function walkPlan(p, depth) {
      const childPlans = BMS4.planChildren ? BMS4.planChildren(p.id) : BMS4.PLAN_ITEMS.filter((c) => c.parentId === p.id);
      const rootTasks = taskKidsOf(p.id, null);
      const hasKids = childPlans.length + rootTasks.length > 0;
      rows.push({ kind: "plan", node: p, depth: depth, hasKids: hasKids, key: "p:" + p.id });
      if (hasKids && !_pdTreeCollapsed.has("p:" + p.id)) {
        childPlans.forEach((c) => walkPlan(c, depth + 1));
        walkTask(p.id, null, depth + 1);
      }
    }
    if (o.mode === "company") {
      const roots = BMS4.PLAN_ITEMS.filter((p) => p.companyPlanId === o.companyPlanId && !p.parentId);
      roots.forEach((p) => walkPlan(p, 0));
    } else if (o.mode === "dept") {
      const kids = BMS4.planChildren ? BMS4.planChildren(o.planId) : BMS4.PLAN_ITEMS.filter((c) => c.parentId === o.planId);
      kids.forEach((p) => walkPlan(p, 0));
      walkTask(o.planId, null, 0);
    }
    return rows;
  }

  function renderPlanTaskTree(opts) {
    _pdTreeOpts = opts || {};
    const rows = collectPlanTaskTreeRows(_pdTreeOpts);
    const planCnt = rows.filter((r) => r.kind === "plan").length;
    const taskCnt = rows.filter((r) => r.kind === "task").length;
    const body = rows.length
      ? rows
          .map((r) => {
            const pad = r.depth * 18;
            const caret = r.hasKids
              ? `<button type="button" class="bms4-pt-caret" data-pd-tree-toggle="${r.key}"><i class="fa-solid fa-caret-${
                  _pdTreeCollapsed.has(r.key) ? "right" : "down"
                }"></i></button>`
              : `<span style="display:inline-block;width:18px"></span>`;
            if (r.kind === "plan") {
              const p = r.node;
              const st = BMS4.resolvePlanStatus ? BMS4.resolvePlanStatus(p) : p.status;
              return `<tr class="border-t border-slate-100">
                <td class="px-3 py-2">
                  <div class="flex items-center gap-1" style="padding-left:${pad}px">
                    ${caret}
                    ${pdTypeTag("plan")}
                    ${planNameLink(p.name, { id: p.id, kind: "dept" })}
                  </div>
                </td>
                <td class="px-3 py-2 whitespace-nowrap">${escapeHtmlLite(p.dept || "—")}</td>
                <td class="px-3 py-2 whitespace-nowrap">${escapeHtmlLite(pdOwnerName(p.ownerId))}</td>
                <td class="px-3 py-2">${statusBadge(st)}</td>
                <td class="px-3 py-2">${escapeHtmlLite(p.priority || "—")}</td>
                <td class="px-3 py-2 text-right tabular-nums">${BMS4.clampPct(p.progressPct)}%</td>
                <td class="px-3 py-2 text-xs text-slate-600 whitespace-nowrap">${escapeHtmlLite(p.startDate || "—")}</td>
                <td class="px-3 py-2 text-xs text-slate-600 whitespace-nowrap">${escapeHtmlLite(p.endDate || "—")}</td>
              </tr>`;
            }
            const t = r.node;
            const flag = BMS4.isTaskOverdue && BMS4.isTaskOverdue(t) ? "延期" : BMS4.isTaskNearDue && BMS4.isTaskNearDue(t) ? "临期" : "";
            return `<tr class="border-t border-slate-100">
              <td class="px-3 py-2">
                <div class="flex items-center gap-1" style="padding-left:${pad}px">
                  ${caret}
                  ${pdTypeTag("task")}
                  ${taskNameLink(t.name, { id: t.id })}
                  ${flag ? `<span class="text-[11px] text-rose-600">[${flag}]</span>` : ""}
                </div>
              </td>
              <td class="px-3 py-2 whitespace-nowrap">${escapeHtmlLite(t.dept || "—")}</td>
              <td class="px-3 py-2 whitespace-nowrap">${escapeHtmlLite(pdOwnerName(t.ownerId))}</td>
              <td class="px-3 py-2">${statusBadge(t.status)}</td>
              <td class="px-3 py-2">${escapeHtmlLite(t.priority || "—")}</td>
              <td class="px-3 py-2 text-right text-slate-400">—</td>
              <td class="px-3 py-2 text-xs text-slate-600 whitespace-nowrap">${escapeHtmlLite(t.startDate || "—")}</td>
              <td class="px-3 py-2 text-xs text-slate-600 whitespace-nowrap">${escapeHtmlLite(
                (BMS4.taskEndDate && BMS4.taskEndDate(t)) || t.endDate || t.deadline || "—"
              )}</td>
            </tr>`;
          })
          .join("")
      : `<tr><td colspan="8" class="px-3 py-8 text-center text-slate-400">暂无下级计划与任务</td></tr>`;
    return `<div class="rounded-xl border border-slate-200 overflow-hidden" id="bms4-pd-tree-wrap">
      <div class="px-3 py-2 bg-slate-50 text-sm font-medium text-slate-800 flex justify-between">
        <span>计划与任务</span><span class="text-xs text-slate-400 font-normal">计划 ${planCnt} · 任务 ${taskCnt}</span>
      </div>
      <div class="overflow-auto max-h-[28rem]">
        <table class="w-full text-sm bms4-pt-tree"><thead class="text-xs text-slate-500 bg-white sticky top-0">
          <tr>
            <th class="px-3 py-2 text-left">名称</th>
            <th class="px-3 py-2 text-left">部门</th>
            <th class="px-3 py-2 text-left">责任人</th>
            <th class="px-3 py-2 text-left">状态</th>
            <th class="px-3 py-2 text-left">优先级</th>
            <th class="px-3 py-2 text-right">进度</th>
            <th class="px-3 py-2 text-left">开始时间</th>
            <th class="px-3 py-2 text-left">结束时间</th>
          </tr>
        </thead>
        <tbody>${body}</tbody></table>
      </div>
    </div>`;
  }

  function bindPlanTaskTree() {
    document.querySelectorAll("[data-pd-tree-toggle]").forEach((btn) => {
      btn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const key = btn.getAttribute("data-pd-tree-toggle");
        if (_pdTreeCollapsed.has(key)) _pdTreeCollapsed.delete(key);
        else _pdTreeCollapsed.add(key);
        const wrap = document.getElementById("bms4-pd-tree-wrap");
        if (wrap && _pdTreeOpts) {
          wrap.outerHTML = renderPlanTaskTree(_pdTreeOpts);
          bindPlanTaskTree();
        }
      };
    });
  }

  function renderPlanDetailTasks(tasks) {
    const sorted = (tasks || []).slice().sort((a, b) => {
      const la = BMS4.isTaskOverdue(a) ? 2 : BMS4.isTaskNearDue(a) ? 1 : 0;
      const lb = BMS4.isTaskOverdue(b) ? 2 : BMS4.isTaskNearDue(b) ? 1 : 0;
      return lb - la;
    });
    const rows = sorted.length
      ? sorted
          .map((t) => {
            const u = BMS4.userById(t.ownerId);
            const flag = BMS4.isTaskOverdue(t) ? "延期" : BMS4.isTaskNearDue(t) ? "临期" : "";
            return `<tr class="border-t border-slate-100">
              <td class="px-3 py-2">${escapeHtmlLite(t.name)}${
                flag ? ` <span class="text-[11px] text-rose-600">[${flag}]</span>` : ""
              }</td>
              <td class="px-3 py-2 whitespace-nowrap">${u ? escapeHtmlLite(u.name) : "—"}</td>
              <td class="px-3 py-2">${statusBadge(t.status)}</td>
              <td class="px-3 py-2">${escapeHtmlLite(t.priority || "—")}</td>
              <td class="px-3 py-2 whitespace-nowrap">${escapeHtmlLite(t.deadline || t.endDate || "—")}</td>
            </tr>`;
          })
          .join("")
      : `<tr><td colspan="5" class="px-3 py-8 text-center text-slate-400">暂无关联任务</td></tr>`;
    return `<div class="rounded-xl border border-slate-200 overflow-hidden">
      <div class="px-3 py-2 bg-slate-50 text-sm font-medium text-slate-800 flex justify-between">
        <span>关联任务</span><span class="text-xs text-slate-400 font-normal">共 ${sorted.length} 条</span>
      </div>
      <div class="overflow-auto max-h-56">
        <table class="w-full text-sm"><thead class="text-xs text-slate-500 bg-white sticky top-0">
          <tr><th class="px-3 py-2 text-left">任务</th><th class="px-3 py-2 text-left">处理人</th>
          <th class="px-3 py-2 text-left">状态</th><th class="px-3 py-2 text-left">优先级</th>
          <th class="px-3 py-2 text-left">截止</th></tr></thead>
          <tbody>${rows}</tbody></table>
      </div>
    </div>`;
  }

  function renderPlanDetailChildren(title, list) {
    const rows = list.length
      ? list
          .map((p) => {
            const owner = BMS4.userById(p.ownerId);
            const st = BMS4.resolvePlanStatus(p);
            return `<tr class="border-t border-slate-100">
              <td class="px-3 py-2">${planNameLink(p.name, { id: p.id, kind: "dept" })}</td>
              <td class="px-3 py-2 whitespace-nowrap">${escapeHtmlLite(p.dept || "—")}</td>
              <td class="px-3 py-2 whitespace-nowrap">${owner ? escapeHtmlLite(owner.name) : "—"}</td>
              <td class="px-3 py-2">${statusBadge(st)}</td>
              <td class="px-3 py-2 text-right tabular-nums">${BMS4.clampPct(p.progressPct)}%</td>
              <td class="px-3 py-2 text-xs text-slate-600 whitespace-nowrap">${escapeHtmlLite(p.startDate || "—")} ~ ${escapeHtmlLite(
                p.endDate || "—"
              )}</td>
            </tr>`;
          })
          .join("")
      : `<tr><td colspan="6" class="px-3 py-8 text-center text-slate-400">暂无</td></tr>`;
    return `<div class="rounded-xl border border-slate-200 overflow-hidden">
      <div class="px-3 py-2 bg-slate-50 text-sm font-medium text-slate-800 flex justify-between">
        <span>${title}</span><span class="text-xs text-slate-400 font-normal">共 ${list.length} 条</span>
      </div>
      <div class="overflow-auto max-h-52">
        <table class="w-full text-sm"><thead class="text-xs text-slate-500 bg-white sticky top-0">
          <tr><th class="px-3 py-2 text-left">计划名称</th><th class="px-3 py-2 text-left">部门</th>
          <th class="px-3 py-2 text-left">责任人</th><th class="px-3 py-2 text-left">状态</th>
          <th class="px-3 py-2 text-right">进度</th><th class="px-3 py-2 text-left">起止</th></tr></thead>
          <tbody>${rows}</tbody></table>
      </div>
    </div>`;
  }

  function timelineItemHtml(opts) {
    const o = opts || {};
    const isLast = !!o.isLast;
    const dot = o.tone === "warn" ? "warn" : o.tone === "mute" ? "mute" : "";
    return `<div class="flex gap-3">
      <div class="flex flex-col items-center shrink-0">
        <span class="bms4-tl-dot ${dot}"></span>
        ${isLast ? "" : '<span class="bms4-tl-line"></span>'}
      </div>
      <div class="pb-4 min-w-0 flex-1 ${isLast ? "pb-1" : ""}">
        <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
          <div class="text-sm font-medium text-slate-800">${o.title || ""}</div>
          <div class="text-[11px] text-slate-400 whitespace-nowrap">${escapeHtmlLite(o.at || "")}</div>
        </div>
        ${o.meta ? `<div class="text-[11px] text-slate-500 mt-0.5">${o.meta}</div>` : ""}
        ${o.body ? `<div class="text-xs text-slate-600 mt-1.5 leading-relaxed whitespace-pre-wrap">${o.body}</div>` : ""}
      </div>
    </div>`;
  }

  function buildUrgeTimelineNodes(urgeList) {
    const nodes = [];
    (urgeList || []).forEach((u) => {
      const creator = BMS4.userById(u.createdBy);
      const target = BMS4.userById(u.targetUserId);
      nodes.push({
        at: u.createdAt || "",
        sortAt: u.createdAt || "",
        title: escapeHtmlLite(u.title || "发起催办"),
        meta:
          statusBadge(u.status || "—") +
          ` <span class="text-slate-400">·</span> 发起 ${escapeHtmlLite((creator && creator.name) || "—")}` +
          ` · 对象 ${escapeHtmlLite((target && target.name) || "—")}` +
          (u.expectReplyDate ? ` · 期望回复 ${escapeHtmlLite(u.expectReplyDate)}` : ""),
        body: escapeHtmlLite(u.note || ""),
        tone: u.status === "待回复" ? "warn" : "",
      });
      (u.noteHistory || []).forEach((h) => {
        const by = BMS4.userById(h.by);
        nodes.push({
          at: h.at || "",
          sortAt: h.at || "",
          title: "再次催办 / 补充说明",
          meta: escapeHtmlLite((by && by.name) || "—"),
          body: escapeHtmlLite(h.text || ""),
          tone: "warn",
        });
      });
      if (u.repliedAt) {
        nodes.push({
          at: u.repliedAt,
          sortAt: u.repliedAt,
          title: "催办回复",
          meta: escapeHtmlLite((target && target.name) || "—") + (u.replyPromiseDate ? ` · 承诺日 ${escapeHtmlLite(u.replyPromiseDate)}` : ""),
          body: escapeHtmlLite(
            ["原因：" + (u.replyReason || "—"), "措施：" + (u.replyRemedy || "—")].join("\n")
          ),
          tone: "",
        });
      }
      if (u.rejectNote) {
        nodes.push({
          at: u.repliedAt || u.createdAt || "",
          sortAt: (u.repliedAt || u.createdAt || "") + "_z",
          title: "退回重办",
          meta: "",
          body: escapeHtmlLite(u.rejectNote),
          tone: "warn",
        });
      }
      if (u.status === "已闭环") {
        nodes.push({
          at: u.closedAt || u.repliedAt || "",
          sortAt: (u.closedAt || u.repliedAt || "") + "_zz",
          title: "催办闭环",
          meta: "",
          body: "",
          tone: "mute",
        });
      }
    });
    nodes.sort((a, b) => String(b.sortAt || "").localeCompare(String(a.sortAt || "")));
    return nodes;
  }

  function buildLogTimelineNodes(refId) {
    const logs =
      BMS4.getPlanChangeLogs && typeof BMS4.getPlanChangeLogs === "function"
        ? BMS4.getPlanChangeLogs(refId)
        : [];
    return (logs || []).map((l) => ({
      at: l.at || "",
      sortAt: l.at || "",
      title: escapeHtmlLite(l.field || "变更"),
      meta:
        escapeHtmlLite(l.operator || "—") +
        ` · <span class="text-slate-500">${escapeHtmlLite(l.from || "—")}</span> → <span class="font-medium text-slate-800">${escapeHtmlLite(
          l.to || "—"
        )}</span>`,
      body: escapeHtmlLite(l.note || ""),
      tone: "mute",
    }));
  }

  function planUrgeBlockHtml() {
    return `<div class="rounded-xl border border-slate-200 overflow-hidden" id="bms4-pd-urge-wrap">
      <div class="px-3 py-2 bg-slate-50 text-sm font-medium text-slate-800 flex justify-between">
        <span>催办来往</span><span class="text-xs text-slate-400 font-normal">时间树</span>
      </div>
      <div class="px-4 py-3" id="bms4-pd-urge"></div>
    </div>`;
  }

  function renderTimelineBox(box, nodes, emptyHtml) {
    if (!box) return;
    if (!nodes.length) {
      box.innerHTML = emptyHtml;
      return;
    }
    box.innerHTML = nodes
      .map((n, i) =>
        timelineItemHtml({
          title: n.title,
          at: n.at,
          meta: n.meta,
          body: n.body,
          tone: n.tone,
          isLast: i === nodes.length - 1,
        })
      )
      .join("");
  }

  function renderPlanUrgeBlock() {
    const list =
      BMS4.listUrgesForPlanRef && typeof BMS4.listUrgesForPlanRef === "function"
        ? BMS4.listUrgesForPlanRef(_pdCtx.id, _pdCtx.kind)
        : [];
    renderTimelineBox(
      document.getElementById("bms4-pd-urge"),
      buildUrgeTimelineNodes(list),
      `<div class="py-10 text-center text-sm text-slate-400 leading-relaxed">暂无催办来往<br/><span class="text-[11px] text-slate-300">可从部门计划表发起催办后在此查看</span></div>`
    );
  }

  let _pdSideTab = "log";

  function isLevel1DeptPlan(plan) {
    return !!(plan && !plan.parentId);
  }

  function weekReportCardsHtml(planId) {
    const rows = BMS4.listWeekReportsForPlan ? BMS4.listWeekReportsForPlan(planId) : [];
    if (!rows.length) {
      return `<div class="py-10 text-center text-sm text-slate-400 leading-relaxed">暂无该计划的周报<br/><span class="text-[11px] text-slate-300">部门长按一级计划填写后在此汇总</span></div>`;
    }
    return rows
      .map((r) => {
        const who = (BMS4.userById && BMS4.userById(r.userId) && BMS4.userById(r.userId).name) || "—";
        const range = BMS4.formatWeekRange ? BMS4.formatWeekRange(r.periodKey) : r.periodKey;
        return `<div class="rounded-xl border border-slate-200 bg-white p-3 mb-2">
          <div class="flex items-start justify-between gap-2">
            <div class="text-xs font-semibold text-teal-800">${escapeHtmlLite(r.periodKey || "—")}</div>
            <div class="text-[11px] text-slate-400 shrink-0">${escapeHtmlLite(who)}</div>
          </div>
          <div class="text-[11px] text-slate-400 mt-0.5">${escapeHtmlLite(range)}</div>
          <div class="mt-2">
            <div class="text-[11px] text-slate-400">周计划</div>
            <div class="text-sm text-slate-700 mt-1 whitespace-pre-wrap leading-relaxed">${escapeHtmlLite(r.planText || "—")}</div>
          </div>
          <div class="mt-2">
            <div class="text-[11px] text-slate-400">周总结</div>
            <div class="text-sm text-slate-700 mt-1 whitespace-pre-wrap leading-relaxed">${escapeHtmlLite(r.doneText || "—")}</div>
          </div>
        </div>`;
      })
      .join("");
  }

  function setPlanDetailSideTab(tab) {
    _pdSideTab = tab === "week" ? "week" : "log";
    const logBox = document.getElementById("bms4-pd-log");
    const weekBox = document.getElementById("bms4-pd-week");
    const hint = document.getElementById("bms4-pd-side-hint");
    document.querySelectorAll("[data-pd-side-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-pd-side-tab") === _pdSideTab);
    });
    if (logBox) logBox.classList.toggle("hidden", _pdSideTab !== "log");
    if (weekBox) weekBox.classList.toggle("hidden", _pdSideTab !== "week");
    if (hint) {
      hint.textContent = _pdSideTab === "week" ? "按周倒序 · 周计划与周总结" : "关键节点变更 · 时间树";
    }
  }

  function renderPlanDetailSide() {
    const weekBtn = document.querySelector('[data-pd-side-tab="week"]');
    const plan = _pdCtx.kind === "dept" && BMS4.planById ? BMS4.planById(_pdCtx.id) : null;
    const showWeek = isLevel1DeptPlan(plan);
    if (weekBtn) weekBtn.classList.toggle("hidden", !showWeek);
    if (!showWeek) _pdSideTab = "log";
    renderTimelineBox(
      document.getElementById("bms4-pd-log"),
      buildLogTimelineNodes(_pdCtx.id),
      `<div class="py-10 text-center text-sm text-slate-400">暂无操作日志</div>`
    );
    const weekBox = document.getElementById("bms4-pd-week");
    if (weekBox) weekBox.innerHTML = showWeek ? weekReportCardsHtml(_pdCtx.id) : "";
    document.querySelectorAll("[data-pd-side-tab]").forEach((btn) => {
      btn.onclick = () => setPlanDetailSideTab(btn.getAttribute("data-pd-side-tab"));
    });
    setPlanDetailSideTab(_pdSideTab);
  }

  let _convertPlanTaskCtx = { planId: "", onDone: null, createMode: "self", attachments: [] };

  function canAssignConvertTasks(user) {
    return !!(user && (user.role === "部门长" || (BMS4.isPlanAdmin && BMS4.isPlanAdmin(user))));
  }

  function ensureConvertTaskModal() {
    if (document.getElementById("bms4-convert-task-modal")) return;
    if (!document.getElementById("bms4-convert-task-style")) {
      const style = document.createElement("style");
      style.id = "bms4-convert-task-style";
      style.textContent = `
        #bms4-convert-task-modal .form-section { border: 1px solid #e8eaed; border-radius: 12px; overflow: hidden; background: #fff; }
        #bms4-convert-task-modal .form-section-hd { padding: 10px 14px; background: #f8fafc; border-bottom: 1px solid #f1f5f9; font-size: 13px; font-weight: 600; color: #1e293b; }
        #bms4-convert-task-modal .form-section-bd { padding: 14px; }
        #bms4-convert-task-modal .form-label { display: block; font-size: 12px; color: #64748b; margin-bottom: 6px; }
        #bms4-convert-task-modal .form-label .req { color: #ef4444; margin-left: 2px; }
        #bms4-convert-task-modal .form-ctrl { width: 100%; border: 1px solid #e2e8f0; border-radius: 10px; padding: 9px 12px; font-size: 13px; color: #0f172a; background: #fff; }
        #bms4-convert-task-modal .form-ctrl:focus { outline: none; border-color: #0f766e; box-shadow: 0 0 0 3px rgba(15,118,110,0.12); }
        #bms4-convert-task-modal textarea.form-ctrl { resize: vertical; min-height: 72px; line-height: 1.5; }
        #bms4-convert-task-modal .seg { display: inline-flex; border: 1px solid #e2e8f0; border-radius: 10px; overflow: hidden; background: #fff; }
        #bms4-convert-task-modal .seg button { padding: 8px 14px; font-size: 13px; border: none; cursor: pointer; background: transparent; color: #64748b; }
        #bms4-convert-task-modal .seg button + button { border-left: 1px solid #e2e8f0; }
        #bms4-convert-task-modal .seg .mode-on { background: #0f766e; color: #fff; }
        #bms4-convert-task-modal .seg .mode-off { background: #fff; color: #64748b; }
        #bms4-convert-task-modal .btn-ghost { border: 1px solid #e2e8f0; background: #fff; color: #64748b; border-radius: 10px; padding: 8px 16px; font-size: 13px; }
        #bms4-convert-task-modal .btn-cta { background:#0f766e; color:#fff; border:none; border-radius:10px; padding:8px 16px; font-size:13px; }
        #bms4-convert-task-modal .attach-zone { display:flex; align-items:center; gap:6px; padding:12px 10px; border:1px dashed #cbd5e1; border-radius:10px; background:#f8fafc; cursor:pointer; }
        #bms4-convert-task-modal .attach-chip { display:inline-flex; align-items:center; gap:6px; padding:6px 10px; border-radius:8px; background:#fff; border:1px solid #e2e8f0; font-size:12px; color:#475569; }
      `;
      document.head.appendChild(style);
    }
    const modal = document.createElement("div");
    modal.id = "bms4-convert-task-modal";
    modal.className = "fixed inset-0 z-[80] hidden items-center justify-center p-3 sm:p-6";
    modal.innerHTML = `
      <div class="absolute inset-0 bg-slate-900/45" data-cvt-close></div>
      <div class="relative bg-white rounded-2xl w-full max-w-5xl max-h-[92vh] overflow-hidden flex flex-col border border-slate-200 shadow-2xl">
        <div class="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between gap-3 shrink-0">
          <div class="min-w-0">
            <h3 class="text-lg font-semibold text-slate-900 leading-snug" id="cvtModalTitle">新建计划任务</h3>
            <p class="text-xs text-slate-500 mt-1" id="cvtModalSub">已按计划预填，处理人默认是你，可改派给他人</p>
          </div>
          <button type="button" class="w-9 h-9 rounded-xl border border-slate-200 text-slate-400 hover:text-slate-600" data-cvt-close title="关闭">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div class="flex-1 overflow-y-auto px-5 py-4 bg-slate-50/50 space-y-3">
          <div class="form-section"><div class="form-section-bd">
            <label class="form-label">任务名称 <span class="req">*</span></label>
            <input id="cvtName" class="form-ctrl" placeholder="请输入任务名称" />
          </div></div>
          <div class="form-section" id="cvtModeWrap">
            <div class="form-section-hd">创建方式</div>
            <div class="form-section-bd flex flex-wrap items-end gap-3">
              <div class="seg">
                <button type="button" id="cvtModeSelf" class="mode-on">自建（给我）</button>
                <button type="button" id="cvtModeAssign" class="mode-off">下达给他人</button>
              </div>
              <div id="cvtOwnerWrap" class="hidden flex-1 min-w-[12rem]">
                <label class="form-label">处理人 <span class="req">*</span></label>
                <select id="cvtOwner" class="form-ctrl"></select>
              </div>
            </div>
          </div>
          <div class="form-section">
            <div class="form-section-hd">基本信息</div>
            <div class="form-section-bd grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div><label class="form-label">任务类型</label>
                <select id="cvtType" class="form-ctrl"><option>生产作业</option><option>设备维保</option><option>安全环保</option><option>市场商务</option><option>其他</option></select>
              </div>
              <div><label class="form-label">优先级</label>
                <select id="cvtPrio" class="form-ctrl"><option>P0</option><option>P1</option><option>P2</option></select>
              </div>
              <div><label class="form-label">开始时间 <span class="req">*</span></label><input type="date" id="cvtStart" class="form-ctrl" /></div>
              <div><label class="form-label">结束时间 <span class="req">*</span></label><input type="date" id="cvtEnd" class="form-ctrl" /></div>
            </div>
          </div>
          <div class="form-section">
            <div class="form-section-hd">计划与归属</div>
            <div class="form-section-bd grid grid-cols-1 md:grid-cols-2 gap-3">
              <div><label class="form-label">关联计划 <span class="req">*</span></label><select id="cvtAnnual" class="form-ctrl"></select></div>
              <div><label class="form-label">上级任务</label><select id="cvtParent" class="form-ctrl"><option value="">无</option></select></div>
            </div>
          </div>
          <div class="form-section">
            <div class="form-section-hd">备注与附件</div>
            <div class="form-section-bd space-y-3">
              <div><label class="form-label">备注</label><textarea id="cvtRemark" rows="2" class="form-ctrl" placeholder="可选"></textarea></div>
              <div>
                <label class="form-label">附件</label>
                <label class="attach-zone" for="cvtAttach"><i class="fa-solid fa-cloud-arrow-up text-slate-400"></i><span class="text-sm text-slate-600">点击添加附件</span>
                  <input type="file" id="cvtAttach" class="hidden" multiple />
                </label>
                <div id="cvtAttachList" class="flex flex-wrap gap-2 mt-2"></div>
              </div>
            </div>
          </div>
        </div>
        <div class="px-5 py-3 border-t border-slate-100 flex justify-end gap-2 shrink-0 bg-slate-50/80">
          <button type="button" class="btn-ghost" data-cvt-close>取消</button>
          <button type="button" class="btn-cta" id="cvtSaveBtn">保存</button>
        </div>
      </div>`;
    document.body.appendChild(modal);
    modal.querySelectorAll("[data-cvt-close]").forEach((el) => {
      el.addEventListener("click", closeConvertPlanToTaskModal);
    });
    document.getElementById("cvtModeSelf").onclick = () => setConvertCreateMode("self");
    document.getElementById("cvtModeAssign").onclick = () => setConvertCreateMode("assign");
    document.getElementById("cvtAnnual").onchange = fillConvertParentOptions;
    document.getElementById("cvtAttach").onchange = function () {
      Array.from(this.files || []).forEach((f) => _convertPlanTaskCtx.attachments.push({ name: f.name }));
      this.value = "";
      renderConvertAttachList();
    };
    document.getElementById("cvtSaveBtn").onclick = saveConvertPlanToTask;
  }

  function renderConvertAttachList() {
    const box = document.getElementById("cvtAttachList");
    if (!box) return;
    box.innerHTML = _convertPlanTaskCtx.attachments
      .map(
        (a, i) =>
          `<span class="attach-chip">${escapeHtmlLite(a.name)}<button type="button" data-cvt-rm="${i}">×</button></span>`
      )
      .join("");
    box.querySelectorAll("[data-cvt-rm]").forEach((btn) => {
      btn.onclick = () => {
        _convertPlanTaskCtx.attachments.splice(Number(btn.getAttribute("data-cvt-rm")), 1);
        renderConvertAttachList();
      };
    });
  }

  function fillConvertOwnerOptions() {
    const sel = document.getElementById("cvtOwner");
    const user = BMS4.getRoleUser();
    if (!sel || !user) return;
    sel.innerHTML = "";
    const plan = BMS4.planById(document.getElementById("cvtAnnual").value);
    if (BMS4.isPlanAdmin(user)) {
      BMS4.USERS.filter((x) => x.role !== "总经理").forEach((x) => {
        const o = document.createElement("option");
        o.value = x.id;
        o.textContent = x.role + " · " + x.name + "（" + x.dept + "）" + (x.id === user.id ? "（我）" : "");
        sel.appendChild(o);
      });
    } else {
      BMS4.USERS.filter((x) => x.dept === user.dept && x.role !== "总经理").forEach((x) => {
        const o = document.createElement("option");
        o.value = x.id;
        o.textContent = "本部门 · " + x.name + (x.id === user.id ? "（我）" : "");
        sel.appendChild(o);
      });
      if (plan && plan.companyPlanId) {
        BMS4.PLAN_ITEMS.filter((x) => x.companyPlanId === plan.companyPlanId && x.dept !== user.dept).forEach((x) => {
          const h = BMS4.USERS.find((uu) => uu.dept === x.dept && uu.role === "部门长");
          if (h && ![...sel.options].some((op) => op.value === h.id)) {
            const o = document.createElement("option");
            o.value = h.id;
            o.textContent = "关联部门长 · " + h.name + "（" + h.dept + "）";
            sel.appendChild(o);
          }
        });
      }
    }
    if ([...sel.options].some((op) => op.value === user.id)) sel.value = user.id;
  }

  function fillConvertParentOptions() {
    const user = BMS4.getRoleUser();
    const ann = document.getElementById("cvtAnnual");
    const psel = document.getElementById("cvtParent");
    if (!ann || !psel || !user) return;
    psel.innerHTML = '<option value="">无</option>';
    const pool = BMS4.isPlanAdmin(user) ? BMS4.taskItems : BMS4.tasksForDept(user.dept);
    (pool || [])
      .filter((t) => t.annualId === ann.value)
      .forEach((t) => {
        const o = document.createElement("option");
        o.value = t.id;
        o.textContent = t.name;
        psel.appendChild(o);
      });
    if (_convertPlanTaskCtx.createMode === "assign") fillConvertOwnerOptions();
  }

  function fillConvertAnnualOptions(planId) {
    const user = BMS4.getRoleUser();
    const ann = document.getElementById("cvtAnnual");
    if (!ann || !user) return;
    const plans = BMS4.isPlanAdmin(user)
      ? BMS4.PLAN_ITEMS.slice().sort((a, b) => (a.dept || "").localeCompare(b.dept || "", "zh") || (a.name || "").localeCompare(b.name || "", "zh"))
      : BMS4.plansForDept(user.dept);
    ann.innerHTML = "";
    plans.forEach((a) => {
      const o = document.createElement("option");
      o.value = a.id;
      o.textContent = (BMS4.isPlanAdmin(user) ? a.dept + " · " : "") + BMS4.planPathLabel(a.id);
      ann.appendChild(o);
    });
    if (planId) ann.value = planId;
    fillConvertParentOptions();
  }

  function setConvertCreateMode(mode) {
    const user = BMS4.getRoleUser();
    const canAssign = canAssignConvertTasks(user);
    _convertPlanTaskCtx.createMode = mode === "assign" && canAssign ? "assign" : "self";
    const selfBtn = document.getElementById("cvtModeSelf");
    const assignBtn = document.getElementById("cvtModeAssign");
    if (selfBtn) selfBtn.className = _convertPlanTaskCtx.createMode === "self" ? "mode-on" : "mode-off";
    if (assignBtn) assignBtn.className = _convertPlanTaskCtx.createMode === "assign" ? "mode-on" : "mode-off";
    const wrap = document.getElementById("cvtOwnerWrap");
    if (wrap) wrap.classList.toggle("hidden", _convertPlanTaskCtx.createMode !== "assign");
    document.getElementById("cvtModalTitle").textContent =
      _convertPlanTaskCtx.createMode === "assign" ? "下达计划任务" : "新建计划任务";
    if (_convertPlanTaskCtx.createMode === "assign") fillConvertOwnerOptions();
  }

  function closeConvertPlanToTaskModal() {
    closeModal("bms4-convert-task-modal");
  }

  function promptConvertPlanToTask(planId, onDone) {
    const plan = BMS4.planById ? BMS4.planById(planId) : null;
    if (!plan) {
      toast("计划不存在", false);
      return { ok: false };
    }
    const user = BMS4.getRoleUser && BMS4.getRoleUser();
    if (!user || !(BMS4.canEditPlans && BMS4.canEditPlans(user))) {
      toast("当前角色不可将计划转为任务", false);
      return { ok: false };
    }
    if (BMS4.resolvePlanStatus && BMS4.resolvePlanStatus(plan) === "已关闭") {
      toast("已关闭计划不可转为任务", false);
      return { ok: false };
    }
    if (user.role === "部门长" && plan.dept !== user.dept) {
      toast("仅可转换本部门计划", false);
      return { ok: false };
    }
    ensureConvertTaskModal();
    _convertPlanTaskCtx = { planId: plan.id, onDone: typeof onDone === "function" ? onDone : null, createMode: "self", attachments: [] };
    const typeMap = { 生产操作部: "生产作业", 设备技术部: "设备维保", 安全监督部: "安全环保", 市场开发部: "市场商务" };
    document.getElementById("cvtName").value = plan.name || "";
    document.getElementById("cvtType").value = typeMap[plan.dept] || "其他";
    document.getElementById("cvtPrio").value = plan.priority || "P1";
    document.getElementById("cvtStart").value = plan.startDate || "";
    document.getElementById("cvtEnd").value = plan.endDate || "";
    document.getElementById("cvtRemark").value = plan.progress || "";
    fillConvertAnnualOptions(plan.id);
    const canAssign = canAssignConvertTasks(user);
    document.getElementById("cvtModeWrap").classList.toggle("hidden", !canAssign);
    setConvertCreateMode("self");
    renderConvertAttachList();
    openModal("bms4-convert-task-modal");
    setTimeout(() => {
      const nameEl = document.getElementById("cvtName");
      if (nameEl) nameEl.focus();
    }, 40);
    return { ok: false, pending: true };
  }

  function saveConvertPlanToTask() {
    const user = BMS4.getRoleUser();
    const isAssign = _convertPlanTaskCtx.createMode === "assign" && canAssignConvertTasks(user);
    const ownerId = isAssign ? document.getElementById("cvtOwner").value : user.id;
    const r = BMS4.convertPlanToTask
      ? BMS4.convertPlanToTask(_convertPlanTaskCtx.planId, {
          name: document.getElementById("cvtName").value,
          ownerId: ownerId,
          annualId: document.getElementById("cvtAnnual").value,
          parentId: document.getElementById("cvtParent").value || null,
          taskType: document.getElementById("cvtType").value,
          priority: document.getElementById("cvtPrio").value,
          startDate: document.getElementById("cvtStart").value,
          endDate: document.getElementById("cvtEnd").value,
          remark: document.getElementById("cvtRemark").value.trim(),
          attachments: _convertPlanTaskCtx.attachments.slice(),
        })
      : { ok: false, reason: "转任务能力未就绪" };
    if (!r.ok) {
      toast(r.reason || "转任务失败", false);
      return r;
    }
    closeConvertPlanToTaskModal();
    toast("已创建任务，可在任务管理查看");
    if (_convertPlanTaskCtx.onDone) _convertPlanTaskCtx.onDone(r);
    return r;
  }

  let _pdFollowCtx = { kind: "", id: "", composing: false };

  function canEditFollowNow() {
    try {
      const u = BMS4.getRoleUser && BMS4.getRoleUser();
      return !!(u && BMS4.canEditPlans && BMS4.canEditPlans(u));
    } catch (e) {
      return false;
    }
  }

  function followAuthorName(uid) {
    const u = uid && BMS4.userById ? BMS4.userById(uid) : null;
    return u ? u.name : "—";
  }

  function followCardHtml(fu, extraTitle) {
    const time = fu.createdAt || fu.updatedAt || "—";
    const who = followAuthorName(fu.createdBy || fu.updatedBy);
    const text = fu.followText || "";
    return `<div class="rounded-xl border border-slate-200 bg-white p-3 mb-2">
      <div class="flex items-start justify-between gap-2">
        <div class="text-xs font-semibold text-teal-800 tabular-nums">${escapeHtmlLite(time)}</div>
        <div class="text-[11px] text-slate-400 shrink-0">${escapeHtmlLite(who)}</div>
      </div>
      ${extraTitle ? `<div class="text-[11px] text-slate-500 mt-1 truncate">${escapeHtmlLite(extraTitle)}</div>` : ""}
      <div class="text-sm text-slate-700 mt-2 whitespace-pre-wrap leading-relaxed">${escapeHtmlLite(text)}</div>
    </div>`;
  }

  function bindFollowCompose(planId) {
    const btnAdd = document.getElementById("bms4-pd-follow-add");
    if (btnAdd) {
      btnAdd.onclick = () => {
        _pdFollowCtx.composing = true;
        renderFollowAside({ kind: "dept", id: planId });
      };
    }
    const btnCancel = document.getElementById("bms4-pd-follow-cancel");
    if (btnCancel) {
      btnCancel.onclick = () => {
        _pdFollowCtx.composing = false;
        renderFollowAside({ kind: "dept", id: planId });
      };
    }
    const btnSave = document.getElementById("bms4-pd-follow-save");
    if (btnSave) {
      btnSave.onclick = () => {
        const ta = document.getElementById("bms4-pd-follow-text");
        const text = ta ? ta.value.trim() : "";
        if (!text) return toast("请填写跟进内容", false);
        const u = BMS4.getRoleUser && BMS4.getRoleUser();
        if (!BMS4.addPlanFollowUp) return toast("跟进能力未就绪", false);
        BMS4.addPlanFollowUp(planId, text, u && u.id);
        _pdFollowCtx.composing = false;
        toast("已新增跟进");
        renderFollowAside({ kind: "dept", id: planId });
      };
    }
  }

  function renderFollowAside(opts) {
    const o = opts || {};
    const box = document.getElementById("bms4-pd-follow");
    const hint = document.getElementById("bms4-pd-follow-hint");
    if (!box) return;
    _pdFollowCtx.kind = o.kind || "";
    _pdFollowCtx.id = o.id || "";
    if (hint) {
      hint.textContent =
        o.kind === "company" ? "下属一级部门计划跟进汇总（只读）" : "每条跟进均记录时间；可多次新增";
    }

    if (o.kind === "company") {
      const roots = (o.roots || []).slice();
      const cards = [];
      roots.forEach((p) => {
        const list = BMS4.listPlanFollowUps ? BMS4.listPlanFollowUps(p.id) : [];
        list.forEach((fu) => {
          cards.push({ fu, title: (p.dept || "") + " · " + p.name, at: fu.createdAt || "" });
        });
      });
      cards.sort((a, b) => String(b.at).localeCompare(String(a.at)));
      box.innerHTML = cards.length
        ? cards.map((c) => followCardHtml(c.fu, c.title)).join("")
        : `<div class="text-sm text-slate-400 py-8 text-center leading-relaxed">下属部门计划暂无跟进记录<br/>请打开具体部门计划新增</div>`;
      return;
    }

    const planId = o.id;
    const list = BMS4.listPlanFollowUps ? BMS4.listPlanFollowUps(planId) : [];
    const editable = canEditFollowNow();
    const composing = !!_pdFollowCtx.composing && editable;

    let head = "";
    if (editable) {
      head = composing
        ? `<div class="rounded-xl border border-teal-200 bg-white p-3 mb-3">
            <div class="text-xs font-medium text-slate-700 mb-2">新增跟进</div>
            <textarea id="bms4-pd-follow-text" class="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm bg-white min-h-[110px] resize-y" placeholder="填写本次跟进内容…"></textarea>
            <div class="flex gap-2 mt-2">
              <button type="button" id="bms4-pd-follow-save" class="flex-1 text-sm px-3 py-2 rounded-xl text-white" style="background:#0f766e">确认新增</button>
              <button type="button" id="bms4-pd-follow-cancel" class="text-sm px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-600">取消</button>
            </div>
          </div>`
        : `<button type="button" id="bms4-pd-follow-add" class="w-full mb-3 text-sm px-3 py-2.5 rounded-xl border border-dashed border-teal-300 bg-teal-50/60 text-teal-800 hover:bg-teal-50 inline-flex items-center justify-center gap-1.5">
            <i class="fa-solid fa-plus text-[11px]"></i>新增跟进
          </button>`;
    }

    const body = list.length
      ? list.map((fu) => followCardHtml(fu)).join("")
      : `<div class="rounded-xl border border-dashed border-slate-200 bg-white px-3 py-8 text-center">
          <div class="text-sm text-slate-400">暂无跟进记录</div>
          ${
            editable && !composing
              ? `<button type="button" id="bms4-pd-follow-add-empty" class="mt-3 text-sm text-teal-700 hover:underline">点击新增第一条</button>`
              : !editable
                ? `<div class="text-[11px] text-slate-300 mt-1">无编辑权限</div>`
                : ""
          }
        </div>`;

    box.innerHTML = head + body;
    bindFollowCompose(planId);
    const emptyAdd = document.getElementById("bms4-pd-follow-add-empty");
    if (emptyAdd) {
      emptyAdd.onclick = () => {
        _pdFollowCtx.composing = true;
        renderFollowAside({ kind: "dept", id: planId });
      };
    }
  }

  function bindPlanDetailEditHits(kind, id) {
    const root = document.getElementById("bms4-plan-detail-modal");
    if (!root) return;
    const goEdit = () => {
      closePlanDetail();
      requestEditPlan(id, kind);
    };
    root.querySelectorAll("[data-pd-edit]").forEach((el) => {
      el.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        goEdit();
      };
    });
    const titleEl = document.getElementById("bms4-pd-title");
    if (titleEl) {
      titleEl.classList.add("detail-edit-hit");
      titleEl.title = "点击编辑";
      titleEl.style.display = "inline-block";
      titleEl.onclick = (e) => {
        e.stopPropagation();
        goEdit();
      };
    }
  }

  function fillCompanyPlanDetail(cp) {
    ensureRowOpsStyles();
    const plans = BMS4.PLAN_ITEMS.filter((p) => p.companyPlanId === cp.id);
    const roots = plans.filter((p) => !p.parentId);
    const planIds = new Set(plans.map((p) => p.id));
    const tasks = BMS4.taskItems.filter((t) => planIds.has(t.annualId));
    const done = tasks.filter((t) => t.status === "已完成" || t.status === "已关闭").length;
    const pct = BMS4.clampPct(cp.progressPct);
    const hit = 'data-pd-edit="1"';
    document.getElementById("bms4-pd-bread").textContent = "公司计划";
    document.getElementById("bms4-pd-title").textContent = cp.name;
    document.getElementById("bms4-pd-sub").textContent =
      "手填整体进度 " + pct + "% · 关联任务完成 " + done + "/" + tasks.length + " · 点击字段可编辑";
    document.getElementById("bms4-pd-actions").innerHTML = "";
    document.getElementById("bms4-pd-body").innerHTML = `
      <div class="rounded-xl border border-slate-200 p-4">
        <div class="text-sm font-medium text-slate-800 mb-3">基本信息</div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          ${metaItem("类型", '<span class="inline-flex px-2 py-0.5 rounded text-xs border bg-sky-50 text-sky-700 border-sky-100">年度</span>')}
          ${metaItem("优先级", escapeHtmlLite(cp.priority || "—"), hit)}
          ${metaItem("状态", statusBadge(cp.status || "—"), hit)}
          ${metaItem("责任人", escapeHtmlLite(cp.owner || "—"), hit)}
          ${metaItem("开始日", escapeHtmlLite(cp.startDate || "—"), hit)}
          ${metaItem("结束日", escapeHtmlLite(cp.endDate || "—"), hit)}
          ${metaItem("整体进度", `<span class="font-semibold tabular-nums">${pct}%</span>`, hit)}
          ${metaItem("承接部门计划", roots.length + " 条一级 / 共 " + plans.length + " 条")}
        </div>
        <div class="mt-4 pt-3 border-t border-slate-100">
          <div class="text-[11px] text-slate-400">进展说明</div>
          <div class="text-sm text-slate-800 mt-1 whitespace-pre-wrap leading-relaxed detail-edit-hit" data-pd-edit="1" title="点击编辑">${escapeHtmlLite(
            cp.progress || "—"
          )}</div>
        </div>
      </div>
      ${renderPlanTaskTree({ mode: "company", companyPlanId: cp.id })}
      ${planUrgeBlockHtml()}`;
    _pdCtx = { kind: "company", id: cp.id, roots: roots };
    _pdTimelineTab = "log";
    _pdSideTab = "log";
    _pdTreeCollapsed = new Set();
    renderPlanUrgeBlock();
    renderPlanDetailSide();
    bindPlanTaskTree();
    bindPlanDetailEditHits("company", cp.id);
  }

  function fillDeptPlanDetail(p) {
    ensureRowOpsStyles();
    const cp = BMS4.COMPANY_PLANS.find((c) => c.id === p.companyPlanId);
    const parent = p.parentId ? BMS4.planById(p.parentId) : null;
    const kids = BMS4.planChildren(p.id);
    const underIds = BMS4.planDescendantIds(p.id);
    const tasks = BMS4.taskItems.filter((t) => t.annualId === p.id || underIds.includes(t.annualId));
    const directTasks = BMS4.taskItems.filter((t) => t.annualId === p.id);
    const done = tasks.filter((t) => t.status === "已完成" || t.status === "已关闭").length;
    const owner = BMS4.userById(p.ownerId);
    const helpers = (p.helperIds || [])
      .map((id) => {
        const u = BMS4.userById(id);
        return u ? u.name : "";
      })
      .filter(Boolean);
    const st = BMS4.resolvePlanStatus(p);
    const pct = BMS4.clampPct(p.progressPct);
    const path = BMS4.planPathLabel(p.id) || p.name;
    const hit = 'data-pd-edit="1"';
    document.getElementById("bms4-pd-bread").innerHTML =
      (cp
        ? planNameLink(cp.name, {
            id: cp.id,
            kind: "company",
            className: "text-teal-700 hover:underline",
          })
        : "公司计划") +
      (parent
        ? ' <span class="text-slate-300">/</span> ' +
          planNameLink(parent.name, {
            id: parent.id,
            kind: "dept",
            className: "text-teal-700 hover:underline",
          })
        : "") +
      ' <span class="text-slate-300">/</span> 当前';
    document.getElementById("bms4-pd-title").textContent = p.name;
    document.getElementById("bms4-pd-sub").textContent =
      (p.dept || "") + " · 路径 " + path + " · 任务完成 " + done + "/" + tasks.length + " · 点击字段可编辑";
    document.getElementById("bms4-pd-actions").innerHTML = "";
    document.getElementById("bms4-pd-body").innerHTML = `
      <div class="rounded-xl border border-slate-200 p-4">
        <div class="text-sm font-medium text-slate-800 mb-3">基本信息</div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          ${metaItem("类型", '<span class="inline-flex px-2 py-0.5 rounded text-xs border bg-slate-50 text-slate-600 border-slate-200">部门计划</span>')}
          ${metaItem("归属公司计划", cp ? planNameLink(cp.name, { id: cp.id, kind: "company" }) : "—")}
          ${metaItem("上级计划", parent ? planNameLink(parent.name, { id: parent.id, kind: "dept" }) : "（一级）")}
          ${metaItem("部门", escapeHtmlLite(p.dept || "—"), hit)}
          ${metaItem("优先级", escapeHtmlLite(p.priority || "—"), hit)}
          ${metaItem("状态", statusBadge(st), hit)}
          ${metaItem("责任人", owner ? escapeHtmlLite(owner.name) : "—", hit)}
          ${metaItem("配合人", helpers.length ? escapeHtmlLite(helpers.join("、")) : "—", hit)}
          ${metaItem("开始日", escapeHtmlLite(p.startDate || "—"), hit)}
          ${metaItem("结束日", escapeHtmlLite(p.endDate || "—"), hit)}
          ${metaItem("进度", `<span class="font-semibold tabular-nums">${pct}%</span>`, hit)}
          ${metaItem("直属任务", directTasks.length + " 条（含下级共 " + tasks.length + "）")}
        </div>
        <div class="mt-4 pt-3 border-t border-slate-100">
          <div class="text-[11px] text-slate-400">进展说明</div>
          <div class="text-sm text-slate-800 mt-1 whitespace-pre-wrap leading-relaxed detail-edit-hit" data-pd-edit="1" title="点击编辑">${escapeHtmlLite(
            p.progress || "—"
          )}</div>
        </div>
      </div>
      ${renderPlanTaskTree({ mode: "dept", planId: p.id })}
      ${planUrgeBlockHtml()}`;
    _pdCtx = { kind: "dept", id: p.id, roots: [] };
    _pdTimelineTab = "log";
    _pdSideTab = isLevel1DeptPlan(p) ? "week" : "log";
    _pdTreeCollapsed = new Set();
    renderPlanUrgeBlock();
    renderPlanDetailSide();
    bindPlanTaskTree();
    bindPlanDetailEditHits("dept", p.id);
  }

  function openPlanDetail(id, kind) {
    if (!id || typeof BMS4 === "undefined") return;
    const root = ensurePlanDetailModal();
    let type = kind || resolvePlanKind(id);
    if (type === "company") {
      const cp = BMS4.COMPANY_PLANS.find((c) => c.id === id);
      if (!cp) {
        toast("未找到该公司计划", false);
        return;
      }
      fillCompanyPlanDetail(cp);
    } else {
      const p = BMS4.planById(id);
      if (!p) {
        const cp = BMS4.COMPANY_PLANS.find((c) => c.id === id);
        if (cp) fillCompanyPlanDetail(cp);
        else {
          toast("未找到该计划", false);
          return;
        }
      } else fillDeptPlanDetail(p);
    }
    exitModalFullscreen(root);
    root.classList.remove("hidden");
    root.classList.add("flex");
    document.body.style.overflow = "hidden";
  }

  function closePlanDetail() {
    const root = document.getElementById("bms4-plan-detail-modal");
    if (!root) return;
    exitModalFullscreen(root);
    root.classList.add("hidden");
    root.classList.remove("flex");
    document.body.style.overflow = "";
  }

  let _tdTimelineTab = "urge"; // urge | log
  let _tdCtx = { id: "", opts: {}, editingField: null, followComposing: false };

  const TD_TASK_TYPES = ["生产作业", "设备维保", "安全环保", "市场商务", "其他"];
  const TD_SOURCES = ["下达", "自建"];
  const TD_STATUSES = ["未开始", "进行中", "已完成", "已关闭", "延期"];
  const TD_PRIOS = ["P0", "P1", "P2"];

  function ensureTaskDetailModal() {
    ensureModalFsStyles();
    let root = document.getElementById("bms4-task-detail-modal");
    if (
      root &&
      (!document.getElementById("bms4-td-log") ||
        document.getElementById("bms4-td-tabs") ||
        document.getElementById("bms4-td-timeline"))
    ) {
      root.remove();
      root = null;
    }
    if (root) return root;
    root = document.createElement("div");
    root.id = "bms4-task-detail-modal";
    root.className = "fixed inset-0 z-[90] hidden items-center justify-center p-3 sm:p-6 bms4-modal-overlay";
    root.innerHTML = `
      <div class="absolute inset-0 bg-slate-900/45" data-task-detail-close></div>
      <div class="relative bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[92vh] flex flex-col overflow-hidden border border-slate-200 bms4-modal-panel">
        <div class="px-5 py-4 border-b border-slate-100 flex items-start justify-between gap-3 shrink-0">
          <div class="min-w-0">
            <div class="text-[11px] text-slate-400" id="bms4-td-bread"></div>
            <h3 class="text-lg font-semibold text-slate-900 leading-snug mt-0.5" id="bms4-td-title">任务详情</h3>
            <p class="text-xs text-slate-500 mt-1" id="bms4-td-sub"></p>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button type="button" class="w-9 h-9 rounded-xl border border-slate-200 text-slate-400 hover:text-slate-600" data-bms4-modal-fs title="全屏展示">
              <i class="fa-solid fa-expand"></i>
            </button>
            <button type="button" class="w-9 h-9 rounded-xl border border-slate-200 text-slate-400 hover:text-slate-600" data-task-detail-close title="关闭">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>
        </div>
        <div class="px-5 py-2 border-b border-slate-50 flex flex-wrap gap-2 shrink-0" id="bms4-td-actions"></div>
        <div class="flex-1 min-h-0 overflow-y-auto">
          <div class="flex flex-col lg:flex-row min-h-[280px]">
            <div class="flex-1 px-5 py-4 space-y-4 min-w-0 border-b lg:border-b-0 lg:border-r border-slate-100" id="bms4-td-body"></div>
            <aside class="w-full lg:w-[360px] shrink-0 bg-slate-50/70 flex flex-col min-h-[240px]" id="bms4-td-side">
              <div class="px-4 py-3 border-b border-slate-200 shrink-0 flex flex-wrap items-center justify-between gap-2">
                <div class="text-sm font-medium text-slate-800">操作日志</div>
                <div class="text-[11px] text-slate-400">关键节点变更 · 时间树</div>
              </div>
              <div class="flex-1 overflow-y-auto px-4 py-3" id="bms4-td-log"></div>
            </aside>
          </div>
        </div>
        <div class="px-5 py-3 border-t border-slate-100 flex justify-end shrink-0 bg-slate-50/80">
          <button type="button" class="text-sm px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-600" data-task-detail-close>关闭</button>
        </div>
      </div>`;
    document.body.appendChild(root);
    const panel = root.querySelector(".bms4-modal-panel");
    wireModalFullscreen(root, panel);
    root.addEventListener("click", (e) => {
      if (e.target.closest("[data-task-detail-close]")) closeTaskDetail();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || root.classList.contains("hidden")) return;
      if (panel && panel.classList.contains("is-modal-fs")) {
        exitModalFullscreen(root);
        return;
      }
      closeTaskDetail();
    });
    return root;
  }

  function taskMetaItem(label, val, editAttrs) {
    const body = editAttrs ? wrapDetailEditHit(val, editAttrs) : val;
    return `<div><div class="text-[11px] text-slate-400">${label}</div><div class="text-sm text-slate-800 mt-0.5">${body}</div></div>`;
  }

  function listUrgesForTask(taskId) {
    if (!taskId || !BMS4.urges) return [];
    return (BMS4.urges || [])
      .filter((u) => u.taskId === taskId)
      .slice()
      .sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
  }

  function renderTaskChildList(kids) {
    const sorted = (kids || []).slice().sort((a, b) => {
      const la = BMS4.isTaskOverdue && BMS4.isTaskOverdue(a) ? 2 : BMS4.isTaskNearDue && BMS4.isTaskNearDue(a) ? 1 : 0;
      const lb = BMS4.isTaskOverdue && BMS4.isTaskOverdue(b) ? 2 : BMS4.isTaskNearDue && BMS4.isTaskNearDue(b) ? 1 : 0;
      return lb - la;
    });
    const rows = sorted.length
      ? sorted
          .map((c) => {
            const u = BMS4.userById(c.ownerId);
            const flag =
              BMS4.isTaskOverdue && BMS4.isTaskOverdue(c)
                ? "延期"
                : BMS4.isTaskNearDue && BMS4.isTaskNearDue(c)
                  ? "临期"
                  : "";
            const nameHtml = taskNameLink(c.name, { id: c.id });
            return `<tr class="border-t border-slate-100">
              <td class="px-3 py-2">${nameHtml}${
                flag ? ` <span class="text-[11px] text-rose-600">[${flag}]</span>` : ""
              }</td>
              <td class="px-3 py-2 whitespace-nowrap">${u ? escapeHtmlLite(u.name) : "—"}</td>
              <td class="px-3 py-2">${statusBadge(c.status)}</td>
              <td class="px-3 py-2">${escapeHtmlLite(c.priority || "—")}</td>
              <td class="px-3 py-2 whitespace-nowrap">${escapeHtmlLite(
                (BMS4.taskEndDate && BMS4.taskEndDate(c)) || c.endDate || c.deadline || "—"
              )}</td>
            </tr>`;
          })
          .join("")
      : `<tr><td colspan="5" class="px-3 py-8 text-center text-slate-400">暂无下级任务</td></tr>`;
    return `<div class="rounded-xl border border-slate-200 overflow-hidden">
      <div class="px-3 py-2 bg-slate-50 text-sm font-medium text-slate-800 flex justify-between">
        <span>下级任务</span><span class="text-xs text-slate-400 font-normal">共 ${sorted.length} 条 · 点子任务名称下钻</span>
      </div>
      <div class="overflow-auto max-h-56">
        <table class="w-full text-sm"><thead class="text-xs text-slate-500 bg-white sticky top-0">
          <tr><th class="px-3 py-2 text-left">任务</th><th class="px-3 py-2 text-left">处理人</th>
          <th class="px-3 py-2 text-left">状态</th><th class="px-3 py-2 text-left">优先级</th>
          <th class="px-3 py-2 text-left">截止</th></tr></thead>
          <tbody>${rows}</tbody></table>
      </div>
    </div>`;
  }

  function taskUrgeBlockHtml() {
    return `<div class="rounded-xl border border-slate-200 overflow-hidden" id="bms4-td-urge-wrap">
      <div class="px-3 py-2 bg-slate-50 text-sm font-medium text-slate-800 flex justify-between">
        <span>催办记录</span><span class="text-xs text-slate-400 font-normal">时间树</span>
      </div>
      <div class="px-4 py-3" id="bms4-td-urge"></div>
    </div>`;
  }

  function renderTaskUrgeBlock() {
    renderTimelineBox(
      document.getElementById("bms4-td-urge"),
      buildUrgeTimelineNodes(listUrgesForTask(_tdCtx.id)),
      `<div class="py-10 text-center text-sm text-slate-400 leading-relaxed">暂无催办记录<br/><span class="text-[11px] text-slate-300">从任务列表发起催办后在此查看</span></div>`
    );
  }

  function renderTaskDetailSide() {
    const logs =
      BMS4.getTaskChangeLogs && typeof BMS4.getTaskChangeLogs === "function"
        ? BMS4.getTaskChangeLogs(_tdCtx.id)
        : [];
    const nodes = (logs || []).map((l) => ({
      at: l.at || "",
      sortAt: l.at || "",
      title: escapeHtmlLite(l.field || "变更"),
      meta:
        escapeHtmlLite(l.operator || "—") +
        ` · <span class="text-slate-500">${escapeHtmlLite(l.from || "—")}</span> → <span class="font-medium text-slate-800">${escapeHtmlLite(
          l.to || "—"
        )}</span>`,
      body: escapeHtmlLite(l.note || ""),
      tone: "mute",
    }));
    renderTimelineBox(
      document.getElementById("bms4-td-log"),
      nodes,
      `<div class="py-10 text-center text-sm text-slate-400">暂无操作日志</div>`
    );
  }

  function tdCanEdit(opts, t) {
    if (opts && opts.canEdit === false) return false;
    if (t && t.status === "已关闭") return false;
    return !!(BMS4 && typeof BMS4.updateTask === "function");
  }

  function tdOwnerOptions(t) {
    const list = (BMS4.USERS || []).filter((u) => u.role !== "总经理");
    const scoped = t.dept ? list.filter((u) => u.dept === t.dept || u.id === t.ownerId) : list;
    return (scoped.length ? scoped : list).map((u) => ({
      value: u.id,
      label: u.name + (u.dept ? " · " + u.dept : ""),
    }));
  }

  function tdFieldDisplay(t, field) {
    const ou = BMS4.userById(t.ownerId);
    if (field === "name") return escapeHtmlLite(t.name || "—");
    if (field === "dept") return escapeHtmlLite(t.dept || "—");
    if (field === "source") return escapeHtmlLite(t.source || "—");
    if (field === "taskType") return escapeHtmlLite(t.taskType || "其他");
    if (field === "priority") return escapeHtmlLite(t.priority || "—");
    if (field === "status") return statusBadge(t.status);
    if (field === "ownerId") return ou ? escapeHtmlLite(ou.name) : "—";
    if (field === "startDate")
      return escapeHtmlLite((BMS4.taskStartDate && BMS4.taskStartDate(t)) || t.startDate || "—");
    if (field === "endDate")
      return escapeHtmlLite((BMS4.taskEndDate && BMS4.taskEndDate(t)) || t.endDate || t.deadline || "—");
    if (field === "completionNote") return escapeHtmlLite(t.completionNote || "—");
    if (field === "remark") return escapeHtmlLite(t.remark || "—");
    return "—";
  }

  function tdFieldEditorHtml(t, field) {
    const cls =
      "w-full border border-teal-200 rounded-lg px-2.5 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-100";
    if (field === "name") {
      return `<input type="text" class="${cls}" data-td-inline="${field}" value="${escapeAttr(t.name || "")}" />`;
    }
    if (field === "startDate" || field === "endDate") {
      const val =
        field === "startDate"
          ? (BMS4.taskStartDate && BMS4.taskStartDate(t)) || t.startDate || ""
          : (BMS4.taskEndDate && BMS4.taskEndDate(t)) || t.endDate || t.deadline || "";
      return `<input type="date" class="${cls}" data-td-inline="${field}" value="${escapeAttr(val)}" />`;
    }
    if (field === "completionNote" || field === "remark") {
      return `<textarea class="${cls} min-h-[88px] resize-y" data-td-inline="${field}">${escapeHtmlLite(
        t[field] || ""
      )}</textarea>`;
    }
    let opts = [];
    let cur = t[field];
    if (field === "dept") {
      opts = (BMS4.DEPTS || []).map((d) => ({ value: d, label: d }));
      cur = t.dept;
    } else if (field === "source") {
      opts = TD_SOURCES.map((x) => ({ value: x, label: x }));
    } else if (field === "taskType") {
      opts = TD_TASK_TYPES.map((x) => ({ value: x, label: x }));
    } else if (field === "priority") {
      opts = TD_PRIOS.map((x) => ({ value: x, label: x }));
    } else if (field === "status") {
      const list =
        t.status === "已完成" || t.status === "已关闭"
          ? TD_STATUSES
          : TD_STATUSES.filter((x) => x !== "已关闭");
      opts = list.map((x) => ({ value: x, label: x }));
    } else if (field === "ownerId") {
      opts = tdOwnerOptions(t);
      cur = t.ownerId;
    }
    return `<select class="${cls}" data-td-inline="${field}">${opts
      .map(
        (o) =>
          `<option value="${escapeAttr(o.value)}" ${o.value === cur ? "selected" : ""}>${escapeHtmlLite(
            o.label
          )}</option>`
      )
      .join("")}</select>`;
  }

  function tdEditableMeta(label, t, field, canEdit) {
    if (!canEdit) return taskMetaItem(label, tdFieldDisplay(t, field));
    if (_tdCtx.editingField === field) {
      return `<div><div class="text-[11px] text-slate-400">${label}</div><div class="mt-0.5">${tdFieldEditorHtml(
        t,
        field
      )}</div></div>`;
    }
    return taskMetaItem(label, tdFieldDisplay(t, field), `data-td-field="${escapeAttr(field)}" title="点击编辑"`);
  }

  function tdEditableTextBlock(label, t, field, canEdit) {
    if (_tdCtx.editingField === field && canEdit) {
      return `<div>
        <div class="text-[11px] text-slate-400">${label}</div>
        <div class="mt-1">${tdFieldEditorHtml(t, field)}</div>
      </div>`;
    }
    if (canEdit) {
      return `<div>
        <div class="text-[11px] text-slate-400">${label}</div>
        <div class="text-sm text-slate-800 mt-1 whitespace-pre-wrap leading-relaxed detail-edit-hit" data-td-field="${escapeAttr(
          field
        )}" title="点击编辑">${tdFieldDisplay(t, field)}</div>
      </div>`;
    }
    return `<div>
      <div class="text-[11px] text-slate-400">${label}</div>
      <div class="text-sm text-slate-800 mt-1 whitespace-pre-wrap leading-relaxed">${tdFieldDisplay(
        t,
        field
      )}</div>
    </div>`;
  }

  function saveTaskDetailField(taskId, field, rawVal) {
    const patch = {};
    if (field === "name") {
      const name = String(rawVal || "").trim();
      if (!name) {
        toast("任务名称不能为空", false);
        return false;
      }
      patch.name = name;
    } else if (field === "endDate") {
      patch.endDate = rawVal || "";
      patch.deadline = rawVal || "";
    } else if (field === "startDate" || field === "dept" || field === "source" || field === "taskType" || field === "priority" || field === "status" || field === "ownerId" || field === "completionNote" || field === "remark") {
      patch[field] = rawVal;
    } else {
      return false;
    }
    const r = BMS4.updateTask(taskId, patch);
    if (!r || !r.ok) {
      toast((r && r.reason) || "保存失败", false);
      return false;
    }
    toast("已保存");
    if (typeof _tdCtx.opts.onSaved === "function") _tdCtx.opts.onSaved(taskId);
    return true;
  }

  function bindTaskDetailInline(t, opts, canEdit) {
    const root = document.getElementById("bms4-task-detail-modal");
    if (!root) return;

    const focusInline = () => {
      const el = root.querySelector("[data-td-inline]");
      if (!el) return;
      el.focus();
      if (el.select && el.tagName === "INPUT" && el.type === "text") el.select();
      let done = false;
      const finish = (save) => {
        if (done) return;
        done = true;
        const field = el.getAttribute("data-td-inline");
        const val = el.value;
        _tdCtx.editingField = null;
        if (save) saveTaskDetailField(t.id, field, val);
        const latest = BMS4.taskItems.find((x) => x.id === t.id) || t;
        fillTaskDetail(latest, opts);
      };
      el.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          finish(false);
        }
        if (e.key === "Enter" && el.tagName !== "TEXTAREA") {
          e.preventDefault();
          finish(true);
        }
      });
      if (el.tagName === "SELECT") {
        el.addEventListener("change", () => finish(true));
        el.addEventListener("blur", () => setTimeout(() => finish(false), 120));
      } else {
        el.addEventListener("blur", () => setTimeout(() => finish(true), 120));
      }
    };

    if (canEdit) {
      root.querySelectorAll("[data-td-field]").forEach((el) => {
        el.onclick = (e) => {
          if (e.target.closest("a")) return;
          e.preventDefault();
          e.stopPropagation();
          _tdCtx.editingField = el.getAttribute("data-td-field");
          fillTaskDetail(t, opts);
        };
      });
      const titleEl = document.getElementById("bms4-td-title");
      if (titleEl) {
        if (_tdCtx.editingField === "name") {
          titleEl.innerHTML = tdFieldEditorHtml(t, "name");
          titleEl.classList.remove("detail-edit-hit");
          titleEl.onclick = null;
        } else {
          titleEl.classList.add("detail-edit-hit");
          titleEl.title = "点击编辑名称";
          titleEl.style.display = "inline-block";
          titleEl.textContent = t.name;
          titleEl.onclick = (e) => {
            e.stopPropagation();
            _tdCtx.editingField = "name";
            fillTaskDetail(t, opts);
          };
        }
      }
      if (_tdCtx.editingField) setTimeout(focusInline, 0);
    }

    root.querySelectorAll("[data-td-open-task]").forEach((el) => {
      el.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        _tdCtx.editingField = null;
        openTaskDetail(el.getAttribute("data-td-open-task"), opts);
      };
    });
    root.querySelectorAll("#bms4-td-body [data-task-detail]").forEach((el) => {
      el.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        _tdCtx.editingField = null;
        openTaskDetail(el.getAttribute("data-task-detail"), opts);
      };
    });

    const delBtn = document.getElementById("bms4-td-del");
    if (delBtn) {
      delBtn.onclick = () => {
        const name = t.name || "该任务";
        if (!confirm("确认删除任务「" + name + "」？")) return;
        if (typeof opts.onDelete === "function") {
          opts.onDelete(t.id);
          return;
        }
        const r = BMS4.removeTask ? BMS4.removeTask(t.id) : { ok: false, reason: "无删除能力" };
        if (!r || !r.ok) return toast((r && r.reason) || "删除失败", false);
        toast("已删除");
        closeTaskDetail();
        if (typeof opts.onSaved === "function") opts.onSaved(t.id);
      };
    }
  }

  function fillTaskDetail(t, opts) {
    opts = opts || {};
    ensureRowOpsStyles();
    const isTemp = BMS4.isTempTask ? BMS4.isTempTask(t) : !t.annualId;
    const ou = BMS4.userById(t.ownerId);
    const plan = !isTemp && t.annualId ? BMS4.planById(t.annualId) : null;
    const parent = t.parentId ? BMS4.taskItems.find((x) => x.id === t.parentId) : null;
    const kids = BMS4.taskItems.filter((x) => x.parentId === t.id);
    const atts = Array.isArray(t.attachments) ? t.attachments : [];
    const hours = BMS4.taskWorkHours ? BMS4.taskWorkHours(t) : 0;
    const canEdit = tdCanEdit(opts, t);
    const canEditEnd = canEdit && !!(BMS4.canEditTaskEndDate && BMS4.canEditTaskEndDate(t));
    const keepEdit = _tdCtx.id === t.id ? _tdCtx.editingField : null;
    const keepFollow = _tdCtx.id === t.id ? !!_tdCtx.followComposing : false;
    _tdCtx = { id: t.id, opts: opts, editingField: keepEdit, followComposing: keepFollow };
    _tdTimelineTab = "log";

    document.getElementById("bms4-td-bread").innerHTML = isTemp
      ? "临时任务"
      : plan
        ? planNameLink(plan.name, {
            id: plan.id,
            kind: "dept",
            className: "text-teal-700 hover:underline",
          }) + ' <span class="text-slate-300">/</span> 当前任务'
        : "关联计划任务";
    document.getElementById("bms4-td-title").textContent = t.name;
    document.getElementById("bms4-td-sub").textContent =
      (t.dept || "") +
      " · " +
      (ou ? ou.name : "—") +
      " · " +
      (t.status || "—") +
      (canEdit ? " · 点击字段可原地编辑" : "");

    let actions = "";
    if (canEdit && typeof opts.onDelete === "function") {
      actions += `<button type="button" class="text-sm px-3 py-1.5 rounded-xl border border-rose-100 bg-white text-rose-600" id="bms4-td-del"><i class="fa-regular fa-trash-can mr-1"></i>删除</button>`;
    }
    document.getElementById("bms4-td-actions").innerHTML = actions;

    const planBlock = `<div class="rounded-xl border border-slate-200 p-4">
      <div class="text-sm font-medium text-slate-800 mb-3">关联计划</div>
      <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
        ${taskMetaItem(
          "类别",
          isTemp
            ? '<span class="inline-flex px-2 py-0.5 rounded text-xs border bg-slate-50 text-slate-600 border-slate-200">临时</span>'
            : '<span class="inline-flex px-2 py-0.5 rounded text-xs border bg-slate-50 text-slate-600 border-slate-200">关联计划</span>'
        )}
        ${taskMetaItem(
          "归属计划",
          plan ? planNameLink(plan.name, { id: plan.id, kind: "dept" }) : "—（临时任务）"
        )}
        ${taskMetaItem(
          "计划路径",
          plan && BMS4.planPathLabel ? escapeHtmlLite(BMS4.planPathLabel(plan.id) || plan.name) : "—"
        )}
        ${taskMetaItem(
          "上级任务",
          parent
            ? `<a href="javascript:void(0)" class="text-teal-700 hover:underline" data-td-open-task="${escapeAttr(
                parent.id
              )}">${escapeHtmlLite(parent.name)}</a>`
            : "—"
        )}
        ${tdEditableMeta("部门", t, "dept", canEdit)}
        ${tdEditableMeta("来源", t, "source", canEdit)}
      </div>
    </div>`;

    const basicBlock = `<div class="rounded-xl border border-slate-200 p-4">
      <div class="text-sm font-medium text-slate-800 mb-3">任务基本信息</div>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
        ${tdEditableMeta("任务类型", t, "taskType", canEdit)}
        ${tdEditableMeta("优先级", t, "priority", canEdit)}
        ${tdEditableMeta("状态", t, "status", canEdit)}
        ${tdEditableMeta("处理人", t, "ownerId", canEdit)}
        ${tdEditableMeta("开始日", t, "startDate", canEdit)}
        ${tdEditableMeta("结束日", t, "endDate", canEditEnd)}
        ${taskMetaItem("耗费工时", hours ? hours + "h" : "—")}
        ${taskMetaItem("创建时间", escapeHtmlLite(t.createdAt || "—"))}
      </div>
      ${
        atts.length
          ? `<div class="mt-4 pt-3 border-t border-slate-100">
              <div class="text-[11px] text-slate-400 mb-2">附件 · ${atts.length} 个</div>
              <ul class="space-y-1.5 text-sm text-slate-700">${atts
                .map(
                  (a) =>
                    `<li class="flex items-center gap-2"><i class="fa-regular fa-file text-slate-400"></i><span>${escapeHtmlLite(
                      a.name || a
                    )}</span></li>`
                )
                .join("")}</ul>
            </div>`
          : ""
      }
    </div>`;

    document.getElementById("bms4-td-body").innerHTML =
      basicBlock +
      planBlock +
      renderTaskChildList(kids) +
      `<div id="bms4-td-follow-wrap"></div>` +
      taskUrgeBlockHtml();

    renderTaskUrgeBlock();
    renderTaskDetailSide();
    bindTaskDetailInline(t, opts, canEdit);
    renderTaskFollowSection(t.id, canEdit);
  }

  function renderTaskFollowSection(taskId, canEdit) {
    const box = document.getElementById("bms4-td-follow-wrap");
    if (!box) return;
    const list =
      BMS4.listTaskFollowUps && typeof BMS4.listTaskFollowUps === "function"
        ? BMS4.listTaskFollowUps(taskId)
        : [];
    const composing = !!_tdCtx.followComposing && canEdit;

    let head = "";
    if (canEdit) {
      head = composing
        ? `<div class="rounded-xl border border-teal-200 bg-white p-3 mb-3">
            <div class="text-xs font-medium text-slate-700 mb-2">新增跟进</div>
            <textarea id="bms4-td-follow-text" class="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm bg-white min-h-[100px] resize-y" placeholder="填写本次跟进内容…"></textarea>
            <div class="flex gap-2 mt-2">
              <button type="button" id="bms4-td-follow-save" class="flex-1 text-sm px-3 py-2 rounded-xl text-white" style="background:#0f766e">确认新增</button>
              <button type="button" id="bms4-td-follow-cancel" class="text-sm px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-600">取消</button>
            </div>
          </div>`
        : `<button type="button" id="bms4-td-follow-add" class="w-full mb-3 text-sm px-3 py-2.5 rounded-xl border border-dashed border-teal-300 bg-teal-50/60 text-teal-800 hover:bg-teal-50 inline-flex items-center justify-center gap-1.5">
            <i class="fa-solid fa-plus text-[11px]"></i>新增跟进
          </button>`;
    }

    let tree = "";
    if (list.length) {
      tree = list
        .map((fu, i) => {
          const who = BMS4.userById(fu.createdBy);
          return timelineItemHtml({
            title: "跟进记录",
            at: fu.createdAt || "",
            meta: escapeHtmlLite((who && who.name) || "—"),
            body: escapeHtmlLite(fu.followText || ""),
            tone: "",
            isLast: i === list.length - 1,
          });
        })
        .join("");
    } else {
      tree = `<div class="rounded-xl border border-dashed border-slate-200 bg-white px-3 py-8 text-center">
        <div class="text-sm text-slate-400">暂无跟进记录</div>
        ${
          canEdit && !composing
            ? `<button type="button" id="bms4-td-follow-add-empty" class="mt-3 text-sm text-teal-700 hover:underline">点击新增第一条</button>`
            : ""
        }
      </div>`;
    }

    box.innerHTML = `<div class="rounded-xl border border-slate-200 p-4">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <div class="text-sm font-medium text-slate-800">跟进记录</div>
          <div class="text-[11px] text-slate-400 mt-0.5">事件树 · 每条带时间与作者 · 共 ${list.length} 条</div>
        </div>
      </div>
      ${head}
      <div class="px-1">${tree}</div>
    </div>`;

    const refresh = () => {
      const latest = BMS4.taskItems.find((x) => x.id === taskId);
      if (latest) fillTaskDetail(latest, _tdCtx.opts || {});
      else renderTaskFollowSection(taskId, canEdit);
    };
    const btnAdd = document.getElementById("bms4-td-follow-add");
    if (btnAdd) {
      btnAdd.onclick = () => {
        _tdCtx.followComposing = true;
        renderTaskFollowSection(taskId, canEdit);
      };
    }
    const btnEmpty = document.getElementById("bms4-td-follow-add-empty");
    if (btnEmpty) {
      btnEmpty.onclick = () => {
        _tdCtx.followComposing = true;
        renderTaskFollowSection(taskId, canEdit);
      };
    }
    const btnCancel = document.getElementById("bms4-td-follow-cancel");
    if (btnCancel) {
      btnCancel.onclick = () => {
        _tdCtx.followComposing = false;
        renderTaskFollowSection(taskId, canEdit);
      };
    }
    const btnSave = document.getElementById("bms4-td-follow-save");
    if (btnSave) {
      btnSave.onclick = () => {
        const ta = document.getElementById("bms4-td-follow-text");
        const text = ta ? ta.value.trim() : "";
        if (!text) return toast("请填写跟进内容", false);
        if (!BMS4.addTaskFollowUp) return toast("跟进能力未就绪", false);
        const u = BMS4.getRoleUser && BMS4.getRoleUser();
        BMS4.addTaskFollowUp(taskId, text, u && u.id);
        _tdCtx.followComposing = false;
        toast("已新增跟进");
        if (typeof _tdCtx.opts.onSaved === "function") _tdCtx.opts.onSaved(taskId);
        refresh();
      };
    }
  }

  /** 任务详情大弹窗；opts: { canEdit?, onDelete?, onSaved? } — 查看/编辑同页，不跳编辑弹窗 */
  function openTaskDetail(id, opts) {
    if (!id || typeof BMS4 === "undefined") return;
    const t = BMS4.taskItems.find((x) => x.id === id);
    if (!t) {
      toast("未找到该任务", false);
      return;
    }
    const root = ensureTaskDetailModal();
    const nextOpts = opts || _tdCtx.opts || {};
    if (_tdCtx.id !== id) {
      _tdCtx.editingField = null;
      _tdCtx.followComposing = false;
    }
    fillTaskDetail(t, nextOpts);
    exitModalFullscreen(root);
    root.classList.remove("hidden");
    root.classList.add("flex");
    document.body.style.overflow = "hidden";
  }

  function closeTaskDetail() {
    const root = document.getElementById("bms4-task-detail-modal");
    if (!root) return;
    exitModalFullscreen(root);
    root.classList.add("hidden");
    root.classList.remove("flex");
    document.body.style.overflow = "";
  }

  /** 可点击任务名称 → 大弹窗详情 */
  function taskNameLink(text, opts) {
    opts = opts || {};
    const id = opts.id;
    if (!id) return escapeHtmlLite(text == null ? "—" : text);
    const cls =
      opts.className || "text-teal-700 hover:underline cursor-pointer font-medium leading-snug";
    const title = opts.title != null ? opts.title : "查看任务详情";
    return (
      `<a href="javascript:void(0)" role="button" class="${cls}" title="${escapeAttr(title)}" ` +
      `data-task-detail="${escapeAttr(id)}" ` +
      `onclick="event.preventDefault();event.stopPropagation();BMSUI.openTaskDetail(this.getAttribute('data-task-detail'))">` +
      `${escapeHtmlLite(text == null ? "—" : text)}</a>`
    );
  }

  function toast(msg, ok) {
    let el = document.getElementById("bms4-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "bms4-toast";
      el.className =
        "fixed top-4 right-4 z-[100] hidden px-4 py-3 rounded-xl text-sm text-white shadow-lg";
      document.body.appendChild(el);
    }
    el.style.background = ok === false ? "#ef4444" : "#0f766e";
    el.textContent = msg;
    el.classList.remove("hidden");
    setTimeout(() => el.classList.add("hidden"), 2200);
  }

  function openModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    const panel =
      m.querySelector(":scope > .relative") ||
      m.querySelector(".relative.bg-white") ||
      m.querySelector(".bg-white.rounded-2xl");
    if (panel) wireModalFullscreen(m, panel);
    exitModalFullscreen(m);
    m.classList.remove("hidden");
    m.classList.add("flex");
  }
  function closeModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    exitModalFullscreen(m);
    m.classList.add("hidden");
    m.classList.remove("flex");
  }

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const openFs = document.querySelector(".bms4-modal-panel.is-modal-fs");
    if (!openFs) return;
    const host = openFs.closest(".bms4-modal-overlay, .fixed.inset-0");
    if (host && !host.classList.contains("hidden")) {
      exitModalFullscreen(host);
      e.stopPropagation();
    }
  });

  /** 优先打开本版本目录内自包含 prd.html（与 docs 同步）；pages 下用 ../prd.html */
  function prdDocHref() {
    const p = String(location.pathname || location.href || "").replace(/\\/g, "/");
    if (/\/pages\//i.test(p)) return "../prd.html";
    return "prd.html";
  }

  function ensureTableHeadStyles() {
    if (document.getElementById("bms4-table-head-style")) return;
    const st = document.createElement("style");
    st.id = "bms4-table-head-style";
    st.textContent = "table thead th, table thead th .col-head { white-space: nowrap; }";
    document.head.appendChild(st);
  }

  function mount() {
    ensureTableHeadStyles();
    const user = BMS4.getRoleUser();
    const nav = NAV[user.role] || NAV["员工"];
    const main = document.getElementById("page-main");
    const root = document.getElementById("app-root");
    if (!root || !main) return;

    let navHtml = "";
    nav.forEach((g) => {
      navHtml += `<div class="px-4 pt-4 pb-1 text-[11px] uppercase tracking-wider text-slate-500">${g.group}</div>`;
      g.items.forEach((it) => {
        const active = it.id === pageId;
        navHtml += `<a href="${it.href}" class="mx-2 mb-1 flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm ${
          active ? "bg-teal-700 text-white" : "text-slate-300 hover:bg-slate-800 hover:text-white"
        }"><i class="fa-solid ${it.icon} w-4 text-center opacity-80"></i><span>${it.name}</span></a>`;
      });
    });

    const opts = BMS4.USERS.map(
      (u) =>
        `<option value="${u.id}" ${u.id === user.id ? "selected" : ""}>${u.role} · ${u.name}（${u.dept}）</option>`
    ).join("");

    root.innerHTML = `
      <div class="min-h-screen flex bg-slate-50 text-slate-800">
        <aside class="w-60 shrink-0 bg-slate-900 text-slate-200 flex flex-col">
          <div class="px-4 py-5 border-b border-slate-800">
            <div class="text-white font-semibold text-sm">经营管理系统</div>
            <div class="text-xs text-slate-400 mt-1">v4.3.0 · PC 原型</div>
          </div>
          <nav class="flex-1 overflow-y-auto pb-4">${navHtml}</nav>
          <div class="mt-auto border-t border-slate-800 px-3 py-3 space-y-1">
            <a href="${prdDocHref()}" target="_blank" rel="noopener"
              class="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm text-teal-300 hover:bg-slate-800 hover:text-teal-200">
              <i class="fa-solid fa-book-open w-4 text-center opacity-80"></i><span>本版 PRD</span>
            </a>
            <a href="../index.html" class="flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-slate-400 hover:bg-slate-800 hover:text-white">
              <i class="fa-solid fa-arrow-left w-4 text-center opacity-80"></i><span>返回版本入口</span>
            </a>
          </div>
        </aside>
        <div class="flex-1 min-w-0 flex flex-col">
          <header class="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-6 gap-4">
            <div class="text-sm font-medium text-slate-900">${title}</div>
            <div class="flex items-center gap-3">
              <button type="button" id="btnResetDemo" class="text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-teal-700 hover:border-teal-200 bg-white" title="清除本机演示改动，恢复初始种子数据">恢复演示种子</button>
              <label class="text-xs text-slate-500">视角切换</label>
              <select id="roleSwitch" class="text-sm border border-slate-200 rounded-xl px-3 py-1.5 bg-white max-w-xs">${opts}</select>
            </div>
          </header>
          <main class="flex-1 overflow-auto">
            <div class="max-w-7xl mx-auto px-6 py-6" id="shell-content"></div>
          </main>
        </div>
      </div>`;

    const shell = document.getElementById("shell-content");
    shell.appendChild(main);
    main.classList.remove("hidden");

    document.getElementById("roleSwitch").addEventListener("change", (e) => {
      BMS4.setRoleUser(e.target.value);
      location.reload();
    });
    const btnReset = document.getElementById("btnResetDemo");
    if (btnReset) {
      btnReset.addEventListener("click", () => {
        if (!confirm("确认恢复演示种子？本机已编辑的演示数据将被清除。")) return;
        if (BMS4.resetDemoData) BMS4.resetDemoData();
        toast("已恢复演示种子");
        setTimeout(() => location.reload(), 400);
      });
    }
  }

  /** 表尾行操作样式（注入一次）：右侧三点菜单 */
  function ensureRowOpsStyles() {
    if (document.getElementById("bms4-row-ops-style")) return;
    const style = document.createElement("style");
    style.id = "bms4-row-ops-style";
    style.textContent = `
      .row-ops { display: inline-flex; align-items: center; white-space: nowrap; position: relative; vertical-align: middle; margin-left: 2px; }
      .row-ops-more { position: relative; display: inline-flex; align-items: center; }
      .row-ops-toggle {
        width: 22px; height: 22px; border: none; border-radius: 6px; background: transparent;
        color: #94a3b8; cursor: pointer; display: inline-flex; align-items: center; justify-content: center;
        font-size: 13px; line-height: 1; padding: 0; vertical-align: middle;
      }
      .row-ops-toggle:hover { background: #f1f5f9; color: #0f766e; }
      .row-ops-more.is-open .row-ops-toggle { background: #ecfdf5; color: #0f766e; }
      .row-ops-menu {
        position: absolute; left: 0; top: calc(100% + 4px); z-index: 50; min-width: 140px;
        background: #fff; border: 1px solid #e8eaed; border-radius: 10px;
        box-shadow: 0 8px 24px rgba(15,23,42,0.12); padding: 6px; display: none;
      }
      .row-ops-more.is-open .row-ops-menu { display: block; }
      .row-ops-menu.is-portal {
        position: fixed; display: block; z-index: 90; min-width: 140px;
      }
      .row-ops-menu-item {
        width: 100%; text-align: left; border: none; background: transparent; border-radius: 8px;
        padding: 8px 10px; font-size: 13px; color: #334155; cursor: pointer; display: block;
      }
      .row-ops-menu-item:hover { background: #f1f5f9; }
      .row-ops-menu-item.is-danger { color: #c5221f; }
      .row-ops-menu-item.is-danger:hover { background: #fef2f2; }
      .detail-edit-hit {
        cursor: pointer; border-radius: 6px; padding: 2px 4px; margin: -2px -4px;
        transition: background 0.12s ease;
      }
      .detail-edit-hit:hover { background: #f0fdfa; box-shadow: inset 0 0 0 1px #99f6e4; }
      .detail-edit-hit::after {
        content: "\\f303"; font-family: "Font Awesome 6 Free"; font-weight: 900;
        font-size: 10px; color: #94a3b8; margin-left: 6px; opacity: 0;
      }
      .detail-edit-hit:hover::after { opacity: 1; color: #0f766e; }
    `;
    document.head.appendChild(style);
    if (!window.__bms4RowOpsDocBound) {
      window.__bms4RowOpsDocBound = true;
      document.addEventListener("click", () => closeAllRowOpsMenus());
      window.addEventListener("resize", () => closeAllRowOpsMenus());
      window.addEventListener("scroll", () => closeAllRowOpsMenus(), true);
    }
  }

  function restoreOpsMenu(wrap) {
    if (!wrap) return;
    const menu = wrap._opsMenu || wrap.querySelector(".row-ops-menu");
    if (!menu) return;
    menu.classList.remove("is-portal");
    menu.style.left = "";
    menu.style.top = "";
    menu.style.right = "";
    if (menu.parentNode !== wrap) wrap.appendChild(menu);
    wrap._opsMenu = menu;
  }

  function closeAllRowOpsMenus() {
    document.querySelectorAll(".row-ops-more.is-open").forEach((el) => {
      el.classList.remove("is-open");
      restoreOpsMenu(el);
    });
    document.querySelectorAll(".row-ops-menu.is-portal").forEach((menu) => {
      const wrap = menu._opsWrap;
      if (wrap) {
        wrap.classList.remove("is-open");
        restoreOpsMenu(wrap);
      } else if (menu.parentNode === document.body) {
        menu.remove();
      }
    });
  }

  function placeOpsMenu(wrap) {
    const btn = wrap.querySelector("[data-ops-toggle]");
    const menu = wrap.querySelector(".row-ops-menu") || wrap._opsMenu;
    if (!btn || !menu) return;
    wrap._opsMenu = menu;
    menu._opsWrap = wrap;
    document.body.appendChild(menu);
    menu.classList.add("is-portal");
    menu.onclick = function (ev) { ev.stopPropagation(); };
    const br = btn.getBoundingClientRect();
    const mw = Math.max(menu.offsetWidth, 140);
    const mh = menu.offsetHeight || 40;
    let left = br.right - mw;
    if (left < 8) left = 8;
    if (left + mw > window.innerWidth - 8) left = Math.max(8, window.innerWidth - mw - 8);
    let top = br.bottom + 4;
    if (top + mh > window.innerHeight - 8) top = Math.max(8, br.top - mh - 4);
    menu.style.left = left + "px";
    menu.style.top = top + "px";
  }

  /**
   * 表尾行操作：右侧三点 ⋯，点击展开菜单（不含「查看」）
   * items: [{ label, attrs?, danger? }]
   */
  function rowOpsHtml(items) {
    ensureRowOpsStyles();
    const list = (items || []).filter((it) => it && it.label && String(it.label).trim() !== "查看");
    if (!list.length) return "";
    const menuItems = list
      .map((it) => {
        const danger = it.danger ? " is-danger" : "";
        return `<button type="button" class="row-ops-menu-item${danger}" ${it.attrs || ""}>${escapeHtmlLite(
          it.label
        )}</button>`;
      })
      .join("");
    return `<div class="row-ops"><span class="row-ops-more" data-ops-more>
      <button type="button" class="row-ops-toggle" data-ops-toggle title="更多操作" aria-label="更多操作">
        <i class="fa-solid fa-ellipsis"></i>
      </button>
      <div class="row-ops-menu">${menuItems}</div>
    </span></div>`;
  }

  function bindRowOps(root) {
    ensureRowOpsStyles();
    closeAllRowOpsMenus();
    const scope = root || document;
    scope.querySelectorAll("[data-ops-toggle]").forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const wrap = btn.closest("[data-ops-more]");
        if (!wrap) return;
        const open = wrap.classList.contains("is-open");
        closeAllRowOpsMenus();
        if (!open) {
          wrap.classList.add("is-open");
          placeOpsMenu(wrap);
        }
      };
    });
    scope.querySelectorAll(".row-ops-menu-item").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        closeAllRowOpsMenus();
      });
    });
  }

  function requestEditPlan(id, kind) {
    window.dispatchEvent(
      new CustomEvent("bms4:request-edit-plan", { detail: { id: id, kind: kind || "dept" } })
    );
  }

  function requestEditTask(id) {
    window.dispatchEvent(new CustomEvent("bms4:request-edit-task", { detail: { id: id } }));
  }

  function wrapDetailEditHit(html, attrs) {
    ensureRowOpsStyles();
    return `<span class="detail-edit-hit" ${attrs || ""} title="点击编辑">${html}</span>`;
  }

  window.BMSUI = {
    statusBadge,
    toast,
    openModal,
    closeModal,
    mount,
    resolvePlanKind,
    planDetailHref,
    planNameLink,
    openPlanDetail,
    closePlanDetail,
    promptConvertPlanToTask,
    taskNameLink,
    openTaskDetail,
    closeTaskDetail,
    rowOpsHtml,
    bindRowOps,
    requestEditPlan,
    requestEditTask,
    wrapDetailEditHit,
    escapeAttr,
    escapeHtml: escapeHtmlLite,
  };

  document.addEventListener("DOMContentLoaded", mount);
})();
