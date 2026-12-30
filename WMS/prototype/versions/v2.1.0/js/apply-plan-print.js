(function (global) {
  var COMPANY = "武穴港多式联运投资发展有限公司";

  var PLANS = {
    JH202606090001: {
      no: "JH202606090001",
      name: "六月办公物资计划",
      type: "一般计划",
      status: "已完成",
      rawStatus: "审核通过",
      reporter: "李四",
      department: "设备部",
      applyDate: "2026-06-05",
      createdAt: "2026-06-05",
      needDate: "2026-06-20",
      overdue: true,
      remark: "六月各部门办公耗材与常用工具补货。",
      handler: "李四",
      approvals: [
        { role: "经办部门意见", name: "张主任", opinion: "同意", date: "2026-06-06" },
        { role: "分管领导意见", name: "王副总", opinion: "同意", date: "2026-06-07" },
        { role: "主管领导意见", name: "赵总", opinion: "同意", date: "2026-06-09" }
      ],
      lines: [
        { name: "打印纸 A4", spec: "70g/500张", unit: "箱", qty: "20", note: "行政库补货" },
        { name: "电钻", spec: "工业级", unit: "台", qty: "2", note: "" },
        { name: "润滑油", spec: "CD 15W-40", unit: "桶", qty: "5", note: "码头设备保养" }
      ]
    },
    JJJH202606080003: {
      no: "JJJH202606080003",
      name: "应急防汛物资",
      type: "急件计划",
      status: "审核中",
      rawStatus: "审核中",
      reporter: "李四",
      department: "设备部",
      applyDate: "2026-06-08",
      createdAt: "2026-06-08",
      needDate: "2026-06-10",
      overdue: false,
      remark: "汛期现场抽排与防护物资紧急补充。",
      handler: "",
      approvals: [],
      lines: [
        { name: "润滑油", spec: "CI-4 20W-50", unit: "桶", qty: "4", note: "泵站急用" }
      ]
    },
    JH202612280001: {
      no: "JH202612280001",
      name: "元旦值班耗材计划",
      type: "一般计划",
      status: "草稿",
      rawStatus: "草稿",
      reporter: "李四",
      department: "设备部",
      applyDate: "2026-12-28",
      createdAt: "2026-12-28",
      needDate: "2026-12-31",
      overdue: false,
      remark: "",
      handler: "",
      approvals: [],
      lines: [
        { name: "打印纸 A4", spec: "70g/500张", unit: "箱", qty: "10", note: "" }
      ]
    },
    JJJH202612290002: {
      no: "JJJH202612290002",
      name: "码头抢修急件",
      type: "急件计划",
      status: "审核失败",
      rawStatus: "审核失败",
      reporter: "王五",
      department: "维保部",
      applyDate: "2026-12-29",
      createdAt: "2026-12-29",
      needDate: "2026-12-30",
      overdue: false,
      remark: "夜班抢修需立即更换工具。",
      handler: "",
      approvals: [],
      lines: [
        { name: "电钻", spec: "重载级", unit: "台", qty: "2", note: "现场已无备用" }
      ]
    }
  };

  function qs(name) {
    return new URLSearchParams(window.location.search).get(name) || "";
  }

  function formatCnDate(iso) {
    if (!iso) return "";
    var p = String(iso).split("-");
    if (p.length !== 3) return iso;
    return p[0] + "年" + p[1] + "月" + p[2] + "日";
  }

  function canPrint(plan) {
    return plan && (plan.rawStatus === "审核通过" || plan.status === "已完成");
  }

  function getPlan(no) {
    return PLANS[no] || null;
  }

  function emptyDash(v) {
    return v ? v : "";
  }

  function renderView() {
    var no = qs("no") || "JH202606090001";
    var back = qs("back") || "apply_plan_list.html";
    var plan = getPlan(no);
    var missing = document.querySelector("[data-plan-missing]");
    var body = document.querySelector("[data-plan-view]");
    if (!plan) {
      if (missing) missing.classList.remove("hidden");
      if (body) body.classList.add("hidden");
      return;
    }
    document.querySelectorAll("[data-plan-field]").forEach(function (el) {
      var key = el.getAttribute("data-plan-field");
      el.textContent = plan[key] == null || plan[key] === "" ? "—" : plan[key];
    });
    var printBtn = document.querySelector("[data-plan-print]");
    if (printBtn) {
      if (canPrint(plan)) {
        printBtn.hidden = false;
        printBtn.removeAttribute("hidden");
        printBtn.setAttribute("href", "apply_plan_print.html?no=" + encodeURIComponent(plan.no) + "&back=" + encodeURIComponent("apply_plan_view.html?no=" + plan.no + "&back=" + back));
      } else {
        printBtn.hidden = true;
        printBtn.setAttribute("hidden", "hidden");
      }
    }
    document.querySelectorAll("[data-plan-back]").forEach(function (a) {
      a.setAttribute("href", back);
    });
    var tbody = document.querySelector("[data-plan-lines]");
    if (tbody) {
      tbody.innerHTML = plan.lines.map(function (line, i) {
        return "<tr class=\"border-t border-slate-100\">" +
          "<td class=\"px-3 py-2.5 text-sm text-slate-700\">" + (i + 1) + "</td>" +
          "<td class=\"px-3 py-2.5 text-sm text-slate-800\">" + line.name + "</td>" +
          "<td class=\"px-3 py-2.5 text-sm text-slate-700\">" + line.spec + "</td>" +
          "<td class=\"px-3 py-2.5 text-sm text-slate-700\">" + line.unit + "</td>" +
          "<td class=\"px-3 py-2.5 text-sm font-medium text-slate-900\">" + line.qty + "</td>" +
          "<td class=\"px-3 py-2.5 text-sm text-slate-700\">" + (line.note || "—") + "</td>" +
          "</tr>";
      }).join("");
    }
    var titleEl = document.getElementById("wms-modal-title");
    if (titleEl) titleEl.textContent = "物资计划 · " + plan.name;
  }

  function approvalCell(step) {
    if (!step || !step.name) return "";
    return step.name + (step.opinion ? "（" + step.opinion + "）" : "");
  }

  function renderPrint() {
    var no = qs("no");
    var back = qs("back") || "apply_plan_list.html";
    var plan = getPlan(no);
    var deny = document.querySelector("[data-print-deny]");
    var sheetWrap = document.querySelector("[data-print-wrap]");
    document.querySelectorAll("[data-print-back]").forEach(function (el) {
      if (el.tagName === "A") el.setAttribute("href", back);
    });
    if (!plan || !canPrint(plan)) {
      if (deny) deny.classList.remove("hidden");
      if (sheetWrap) sheetWrap.classList.add("hidden");
      return;
    }
    if (deny) deny.classList.add("hidden");
    if (sheetWrap) sheetWrap.classList.remove("hidden");

    var setText = function (sel, val) {
      var el = document.querySelector(sel);
      if (el) el.textContent = val;
    };
    setText("[data-print-company]", COMPANY);
    setText("[data-print-no]", plan.no);
    setText("[data-print-dept]", "默认部门");
    setText("[data-print-date]", "2026年12月30日");
    setText("[data-print-handler]", "");

    ["dept", "div", "chief"].forEach(function (key) {
      setText("[data-print-" + key + "-name]", "贾洪波");
      setText("[data-print-" + key + "-date]", "2026年12月30日");
    });

    var tbody = document.querySelector("[data-print-lines]");
    if (tbody) {
      tbody.innerHTML = "<tr>" +
        "<td>螺栓</td>" +
        "<td>耗材类/D2 紧固与传动件/国标8.8级M22*100<br>外六角半螺纹螺栓</td>" +
        "<td>只</td>" +
        "<td class=\"num\">2</td>" +
        "<td></td>" +
        "</tr>";
    }
  }

  function bindPrintButton() {
    var btn = document.querySelector("[data-print-go]");
    if (btn) {
      btn.addEventListener("click", function () {
        window.print();
      });
    }
  }

  global.WMS_APPLY_PLAN_PRINT = {
    plans: PLANS,
    getPlan: getPlan,
    canPrint: canPrint,
    renderView: renderView,
    renderPrint: renderPrint,
    bindPrintButton: bindPrintButton
  };

  document.addEventListener("DOMContentLoaded", function () {
    if (document.body.getAttribute("data-plan-page") === "view") renderView();
    if (document.body.getAttribute("data-plan-page") === "print") {
      renderPrint();
      bindPrintButton();
    }
  });
})(window);
