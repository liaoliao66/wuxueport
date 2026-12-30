/**
 * 船舶作业记录：阈值自动确认 + 手动校正审批
 */
(function (global) {
  var KEY = 'tos_ship_work_confirm_v200';
  var DEFAULT_N = 1;

  function round2(n) {
    return Math.round((Number(n) || 0) * 100) / 100;
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var data = JSON.parse(raw);
        if (data && typeof data === 'object') {
          if (data.threshold == null || isNaN(Number(data.threshold))) data.threshold = DEFAULT_N;
          if (!data.records) data.records = {};
          return data;
        }
      }
    } catch (e) {}
    return { threshold: DEFAULT_N, records: {} };
  }

  function save(data) {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {}
  }

  function getThreshold() {
    return round2(load().threshold);
  }

  function setThreshold(n) {
    var v = Number(n);
    if (isNaN(v) || v < 0) return { ok: false, msg: '请填写有效的自动确认阈值' };
    if (String(n).indexOf('.') >= 0 && String(n).split('.')[1].length > 2) {
      return { ok: false, msg: '阈值最多保留两位小数' };
    }
    var data = load();
    data.threshold = round2(v);
    save(data);
    return { ok: true, threshold: data.threshold };
  }

  function getRecord(id) {
    return load().records[id] || null;
  }

  function saveRecord(id, rec) {
    var data = load();
    data.records[id] = rec;
    save(data);
    return rec;
  }

  function absErrorPct(driverQty, shipQty) {
    if (driverQty == null || driverQty === '' || shipQty == null || shipQty === '') return null;
    var d = Number(driverQty);
    var s = Number(shipQty);
    if (isNaN(d) || isNaN(s) || s === 0) return null;
    return Math.abs(Math.round(((d - s) / s) * 10000) / 100);
  }

  function originalDriverQty(row, driverQty) {
    var rec = getRecord(row.id);
    if (rec && rec.originalDriverQty != null) return rec.originalDriverQty;
    return driverQty;
  }

  function resolve(row, driverQty, shipQty) {
    var rec = getRecord(row.id) || {};
    var original = rec.originalDriverQty != null ? rec.originalDriverQty : driverQty;
    var absErr = absErrorPct(original, shipQty);
    var n = getThreshold();
    var state = {
      originalDriverQty: original,
      absErrorPct: absErr,
      threshold: n,
      status: 'pending',
      tab: 'pending',
      correctedQty: null,
      confirmType: '',
      submittedQty: rec.submittedQty
    };
    if (rec.status === 'confirmed') {
      state.status = 'confirmed';
      state.tab = 'confirmed';
      state.correctedQty = rec.correctedQty;
      state.confirmType = rec.confirmType || 'manual';
      return state;
    }
    if (rec.status === 'approving') {
      state.status = 'approving';
      state.tab = 'pending';
      state.correctedQty = rec.submittedQty;
      state.confirmType = 'manual';
      return state;
    }
    if (absErr != null && absErr <= n) {
      state.status = 'confirmed';
      state.tab = 'confirmed';
      state.correctedQty = original;
      state.confirmType = 'auto';
      return state;
    }
    state.status = rec.status === 'rejected' ? 'rejected' : 'pending';
    state.tab = 'pending';
    state.correctedQty = null;
    return state;
  }

  function submitManual(row, driverQty, shipQty, qty) {
    var v = Number(qty);
    if (qty === '' || qty == null || isNaN(v) || v < 0) return { ok: false, msg: '请填写有效的修正作业量' };
    if (String(qty).indexOf('.') >= 0 && String(qty).split('.')[1].length > 2) {
      return { ok: false, msg: '修正作业量最多保留两位小数' };
    }
    var state = resolve(row, driverQty, shipQty);
    if (state.tab !== 'pending' || state.status === 'approving') {
      return { ok: false, msg: '当前记录不可提交手动确认' };
    }
    saveRecord(row.id, {
      status: 'approving',
      confirmType: 'manual',
      originalDriverQty: state.originalDriverQty,
      submittedQty: round2(v),
      shipQty: shipQty,
      submittedAt: new Date().toISOString()
    });
    return { ok: true };
  }

  function approve(row, driverQty, shipQty) {
    var rec = getRecord(row.id);
    if (!rec || rec.status !== 'approving') return { ok: false, msg: '仅审批中的记录可通过' };
    var S = global.WorkStatSheetStore;
    if (!S || typeof S.scaleVesselHours !== 'function') return { ok: false, msg: '工班数据不可用' };
    if (S.syncFromDispatch) S.syncFromDispatch();
    var original = rec.originalDriverQty != null ? rec.originalDriverQty : driverQty;
    var scaled = S.scaleVesselHours(row, rec.submittedQty, original);
    if (!scaled.ok) return scaled;
    saveRecord(row.id, {
      status: 'confirmed',
      confirmType: 'manual',
      originalDriverQty: original,
      submittedQty: rec.submittedQty,
      correctedQty: rec.submittedQty,
      shipQty: shipQty,
      approvedAt: new Date().toISOString()
    });
    return { ok: true, total: scaled.total };
  }

  function reject(row, reason) {
    var rec = getRecord(row.id);
    if (!rec || rec.status !== 'approving') return { ok: false, msg: '仅审批中的记录可驳回' };
    saveRecord(row.id, {
      status: 'rejected',
      confirmType: 'manual',
      originalDriverQty: rec.originalDriverQty,
      submittedQty: rec.submittedQty,
      rejectReason: String(reason || '').trim(),
      rejectedAt: new Date().toISOString()
    });
    return { ok: true };
  }

  global.ShipWorkRecordStore = {
    KEY: KEY,
    getThreshold: getThreshold,
    setThreshold: setThreshold,
    getRecord: getRecord,
    originalDriverQty: originalDriverQty,
    absErrorPct: absErrorPct,
    resolve: resolve,
    submitManual: submitManual,
    approve: approve,
    reject: reject
  };
})(window);
