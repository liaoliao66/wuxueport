/**
 * v2.0.0 港口管理演示数据
 * PC 与企微 H5 共用 localStorage
 */
(function (global) {
  var KEY = 'tos_port_mgmt_v200';
  var FORECAST_KEY = 'tos_ship_forecast_v200';
  var DISPATCH_KEY = 'tos_ship_dispatch_v200';
  var CARGO = {
    '散货': ['氧化钙', '煤', '硫矿', '磷矿', '硫磺'],
    '件杂货': ['钢材', '设备'],
    '集装箱': ['20尺标箱', '40尺高箱'],
    '吨包袋': ['工铵吨包', '吨包']
  };
  var SEED = [
    {
      name: '南京港', location: '江苏省南京市', bulkThroughput: 28000, teu: 320,
      contacts: [{ name: '陈立', phone: '13800001001' }, { name: '周敏', phone: '13800001002' }],
      cargoNames: ['煤', '钢材', '氧化钙'], intro: '长江下游重要港口，承担煤炭、矿建与件杂货中转。'
    },
    {
      name: '武汉港', location: '湖北省武汉市', bulkThroughput: 16500, teu: 180,
      contacts: [{ name: '刘洋', phone: '13800001003' }],
      cargoNames: ['煤', '钢材', '硫矿'], intro: '长江中游枢纽港，服务钢材、煤炭及散货装卸。'
    },
    {
      name: '九江港', location: '江西省九江市', bulkThroughput: 9200, teu: 86,
      contacts: [{ name: '胡涛', phone: '13800001004' }],
      cargoNames: ['硫矿', '硫磺', '钢材'], intro: '赣北沿江港口，以矿石与散货过驳为主。'
    },
    {
      name: '武穴港', location: '湖北省武穴市', bulkThroughput: 4800, teu: 12,
      contacts: [{ name: '雷雨', phone: '13800001005' }, { name: '王倩', phone: '13800001006' }],
      cargoNames: ['氧化钙', '煤', '硫磺', '钢材'], intro: '本港作业港口，承接预报到港后的装卸与中转。'
    },
    {
      name: '上海港', location: '上海市', bulkThroughput: 52000, teu: 4700,
      contacts: [{ name: '赵宁', phone: '13800001007' }],
      cargoNames: ['20尺标箱', '40尺高箱', '钢材'], intro: '沿海枢纽港，集装箱与件杂货吞吐量大。'
    },
    {
      name: '南通港', location: '江苏省南通市', bulkThroughput: 11000, teu: 210,
      contacts: [{ name: '孙杰', phone: '13800001008' }],
      cargoNames: ['煤', '钢材', '设备'], intro: '长江口北岸港口，服务煤炭与件杂货集疏运。'
    },
    {
      name: '芜湖港', location: '安徽省芜湖市', bulkThroughput: 7600, teu: 64,
      contacts: [{ name: '吴芳', phone: '13800001009' }],
      cargoNames: ['钢材', '煤', '吨包'], intro: '皖江重要港口，以钢材、煤炭和吨包货为主。'
    }
  ];

  function nowStamp() {
    var d = new Date();
    function pad(n) { return n < 10 ? '0' + n : '' + n; }
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function uid() {
    return 'pt-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  function clone(v) { return JSON.parse(JSON.stringify(v)); }

  function padCode(n) {
    var s = String(n);
    while (s.length < 3) s = '0' + s;
    return 'GK' + s;
  }

  function nextCode(rows) {
    var max = 0;
    (rows || []).forEach(function (r) {
      var m = String(r.code || '').match(/^GK(\d+)$/);
      if (m) {
        var n = parseInt(m[1], 10);
        if (n > max) max = n;
      }
    });
    return padCode(max + 1);
  }

  function seed() {
    var stamp = '2026-12-24T09:00';
    return SEED.map(function (item, i) {
      return Object.assign({
        id: 'pt-seed-' + (i + 1),
        code: padCode(i + 1),
        status: 'enabled',
        cargoClasses: classesOfNames(item.cargoNames),
        createdAt: stamp,
        updatedAt: stamp
      }, clone(item));
    });
  }

  function seedMap() {
    var map = {};
    seed().forEach(function (r) { map[r.name] = r; });
    return map;
  }

  function migrate(rows) {
    var map = seedMap();
    var changed = false;
    rows.forEach(function (r, i) {
      var demo = map[r.name];
      if (!r.code) {
        r.code = demo ? demo.code : nextCode(rows);
        changed = true;
      }
      if (r.location == null) { r.location = demo ? demo.location : ''; changed = true; }
      if (r.bulkThroughput == null) { r.bulkThroughput = demo ? demo.bulkThroughput : ''; changed = true; }
      if (r.teu == null) { r.teu = demo ? demo.teu : ''; changed = true; }
      if (!r.contacts) { r.contacts = demo ? clone(demo.contacts) : []; changed = true; }
      if (!r.cargoNames) { r.cargoNames = demo ? clone(demo.cargoNames) : []; changed = true; }
      if (!r.cargoClasses) { r.cargoClasses = classesOfNames(r.cargoNames); changed = true; }
      if (r.intro == null) { r.intro = demo ? demo.intro : ''; changed = true; }
      if (!r.status) { r.status = 'enabled'; changed = true; }
    });
    if (changed) saveAll(rows);
    return rows;
  }

  function loadAll() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var rows = JSON.parse(raw);
        if (Array.isArray(rows) && rows.length) return migrate(rows);
      }
    } catch (e) {}
    var rows = seed();
    saveAll(rows);
    return rows;
  }

  function saveAll(rows) {
    try { localStorage.setItem(KEY, JSON.stringify(rows)); } catch (e) {}
  }

  function normName(name) {
    return String(name || '').replace(/^\s+|\s+$/g, '');
  }

  function findByName(rows, name, exceptId) {
    var n = normName(name);
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].id !== exceptId && rows[i].name === n) return rows[i];
    }
    return null;
  }

  function numOrEmpty(v) {
    if (v === '' || v == null) return '';
    return Number(v);
  }

  function normalizeContacts(list) {
    return (list || []).map(function (c) {
      return { name: normName(c && c.name), phone: String((c && c.phone) || '').trim() };
    }).filter(function (c) { return c.name || c.phone; });
  }

  function phoneOk(v) {
    return /^1\d{10}$/.test(String(v || '').trim());
  }

  function cargoAll() {
    var names = [];
    Object.keys(CARGO).forEach(function (cls) {
      CARGO[cls].forEach(function (n) { if (names.indexOf(n) < 0) names.push(n); });
    });
    return names;
  }

  function cargoClassesAll() {
    return Object.keys(CARGO);
  }

  function classOfName(name) {
    var keys = cargoClassesAll();
    for (var i = 0; i < keys.length; i++) {
      if ((CARGO[keys[i]] || []).indexOf(name) >= 0) return keys[i];
    }
    return '';
  }

  function classesOfNames(names) {
    var classes = [];
    (names || []).forEach(function (n) {
      var cls = classOfName(n);
      if (cls && classes.indexOf(cls) < 0) classes.push(cls);
    });
    return classes;
  }

  function namesOfClasses(classes) {
    var names = [];
    (classes || []).forEach(function (cls) {
      (CARGO[cls] || []).forEach(function (n) {
        if (names.indexOf(n) < 0) names.push(n);
      });
    });
    return names;
  }

  function normalizePayload(p) {
    p = p || {};
    var cargos = [];
    (p.cargoNames || []).forEach(function (n) {
      n = String(n || '').trim();
      if (n && cargos.indexOf(n) < 0) cargos.push(n);
    });
    var classes = [];
    (p.cargoClasses || []).forEach(function (cls) {
      cls = String(cls || '').trim();
      if (cls && classes.indexOf(cls) < 0) classes.push(cls);
    });
    if (!classes.length && cargos.length) classes = classesOfNames(cargos);
    var allowedNames = namesOfClasses(classes);
    cargos = cargos.filter(function (n) { return allowedNames.indexOf(n) >= 0; });
    return {
      name: normName(p.name),
      location: normName(p.location),
      bulkThroughput: p.bulkThroughput === '' || p.bulkThroughput == null ? '' : p.bulkThroughput,
      teu: p.teu === '' || p.teu == null ? '' : p.teu,
      contacts: normalizeContacts(p.contacts),
      cargoClasses: classes,
      cargoNames: cargos,
      intro: String(p.intro || '').trim()
    };
  }

  function validate(p) {
    if (!p.name) return { ok: false, msg: '请填写港口名称' };
    if (p.bulkThroughput !== '') {
      var bulk = Number(p.bulkThroughput);
      if (!(bulk >= 0) || isNaN(bulk)) return { ok: false, msg: '件杂货散货年吞吐量须为不小于 0 的数字' };
      if (String(p.bulkThroughput).indexOf('.') >= 0 && String(p.bulkThroughput).split('.')[1].length > 2) {
        return { ok: false, msg: '件杂货散货年吞吐量最多保留 2 位小数' };
      }
    }
    if (p.teu !== '') {
      var teu = Number(p.teu);
      if (!(teu >= 0) || isNaN(teu) || Math.floor(teu) !== teu) return { ok: false, msg: '集装箱须为不小于 0 的整数' };
    }
    var allowedClass = cargoClassesAll();
    for (var c = 0; c < p.cargoClasses.length; c++) {
      if (allowedClass.indexOf(p.cargoClasses[c]) < 0) return { ok: false, msg: '货类必须从货类名单中选择' };
    }
    var allowed = namesOfClasses(p.cargoClasses);
    for (var i = 0; i < p.cargoNames.length; i++) {
      if (allowed.indexOf(p.cargoNames[i]) < 0) return { ok: false, msg: '货种必须从属于已选货类' };
    }
    if (p.cargoNames.length && !p.cargoClasses.length) return { ok: false, msg: '请先选择货类' };
    for (var j = 0; j < p.contacts.length; j++) {
      if (!p.contacts[j].name) return { ok: false, msg: '请填写联系人' };
      if (!p.contacts[j].phone) return { ok: false, msg: '请填写联系电话' };
      if (!phoneOk(p.contacts[j].phone)) return { ok: false, msg: '联系电话须为 11 位手机号' };
    }
    return { ok: true };
  }

  function list(filter) {
    filter = filter || {};
    var kw = normName(filter.kw || filter.name || filter.code).toLowerCase();
    return loadAll().filter(function (r) {
      if (filter.status && r.status !== filter.status) return false;
      if (kw) {
        var blob = [r.code, r.name, r.location].join(' ').toLowerCase();
        if (blob.indexOf(kw) < 0) return false;
      }
      return true;
    });
  }

  function get(id) {
    var rows = loadAll();
    for (var i = 0; i < rows.length; i++) if (rows[i].id === id) return clone(rows[i]);
    return null;
  }

  function enabledNames() {
    return loadAll().filter(function (r) { return r.status === 'enabled'; }).map(function (r) { return r.name; });
  }

  function renameRefs(oldName, newName) {
    if (!oldName || oldName === newName) return;
    try {
      var forecasts = JSON.parse(localStorage.getItem(FORECAST_KEY) || '[]');
      var fChanged = false;
      forecasts.forEach(function (r) {
        if (r.originPort === oldName) { r.originPort = newName; fChanged = true; }
        if (r.destPort === oldName) { r.destPort = newName; fChanged = true; }
      });
      if (fChanged) localStorage.setItem(FORECAST_KEY, JSON.stringify(forecasts));
    } catch (e) {}
    try {
      var dispatches = JSON.parse(localStorage.getItem(DISPATCH_KEY) || '[]');
      var dChanged = false;
      dispatches.forEach(function (r) {
        var s = r.snapshot || {};
        if (s.originPort === oldName) { s.originPort = newName; dChanged = true; }
        if (s.destPort === oldName) { s.destPort = newName; dChanged = true; }
      });
      if (dChanged) localStorage.setItem(DISPATCH_KEY, JSON.stringify(dispatches));
    } catch (e) {}
  }

  function applyPayload(row, p) {
    row.name = p.name;
    row.location = p.location;
    row.bulkThroughput = numOrEmpty(p.bulkThroughput);
    row.teu = p.teu === '' ? '' : Number(p.teu);
    row.contacts = clone(p.contacts);
    row.cargoClasses = clone(p.cargoClasses);
    row.cargoNames = clone(p.cargoNames);
    row.intro = p.intro;
  }

  function create(payload) {
    var p = normalizePayload(typeof payload === 'string' ? { name: payload } : payload);
    var chk = validate(p);
    if (!chk.ok) return chk;
    var rows = loadAll();
    if (findByName(rows, p.name)) return { ok: false, msg: '港口名称已存在' };
    var stamp = nowStamp();
    var row = {
      id: uid(),
      code: nextCode(rows),
      status: 'enabled',
      createdAt: stamp,
      updatedAt: stamp
    };
    applyPayload(row, p);
    rows.unshift(row);
    saveAll(rows);
    return { ok: true, row: clone(row) };
  }

  function update(id, payload) {
    var p = normalizePayload(typeof payload === 'string' ? { name: payload } : payload);
    var chk = validate(p);
    if (!chk.ok) return chk;
    var rows = loadAll();
    var idx = -1;
    for (var i = 0; i < rows.length; i++) if (rows[i].id === id) idx = i;
    if (idx < 0) return { ok: false, msg: '港口不存在' };
    if (findByName(rows, p.name, id)) return { ok: false, msg: '港口名称已存在' };
    var oldName = rows[idx].name;
    applyPayload(rows[idx], p);
    rows[idx].updatedAt = nowStamp();
    saveAll(rows);
    renameRefs(oldName, p.name);
    return { ok: true, row: clone(rows[idx]) };
  }

  function setStatus(id, status) {
    if (status !== 'enabled' && status !== 'disabled') return { ok: false, msg: '状态无效' };
    var rows = loadAll();
    var idx = -1;
    for (var i = 0; i < rows.length; i++) if (rows[i].id === id) idx = i;
    if (idx < 0) return { ok: false, msg: '港口不存在' };
    rows[idx].status = status;
    rows[idx].updatedAt = nowStamp();
    saveAll(rows);
    return { ok: true, row: clone(rows[idx]) };
  }

  function portNameUsed(rows, name) {
    if (!name || !rows || !rows.length) return false;
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i] || {};
      var snap = r.snapshot || {};
      if (r.originPort === name || r.destPort === name) return true;
      if (snap.originPort === name || snap.destPort === name) return true;
    }
    return false;
  }

  function readStore(key) {
    try { return JSON.parse(localStorage.getItem(key) || '[]') || []; }
    catch (e) { return []; }
  }

  function hasBizRef(id) {
    var row = get(id);
    if (!row) return false;
    var name = row.name;
    if (portNameUsed(readStore(FORECAST_KEY), name)) return true;
    if (portNameUsed(readStore(DISPATCH_KEY), name)) return true;
    return false;
  }

  function remove(id) {
    var rows = loadAll();
    var idx = -1;
    for (var i = 0; i < rows.length; i++) if (rows[i].id === id) idx = i;
    if (idx < 0) return { ok: false, msg: '港口不存在' };
    if (hasBizRef(id)) return { ok: false, linked: true, msg: '存在业务关联数据，不可删除' };
    var removed = rows.splice(idx, 1)[0];
    saveAll(rows);
    return { ok: true, row: clone(removed) };
  }

  global.PortDemo = {
    KEY: KEY,
    list: list,
    get: get,
    create: create,
    update: update,
    setStatus: setStatus,
    hasBizRef: hasBizRef,
    remove: remove,
    enabledNames: enabledNames,
    cargoTree: function () { return clone(CARGO); },
    cargoClasses: cargoClassesAll,
    cargoNames: cargoAll,
    cargoNamesOf: namesOfClasses,
    classesOfNames: classesOfNames,
    peekCode: function () { return nextCode(loadAll()); },
    statusText: function (s) { return s === 'disabled' ? '停用' : '启用'; },
    cargoText: function (r) {
      var names = (r && r.cargoNames) || [];
      return names.length ? names.join('、') : '—';
    },
    cargoClassText: function (r) {
      var classes = (r && r.cargoClasses && r.cargoClasses.length) ? r.cargoClasses : classesOfNames((r && r.cargoNames) || []);
      return classes.length ? classes.join('、') : '—';
    },
    contactText: function (r) {
      var list = (r && r.contacts) || [];
      if (!list.length) return '—';
      return list.map(function (c) { return (c.name || '—') + ' ' + (c.phone || ''); }).join('；');
    }
  };
})(window);
