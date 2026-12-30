/**
 * v2.0.0 船舶调度演示数据
 * 确报后生成未入港单据；作业闭环：靠泊→开工→完工→离泊
 */
(function (global) {
  var KEY = 'tos_ship_dispatch_v200';
  var BERTHS = [
    { name: '1#泊位', devices: [{ name: '1#装船机', type: '装船机' }], conveyors: ['1#皮带机'] },
    { name: '2#泊位', devices: [{ name: '2#卸船机', type: '卸船机' }, { name: '5#卸船机', type: '卸船机' }], conveyors: ['2#皮带机'] },
    { name: '3#泊位', devices: [{ name: '3#卸船机', type: '卸船机' }, { name: '4#卸船机', type: '卸船机' }], conveyors: ['3#皮带机'] },
    { name: '4#泊位', devices: [{ name: '1#卸船机', type: '卸船机' }, { name: '2#卸船机', type: '卸船机' }], conveyors: ['4#皮带机'] },
    { name: '5#泊位', devices: [{ name: '1#门机', type: '门机' }], conveyors: ['5#皮带机'] },
    { name: '6#泊位', devices: [{ name: '2#门机', type: '门机' }], conveyors: ['6#皮带机'] }
  ];
  var LOAD_TYPES = ['卸船机', '装船机', '门机'];
  var DRIVERS = ['刘志显', '刘念', '刘显伟', '李军民', '杨湘岳', '柯力', '涂峰', '聂星宇', '胡涛', '陈定新', '陈迪政', '雷雨'];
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
    return {
      time: '', berthNo: '', craneUp: '', craneDown: '',
      loadDevices: [], conveyors: [],
      shorePower: false, workers: '', qty: '', dept: '', user: '', remark: ''
    };
  }
  function typeOfDeviceName(name) {
    var text = String(name || '');
    if (text.indexOf('卸船机') >= 0) return '卸船机';
    if (text.indexOf('装船机') >= 0) return '装船机';
    if (text.indexOf('门机') >= 0) return '门机';
    return '';
  }
  function deviceNamesOf(berth) {
    var b = typeof berth === 'string' ? berthOf(berth) : berth;
    if (!b) return [];
    return (b.devices || []).map(function (d) { return typeof d === 'string' ? d : d.name; });
  }
  function loadDevicesOf(berthName, type) {
    var b = berthOf(berthName);
    if (!b) return [];
    return (b.devices || []).filter(function (d) {
      var item = typeof d === 'string' ? { name: d, type: typeOfDeviceName(d) } : d;
      return !type || item.type === type;
    }).map(function (d) {
      return typeof d === 'string' ? { name: d, type: typeOfDeviceName(d) } : clone(d);
    });
  }
  function conveyorsOf(berthName) {
    var b = berthOf(berthName);
    return b ? (b.conveyors || []).slice() : [];
  }
  function migrateStart(node) {
    if (!node) return node;
    if (!Array.isArray(node.loadDevices)) {
      node.loadDevices = [];
      if (node.craneUp) node.loadDevices.push({ type: typeOfDeviceName(node.craneUp), device: node.craneUp, drivers: [] });
      if (node.craneDown && node.craneDown !== node.craneUp) {
        node.loadDevices.push({ type: typeOfDeviceName(node.craneDown), device: node.craneDown, drivers: [] });
      }
    }
    (node.loadDevices || []).forEach(function (row) {
      if (!row) return;
      if (!Array.isArray(row.drivers)) row.drivers = row.driver ? [String(row.driver)] : [];
    });
    if (!Array.isArray(node.conveyors)) node.conveyors = [];
    return node;
  }
  function normalizeDrivers(row) {
    var source = [];
    if (Array.isArray(row.drivers)) source = row.drivers;
    else if (row.driver) source = [row.driver];
    var list = [];
    for (var i = 0; i < source.length; i++) {
      var name = String(source[i] || '').trim();
      if (!name) continue;
      if (DRIVERS.indexOf(name) < 0) return { ok: false, msg: '司机不在演示名单中' };
      if (list.indexOf(name) < 0) list.push(name);
    }
    return { ok: true, list: list };
  }
  function normalizeLoadRows(rows, berthNo) {
    var list = [];
    var used = {};
    var source = Array.isArray(rows) ? rows : [];
    for (var i = 0; i < source.length; i++) {
      var row = source[i] || {};
      var device = String(row.device || '').trim();
      var driverRes = normalizeDrivers(row);
      if (!driverRes.ok) return { ok: false, msg: device ? device + driverRes.msg : driverRes.msg };
      if (!device && !driverRes.list.length) continue;
      if (!device) return { ok: false, msg: '请先勾选作业装卸设备，再选择司机' };
      var matched = loadDevicesOf(berthNo, '').filter(function (d) { return d.name === device; })[0];
      if (!matched) return { ok: false, msg: device + ' 不属于当前泊位绑定设备' };
      if (used[device]) return { ok: false, msg: device + ' 不可重复选择' };
      used[device] = true;
      list.push({ type: matched.type || '', device: device, drivers: driverRes.list });
    }
    return { ok: true, list: list };
  }
  function normalizeConveyors(rows, berthNo) {
    var list = [];
    var used = {};
    var allowed = conveyorsOf(berthNo);
    var source = Array.isArray(rows) ? rows : [];
    for (var i = 0; i < source.length; i++) {
      var device = String((source[i] && (source[i].device || source[i])) || '').trim();
      if (!device) continue;
      if (allowed.indexOf(device) < 0) return { ok: false, msg: device + ' 不属于当前泊位绑定皮带机' };
      if (used[device]) return { ok: false, msg: device + ' 不可重复选择' };
      used[device] = true;
      list.push({ device: device });
    }
    return { ok: true, list: list };
  }
  function snapshotOf(f) {
    var src = (f.lines && f.lines.length) ? f.lines[0] : {};
    var lines = [{
      process: src.process || '',
      cargoClass: src.cargoClass || '',
      cargoName: src.cargoName || '',
      tonnage: src.tonnage
    }];
    var plan = Number(src.tonnage) || 0;
    return {
      forecastId: f.id,
      customer: f.customer || '',
      contractName: f.contractName || '',
      shipName: f.shipName || '',
      etaAt: f.etaAt || f.etaDate || '',
      originPort: f.originPort || '',
      destPort: f.destPort || '',
      loadType: f.loadType || '',
      lines: lines,
      planTonnage: Math.round(plan * 100) / 100
    };
  }
  function migrateSnapshot(row) {
    if (!row || !row.snapshot || !row.snapshot.lines || row.snapshot.lines.length <= 1) return false;
    row.snapshot.lines = [row.snapshot.lines[0]];
    row.snapshot.planTonnage = Math.round((Number(row.snapshot.lines[0].tonnage) || 0) * 100) / 100;
    return true;
  }
  function forecastOf(fid) {
    var F = global.ShipForecastDemo;
    return F && fid ? F.get(fid) : null;
  }
  function confirmTimeOf(row) {
    if (!row) return '';
    if (row.confirmedAt) return row.confirmedAt;
    var f = forecastOf(row.forecastId);
    if (f && f.confirmedAt) return f.confirmedAt;
    if (f && f.status === 'confirmed') return f.updatedAt || f.createdAt || '';
    return row.createdAt || '';
  }
  function isForecastConfirmed(row) {
    var f = forecastOf(row && row.forecastId);
    return !!(f && f.status === 'confirmed');
  }
  function loadAll() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var rows = JSON.parse(raw);
        var changed = false;
        rows.forEach(function (row) {
          if (migrateSnapshot(row)) changed = true;
          var stamp = confirmTimeOf(row);
          if (stamp && row.confirmedAt !== stamp) {
            row.confirmedAt = stamp;
            changed = true;
          }
        });
        if (changed) saveAll(rows);
        return rows;
      }
    } catch (e) {}
    saveAll([]);
    return [];
  }
  function saveAll(rows) { localStorage.setItem(KEY, JSON.stringify(rows)); }
  function get(id) {
    var rows = loadAll();
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].id === id) {
        if (rows[i].start) migrateStart(rows[i].start);
        return rows[i];
      }
    }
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
      confirmedAt: f.confirmedAt || f.updatedAt || nowStamp(),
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
  function demoBerth(time, berthNo, remark) {
    return { time: time, berthNo: berthNo, dept: '调度中心', user: '张调度', remark: remark || '' };
  }
  function demoStart(time, berthNo, loadDevices, conveyors) {
    return {
      time: time, berthNo: berthNo,
      loadDevices: loadDevices || [], conveyors: conveyors || [],
      craneUp: '', craneDown: '', shorePower: false,
      dept: '调度中心', user: '张调度', remark: ''
    };
  }
  function ensureDemoStates() {
    var plans = {
      'fc-d3': {
        status: 'berthed',
        berth: demoBerth('2026-12-29T08:10', '1#泊位', '靠妥待装')
      },
      'fc-d4': {
        status: 'working',
        berth: demoBerth('2026-12-29T06:40', '3#泊位'),
        start: demoStart('2026-12-29T07:05', '3#泊位', [
          { type: '卸船机', device: '3#卸船机', drivers: ['李军民'] },
          { type: '卸船机', device: '4#卸船机', drivers: ['杨湘岳'] }
        ], [{ device: '3#皮带机' }])
      },
      'fc-d5': {
        status: 'working',
        berth: demoBerth('2026-12-29T05:50', '4#泊位'),
        start: demoStart('2026-12-29T06:20', '4#泊位', [
          { type: '卸船机', device: '1#卸船机', drivers: ['柯力', '涂峰'] },
          { type: '卸船机', device: '2#卸船机', drivers: ['聂星宇'] }
        ], [{ device: '4#皮带机' }])
      },
      'fc-d6': {
        status: 'finished',
        berth: demoBerth('2026-12-28T14:10', '5#泊位'),
        start: demoStart('2026-12-28T14:40', '5#泊位', [
          { type: '门机', device: '1#门机', drivers: ['胡涛'] }
        ], [{ device: '5#皮带机' }]),
        finish: { time: '2026-12-29T11:20', qty: 752.5, workers: 8, dept: '调度中心', user: '李调度', remark: '' }
      },
      'fc-d7': {
        status: 'departed',
        berth: demoBerth('2026-12-27T17:00', '6#泊位'),
        start: demoStart('2026-12-27T17:30', '6#泊位', [
          { type: '门机', device: '2#门机', drivers: ['陈定新'] }
        ], []),
        finish: { time: '2026-12-28T09:10', qty: 1488, workers: 6, dept: '调度中心', user: '王调度', remark: '' },
        unberth: { time: '2026-12-28T10:00', dept: '调度中心', user: '张调度', remark: '离泊正常' }
      },
      'fc-d8': {
        status: 'void',
        berth: demoBerth('2026-12-28T11:20', '2#泊位'),
        voidInfo: { dept: '调度中心', user: '张调度', remark: '货主取消靠泊计划', at: '2026-12-28T12:05' }
      }
    };
    var rows = loadAll();
    var changed = false;
    rows.forEach(function (row) {
      var plan = plans[row.forecastId];
      if (!plan || row.status !== 'pending') return;
      row.status = plan.status;
      if (plan.berth) row.berth = plan.berth;
      if (plan.start) row.start = plan.start;
      if (plan.finish) row.finish = plan.finish;
      if (plan.unberth) row.unberth = plan.unberth;
      if (plan.voidInfo) row.voidInfo = plan.voidInfo;
      row.updatedAt = nowStamp();
      changed = true;
    });
    if (changed) saveAll(rows);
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
      if (!isForecastConfirmed(row)) return { ok: false, msg: '船舶未确报，不能靠泊' };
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
      var loadRes = normalizeLoadRows(p.loadDevices, p.berthNo); if (!loadRes.ok) return loadRes;
      var convRes = normalizeConveyors(p.conveyors, p.berthNo); if (!convRes.ok) return convRes;
      var op = requireOp(p); if (!op.ok) return op;
      row.start = {
        time: p.time, berthNo: p.berthNo,
        loadDevices: loadRes.list, conveyors: convRes.list,
        craneUp: '', craneDown: '',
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
  function syncPlanFromForecast(f) {
    if (!f || !f.id) return { ok: false, msg: '预报单不存在' };
    var row = findByForecast(f.id);
    if (!row) return { ok: true };
    if (row.status === 'departed' || row.status === 'void') {
      return { ok: false, msg: row.status === 'departed' ? '已离泊，不可修改计划作业量' : '调度已作废，不可修改计划作业量' };
    }
    var src = (f.lines && f.lines[0]) || {};
    var ton = Math.round((Number(src.tonnage) || 0) * 100) / 100;
    return updateRow(row.id, function (cur) {
      if (!cur.snapshot) cur.snapshot = snapshotOf(f);
      if (!cur.snapshot.lines || !cur.snapshot.lines.length) {
        cur.snapshot.lines = [{ process: src.process || '', cargoClass: src.cargoClass || '', cargoName: src.cargoName || '', tonnage: ton }];
      } else {
        cur.snapshot.lines[0].tonnage = ton;
      }
      cur.snapshot.planTonnage = ton;
      return { ok: true };
    });
  }

  function voidRow(id, p) {
    return updateRow(id, function (row) {
      if (row.status === 'departed' || row.status === 'void') return { ok: false, msg: '当前状态不可作废' };
      if (row.status === 'working' || row.status === 'finished') {
        var S = global.WorkStatSheetStore;
        if (S && typeof S.hasUnitsForDispatch === 'function' && S.hasUnitsForDispatch(row)) {
          return { ok: false, msg: '该船已存在机台表，无法作废' };
        }
      }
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
    ensureDemoStates();
    return loadAll().map(function (r) {
      if (r.start) migrateStart(r.start);
      return r;
    }).filter(function (r) {
      if (filter.status && r.status !== filter.status) return false;
      var s = r.snapshot || {};
      if (filter.shipName && String(s.shipName || '').indexOf(filter.shipName) < 0) return false;
      if (filter.customer && String(s.customer || '').indexOf(filter.customer) < 0) return false;
      return true;
    }).sort(function (a, b) {
      var ta = confirmTimeOf(a);
      var tb = confirmTimeOf(b);
      if (ta === tb) return String(b.id || '').localeCompare(String(a.id || ''));
      return ta < tb ? 1 : -1;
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
  function hashSeed(text) {
    var h = 0;
    var s = String(text || '');
    for (var i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
    return Math.abs(h);
  }
  function parseStamp(v) {
    if (!v) return null;
    var d = new Date(String(v).replace(' ', 'T'));
    return isNaN(d.getTime()) ? null : d;
  }
  function hourStamp(d) {
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':00';
  }
  function startDrivers(row) {
    var list = [];
    (((row && row.start) || {}).loadDevices || []).forEach(function (item) {
      var names = Array.isArray(item.drivers) ? item.drivers : (item.driver ? [item.driver] : []);
      names.forEach(function (name) {
        var text = String(name || '').trim();
        if (text && list.indexOf(text) < 0) list.push(text);
      });
    });
    return list;
  }
  function hourlyDriverQtyOf(row, untilStamp) {
    if (!row || !row.start || !row.start.time) return [];
    var start = parseStamp(row.start.time);
    var until = parseStamp(untilStamp || (row.finish && row.finish.time) || nowStamp());
    var drivers = startDrivers(row);
    if (!start || !drivers.length) return [];
    if (!until || until < start) until = start;
    var cursor = new Date(start.getFullYear(), start.getMonth(), start.getDate(), start.getHours(), 0, 0);
    var end = new Date(until.getFullYear(), until.getMonth(), until.getDate(), until.getHours(), 0, 0);
    var hours = [];
    var guard = 0;
    while (cursor <= end && guard < 24) {
      hours.push(hourStamp(cursor));
      cursor = new Date(cursor.getTime() + 3600000);
      guard += 1;
    }
    var slots = hours.length * drivers.length;
    var plan = Number((row.snapshot && row.snapshot.planTonnage) || 0);
    var base = slots ? ((plan > 0 ? plan : 960) / slots) : 0;
    var rows = [];
    hours.forEach(function (hour) {
      drivers.forEach(function (driver, idx) {
        var seed = hashSeed((row.id || '') + '|' + driver + '|' + hour + '|' + idx);
        var factor = 0.88 + (seed % 25) / 100;
        rows.push({ hour: hour, driver: driver, qty: Math.round(base * factor * 100) / 100 });
      });
    });
    return rows;
  }
  function driverQtySum(row) {
    var list = hourlyDriverQtyOf(row);
    if (!list.length) return null;
    var sum = 0;
    list.forEach(function (item) { sum += Number(item.qty) || 0; });
    return Math.round(sum * 100) / 100;
  }

  global.ShipDispatchDemo = {
    KEY: KEY,
    berths: function () { return clone(BERTHS); },
    devicesOf: function (name) { return deviceNamesOf(name); },
    loadTypes: function () { return LOAD_TYPES.slice(); },
    loadDevicesOf: loadDevicesOf,
    conveyorsOf: conveyorsOf,
    drivers: function () { return DRIVERS.slice(); },
    org: function () { return clone(ORG); },
    peopleOf: peopleOf,
    loadAll: loadAll,
    get: get,
    findByForecast: findByForecast,
    list: list,
    createFromForecast: createFromForecast,
    syncFromForecasts: syncFromForecasts,
    syncPlanFromForecast: syncPlanFromForecast,
    berth: berth,
    start: start,
    finish: finish,
    unberth: unberth,
    voidRow: voidRow,
    voidByForecast: voidByForecast,
    statusText: statusText,
    currentBerth: currentBerth,
    hourlyDriverQtyOf: hourlyDriverQtyOf,
    driverQtySum: driverQtySum,
    fmtTime: fmtTime,
    nowStamp: nowStamp,
    reset: function () { localStorage.removeItem(KEY); }
  };
})(window);
