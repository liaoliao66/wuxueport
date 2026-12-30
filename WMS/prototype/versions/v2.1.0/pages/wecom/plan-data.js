(function (global) {
  var STORE_KEY = "wms-v210-plans";
  var DRAFT_KEY = "wms-v210-form-draft";
  var PICK_KEY = "wms-v210-picked";
  var TODAY = "2026-12-30";

  var CATALOG = [
    { code: "HC-00089", name: "打印纸 A4", spec: "70g/500张", major: "耗材-办公耗材", minor: "办公用纸", price: "120.00", stock: "170", unit: "箱", path: "耗材类 / 办公耗材" },
    { code: "LA-00456", name: "电钻", spec: "家用级", major: "资产-类资产", minor: "电动工具", price: "480.00", stock: "2", unit: "台", path: "资产类 / 类资产" },
    { code: "LA-00456", name: "电钻", spec: "工业级", major: "资产-类资产", minor: "电动工具", price: "680.00", stock: "3", unit: "台", path: "资产类 / 类资产" },
    { code: "LA-00456", name: "电钻", spec: "重载级", major: "资产-类资产", minor: "电动工具", price: "980.00", stock: "1", unit: "台", path: "资产类 / 类资产" },
    { code: "GD001001-006", name: "润滑油", spec: "CD 15W-40", major: "耗材-生产耗材", minor: "设备-配件", price: "280.00", stock: "10", unit: "桶", path: "耗材类 / 生产耗材" },
    { code: "GD001001-006", name: "润滑油", spec: "CI-4 20W-50", major: "耗材-生产耗材", minor: "设备-配件", price: "360.00", stock: "5", unit: "桶", path: "耗材类 / 生产耗材" },
    { code: "GD001001-001", name: "抓斗", spec: "4m³-Q345B", major: "资产-固定资产", minor: "设备-配件", price: "10000.00", stock: "—", unit: "个", path: "资产类 / 固定资产" },
    { code: "GD001001-002", name: "料斗", spec: "10m³移动式", major: "资产-固定资产", minor: "设备-配件", price: "10000.00", stock: "—", unit: "个", path: "资产类 / 固定资产" }
  ];

  var SEED = [
    {
      no: "JH202606090001",
      name: "六月办公物资计划",
      type: "一般计划",
      amount: "3760.00",
      remark: "六月各部门办公耗材与常用工具补货。",
      status: "审核通过",
      createdAt: "2026-06-05",
      overdue: true,
      lines: [
        { code: "HC-00089", name: "打印纸 A4", spec: "70g/500张", major: "耗材-办公耗材", minor: "办公用纸", price: "120.00", stock: "170", qty: 20, needDate: "2026-06-29", note: "行政库补货", photos: 1 },
        { code: "LA-00456", name: "电钻", spec: "工业级", major: "资产-类资产", minor: "电动工具", price: "680.00", stock: "6", qty: 2, needDate: "2026-06-20", note: "", photos: 0 },
        { code: "GD001001-006", name: "润滑油", spec: "CD 15W-40", major: "耗材-生产耗材", minor: "设备-配件", price: "280.00", stock: "15", qty: 5, needDate: "2026-06-25", note: "码头设备保养", photos: 2 }
      ]
    },
    {
      no: "JJJH202606080003",
      name: "应急防汛物资",
      type: "急件计划",
      amount: "2400.00",
      remark: "汛期现场抽排与防护物资紧急补充。",
      status: "审核中",
      createdAt: "2026-06-08",
      overdue: false,
      lines: [
        { code: "GD001001-006", name: "润滑油", spec: "CI-4 20W-50", major: "耗材-生产耗材", minor: "设备-配件", price: "360.00", stock: "5", qty: 4, needDate: "2026-06-10", note: "泵站急用", photos: 0 }
      ]
    },
    {
      no: "JH202612280001",
      name: "元旦值班耗材计划",
      type: "一般计划",
      amount: "1200.00",
      remark: "",
      status: "草稿",
      createdAt: "2026-12-28",
      overdue: false,
      lines: [
        { code: "HC-00089", name: "打印纸 A4", spec: "70g/500张", major: "耗材-办公耗材", minor: "办公用纸", price: "120.00", stock: "170", qty: 10, needDate: "2026-12-31", note: "", photos: 0 }
      ]
    },
    {
      no: "JJJH202612290002",
      name: "码头抢修急件",
      type: "急件计划",
      amount: "1960.00",
      remark: "夜班抢修需立即更换工具。",
      status: "审核失败",
      createdAt: "2026-12-29",
      overdue: false,
      lines: [
        { code: "LA-00456", name: "电钻", spec: "重载级", major: "资产-类资产", minor: "电动工具", price: "980.00", stock: "1", qty: 2, needDate: "2026-12-30", note: "现场已无备用", photos: 1 }
      ]
    }
  ];

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadPlans() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    var seed = clone(SEED);
    localStorage.setItem(STORE_KEY, JSON.stringify(seed));
    return seed;
  }

  function savePlans(list) {
    localStorage.setItem(STORE_KEY, JSON.stringify(list));
  }

  function getPlan(no) {
    return loadPlans().filter(function (p) { return p.no === no; })[0] || null;
  }

  function upsertPlan(plan) {
    var list = loadPlans();
    var idx = -1;
    list.forEach(function (p, i) { if (p.no === plan.no) idx = i; });
    if (idx >= 0) list[idx] = plan;
    else list.unshift(plan);
    savePlans(list);
    return plan;
  }

  function removePlan(no) {
    savePlans(loadPlans().filter(function (p) { return p.no !== no; }));
  }

  function nextNo(type) {
    var prefix = type === "急件计划" ? "JJJH" : "JH";
    var day = TODAY.replace(/-/g, "");
    var list = loadPlans();
    var max = 0;
    list.forEach(function (p) {
      if (p.no.indexOf(prefix + day) === 0) {
        var n = parseInt(p.no.slice(-4), 10);
        if (n > max) max = n;
      }
    });
    return prefix + day + String(max + 1).padStart(4, "0");
  }

  function earliestDate(lines) {
    if (!lines || !lines.length) return "—";
    return lines.map(function (l) { return l.needDate; }).sort()[0];
  }

  function lineKey(line) {
    return line.code + "||" + line.spec;
  }

  function statusClass(status) {
    if (status === "审核通过") return "bg-emerald-50 text-emerald-700";
    if (status === "审核中") return "bg-amber-50 text-amber-700";
    if (status === "审核失败") return "bg-rose-50 text-rose-700";
    return "bg-slate-100 text-slate-600";
  }

  function typeClass(type) {
    return type === "急件计划" ? "bg-rose-50 text-rose-700" : "bg-slate-100 text-slate-700";
  }

  function displayStatus(status) {
    if (status === "审核通过") return "已完成";
    return status;
  }

  function tabOf(status) {
    if (status === "草稿") return "草稿";
    if (status === "审核中") return "审核中";
    if (status === "审核通过") return "已完成";
    return "全部";
  }

  function saveDraft(draft) {
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  }

  function loadDraft() {
    try {
      var raw = sessionStorage.getItem(DRAFT_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function clearDraft() {
    sessionStorage.removeItem(DRAFT_KEY);
    sessionStorage.removeItem(PICK_KEY);
  }

  function savePicked(keys) {
    sessionStorage.setItem(PICK_KEY, JSON.stringify(keys || []));
  }

  function loadPicked() {
    try {
      var raw = sessionStorage.getItem(PICK_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  global.WmsPlanH5 = {
    TODAY: TODAY,
    CATALOG: CATALOG,
    loadPlans: loadPlans,
    getPlan: getPlan,
    upsertPlan: upsertPlan,
    removePlan: removePlan,
    nextNo: nextNo,
    earliestDate: earliestDate,
    lineKey: lineKey,
    statusClass: statusClass,
    displayStatus: displayStatus,
    typeClass: typeClass,
    tabOf: tabOf,
    saveDraft: saveDraft,
    loadDraft: loadDraft,
    clearDraft: clearDraft,
    savePicked: savePicked,
    loadPicked: loadPicked
  };
})(window);
