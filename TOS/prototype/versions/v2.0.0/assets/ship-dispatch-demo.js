/**
 * v2.0.0 船舶调度演示数据
 * 确报后生成未入港单据；作业闭环：靠泊→开工→完工→离泊
 */
(function (global) {
  var KEY = 'tos_ship_dispatch_v200';
  var BERTHS = [
    { name: '1#泊位', devices: ['1#装船机'] },
    { name: '2#泊位', devices: ['2#卸船机', '5#卸船机'] },
    { name: '3#泊位', devices: ['3#卸船机', '4#卸船机'] },
    { name: '4#泊位', devices: ['1#卸船机', '2#卸船机'] },
    { name: '5#泊位', devices: ['1#门机'] },
    { name: '6#泊位', devices: ['2#门机'] }
  ];
  var ORG = [
    { name: '调度中心', people: ['张调度', '李调度', '王调度'] },
    { name: '作业部', people: ['赵班长', '钱班长'] },
    { name: '设备部', people: ['孙工', '周工'] }
  ];

  function clone(v) { return JSON.parse(JSON.stringify(v)); }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function nowStamp() {
    var d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }
  function fmtTime(v) {
    if (!v) return '—';
    return String(v).replace('T', ' ').slice(0, 16);
  }
  function emptyNode() {
    return { time: '', berthNo: '', craneUp: '', craneDown: '', shorePower: false, workers: '', qty: '', dept: '', user: '', remark: '' };
  }
  function snapshotOf(f) {
    var lines = (f.lines || []).map(function (line) {
      return {
        process: line.process || '',
        cargoClass: line.cargoClass || '',
        cargoName: line.cargoName || '',
        tonnage: line.tonnage
      };
    });
    var plan = lines.reduce(function (s, line) { return s + (Number(line.tonnage) || 0); }, 0);
    return {
      forecastId: f.id,
      customer: f.customer || '',
      contractName: f.contractName || '',
      shipName: f.shipName || '',
      etaAt: f.etaAt || f.etaDate || '',
      etd: f.etd || '',
      originPort: f.originPort || '',
      destPort: f.destPort || '',
      loadType: f.loadType || '',
      captain: f.captain || '',
      captainPhone: f.captainPhone || '',
      remark: f.remark || '',
      lines: lines,
      planTonnage: Math.round(plan * 100) / 100
    };
  }
  function loadAll() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    saveAll([]);
    return [];
  }
  function saveAll(rows) { localStorage.setItem(KEY, JSON.stringify(rows)); }
  function get(id) {
    var rows = loadAll();
    for (var i = 0; i < rows.length; i++) if (rows[i].id === id) return rows[i];
    return null;
  }
  function findByForecast(fid) {
    var rows = loadAll();
    for (var i = 0; i < rows.length; i++) if (rows[i].forecastId === fid) return rows[i];
    return null;
  }
  function berthOf(name) {
    for (var i = 0; i < BERTHS.length; i++) if (BERTHS[i].name === name) return BERTHS[i];
    return null;
  }
  function peopleOf(dept) {
    for (var i = 0; i < ORG.length; i++) if (ORG[i].name === dept) return ORG[i].people.slice();
    return [];
  }
  function requireOp(p) {
    if (!p.dept) return { ok: false, msg: '请选择操作部门' };
    if (!p.user) return { ok: false, msg: '请选择操作人员' };
    if (peopleOf(p.dept).indexOf(p.user) < 0) return { ok: false, msg: '操作人员必须从属于已选部门' };
    return { ok: true };
  }
  function timeOk(prev, next, label) {
    if (prev && next && next < prev) return { ok: false, msg: label };
    return { ok: true };
  }
  function createFromForecast(f) {
    if (!f || !f.id) return { ok: false, msg: '预报单不存在' };
    var existed = findByForecast(f.id);
    if (existed) return { ok: true, row: existed };
    var snap = snapshotOf(f);
    var row = {
      id: 'dsp-' + f.id,
      forecastId: f.id,
      status: 'pending',
      snapshot: snap,
      berth: emptyNode(),
      start: emptyNode(),
      finish: emptyNode(),
      unberth: emptyNode(),
      voidInfo: null,
      createdAt: nowStamp(),
      updatedAt: nowStamp()
    };
    var rows = loadAll();
    rows.unshift(row);
    saveAll(rows);
    return { ok: true, row: row };
  }
  function syncFromForecasts() {
    var F = global.ShipForecastDemo;
    if (!F) return;
    F.loadAll().forEach(function (f) {
      if (f.status === 'confirmed') createFromForecast(f);
    });
  }
  function updateRow(id, mutator) {
    var rows = loadAll();
    var idx = -1;
    for (var i = 0; i < rows.length; i++) if (rows[i].id === id) idx = i;
    if (idx < 0) return { ok: false, msg: '调度单不存在' };
    var row = rows[idx];
    var res = mutator(row);
    if (!res.ok) return res;
    row.updatedAt = nowStamp();
    rows[idx] = row;
    saveAll(rows);
    return { ok: true, row: row };
  }
  function berth(id, p) {
    return updateRow(id, function (row) {
      if (row.status !== 'pending') return { ok: false, msg: '仅未入港可靠泊' };
      if (!p.time) return { ok: false, msg: '请填写靠泊时间' };
      if (!p.berthNo || !berthOf(p.berthNo)) return { ok: false, msg: '请选择作业泊位' };
      var op = requireOp(p); if (!op.ok) return op;
      row.berth = { time: p.time, berthNo: p.berthNo, dept: p.dept, user: p.user, remark: String(p.remark || '').trim() };
      row.status = 'berthed';
      return { ok: true };
    });
  }
  function start(id, p) {
    return updateRow(id, function (row) {
      if (row.status !== 'berthed') return { ok: false, msg: '仅靠泊后可开工' };
      if (!p.time) return { ok: false, msg: '请填写开工时间' };
      var t = timeOk(row.berth.time, p.time, '开工时间不得早于靠泊时间'); if (!t.ok) return t;
      if (!p.berthNo || !berthOf(p.berthNo)) return { ok: false, msg: '请选择作业泊位' };
      var devices = berthOf(p.berthNo).devices;
      if (p.craneUp && devices.indexOf(p.craneUp) < 0) return { ok: false, msg: '起驳机械不属于当前泊位' };
      if (p.craneDown && devices.indexOf(p.craneDown) < 0) return { ok: false, msg: '落驳机械不属于当前泊位' };
      var op = requireOp(p); if (!op.ok) return op;
      row.start = {
        time: p.time, berthNo: p.berthNo, craneUp: p.craneUp || '', craneDown: p.craneDown || '',
        shorePower: !!p.shorePower, dept: p.dept, user: p.user, remark: String(p.remark || '').trim()
      };
      row.status = 'working';
      return { ok: true };
    });
  }
  function finish(id, p) {
    return updateRow(id, function (row) {
      if (row.status !== 'working') return { ok: false, msg: '仅开工后可完工' };
      if (!p.time) return { ok: false, msg: '请填写完工时间' };
      var t = timeOk(row.start.time, p.time, '完工时间不得早于开工时间'); if (!t.ok) return t;
      var qty = Number(p.qty);
      if (!(qty > 0) || isNaN(qty)) return { ok: false, msg: '完工产量须大于 0' };
      if (String(p.qty).indexOf('.') >= 0 && String(p.qty).split('.')[1].length > 2) return { ok: false, msg: '产量最多保留 2 位小数' };
      var op = requireOp(p); if (!op.ok) return op;
      row.finish = {
        time: p.time, qty: Math.round(qty * 100) / 100,
        workers: p.workers === '' || p.workers == null ? '' : Number(p.workers),
        dept: p.dept, user: p.user, remark: String(p.remark || '').trim()
      };
      row.status = 'finished';
      return { ok: true };
    });
  }
  function unberth(id, p) {
    return updateRow(id, function (row) {
      if (row.status !== 'finished') return { ok: false, msg: '仅完工后可离泊' };
      if (!p.time) return { ok: false, msg: '请填写离泊时间' };
      var t = timeOk(row.finish.time, p.time, '离泊时间不得早于完工时间'); if (!t.ok) return t;
      var op = requireOp(p); if (!op.ok) return op;
      row.unberth = { time: p.time, dept: p.dept, user: p.user, remark: String(p.remark || '').trim() };
      row.status = 'departed';
      return { ok: true };
    });
  }
  function voidRow(id, p) {
    return updateRow(id, function (row) {
      if (row.status === 'departed' || row.status === 'void') return { ok: false, msg: '当前状态不可作废' };
      var op = requireOp(p || {}); if (!op.ok) return op;
      row.voidInfo = { dept: p.dept, user: p.user, remark: String((p && p.remark) || '').trim(), at: nowStamp() };
      row.status = 'void';
      return { ok: true };
    });
  }
  function voidByForecast(fid, reason) {
    var row = findByForecast(fid);
    if (!row) return { ok: true };
    if (row.status === 'void') return { ok: true };
    if (row.status !== 'pending') return { ok: false, msg: '该船已开始调度作业，请先在船舶调度中处理' };
    return voidRow(row.id, { dept: '调度中心', user: '张调度', remark: reason || '预报作废同步' });
  }
  function list(filter) {
    filter = filter || {};
    syncFromForecasts();
    return loadAll().filter(function (r) {
      if (filter.status && r.status !== filter.status) return false;
      var s = r.snapshot || {};
      if (filter.shipName && String(s.shipName || '').indexOf(filter.shipName) < 0) return false;
      if (filter.customer && String(s.customer || '').indexOf(filter.customer) < 0) return false;
      return true;
    });
  }
  function statusText(s) {
    return ({ pending: '未入港', berthed: '靠泊', working: '开工', finished: '完工', departed: '离泊', void: '已作废' })[s] || s;
  }
  function currentBerth(r) {
    if (r.start && r.start.berthNo) return r.start.berthNo;
    if (r.berth && r.berth.berthNo) return r.berth.berthNo;
    return '';
  }

  global.ShipDispatchDemo = {
    KEY: KEY,
    berths: function () { return clone(BERTHS); },
    devicesOf: function (name) { var b = berthOf(name); return b ? b.devices.slice() : []; },
    org: function () { return clone(ORG); },
    peopleOf: peopleOf,
    loadAll: loadAll,
    get: get,
    findByForecast: findByForecast,
    list: list,
    createFromForecast: createFromForecast,
    syncFromForecasts: syncFromForecasts,
    berth: berth,
    start: start,
    finish: finish,
    unberth: unberth,
    voidRow: voidRow,
    voidByForecast: voidByForecast,
    statusText: statusText,
    currentBerth: currentBerth,
    fmtTime: fmtTime,
    nowStamp: nowStamp,
    reset: function () { localStorage.removeItem(KEY); }
  };
})(window);
