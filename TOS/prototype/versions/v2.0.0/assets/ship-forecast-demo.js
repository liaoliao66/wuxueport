/**
 * v2.0.0 船舶预报演示数据
 * 主表 + 装卸明细行；PC 与企微 H5 共用 localStorage
 */
(function (global) {
  var KEY = 'tos_ship_forecast_v200';
  var SHIPS = [
    { id: 's1', nameCn: '远航 168' },
    { id: 's2', nameCn: '海丰致远' },
    { id: 's3', nameCn: '长江明珠' },
    { id: 's4', nameCn: '江海之星' },
    { id: 's5', nameCn: '汉江货运 09' },
    { id: 's6', nameCn: '皖江顺达' },
    { id: 's7', nameCn: '鄂钢物流 3' },
    { id: 's8', nameCn: '武穴港盛' },
    { id: 's9', nameCn: '宁通货运 16' },
    { id: 's10', nameCn: '申城之光' },
    { id: 's11', nameCn: '九江永安' },
    { id: 's12', nameCn: '渝州集运 8' }
  ];
  var CUSTOMERS = [
    '武钢物流', '联投港务', '长江货代', '武穴矿业',
    '鄂东港务', '汉江航运', '青山能源', '阳逻仓储',
    '黄石矿贸', '荆州粮油', '宜昌磷化', '九江中转'
  ];
  var CONTRACTS = {
    '武钢物流': ['HT-2026-WG-001 氧化钙中转', 'HT-2026-WG-018 煤炭装卸', 'HT-2026-WG-026 矿石过驳'],
    '联投港务': ['HT-2026-LT-002 散货包干', 'HT-2026-LT-009 硫矿作业', 'HT-2026-LT-015 港口作业包干'],
    '长江货代': ['HT-2026-CJ-003 件杂货', 'HT-2026-CJ-011 钢材装船', 'HT-2026-CJ-019 设备吊装'],
    '武穴矿业': ['HT-2026-WX-007 煤炭进港', 'HT-2026-WX-012 硫磺中转'],
    '鄂东港务': ['HT-2026-ED-004 散货中转', 'HT-2026-ED-010 煤炭卸船'],
    '汉江航运': ['HT-2026-HJ-005 件杂货代理', 'HT-2026-HJ-014 钢材过驳'],
    '青山能源': ['HT-2026-QS-006 电煤进港', 'HT-2026-QS-016 焦炭装卸'],
    '阳逻仓储': ['HT-2026-YL-008 仓储中转', 'HT-2026-YL-017 吨包出库'],
    '黄石矿贸': ['HT-2026-HS-002 铁矿进港', 'HT-2026-HS-013 硫矿作业'],
    '荆州粮油': ['HT-2026-JZ-003 粮谷卸船', 'HT-2026-JZ-020 油脂罐装'],
    '宜昌磷化': ['HT-2026-YC-001 磷矿中转', 'HT-2026-YC-011 磷肥装船'],
    '九江中转': ['HT-2026-JJ-007 集装箱中转', 'HT-2026-JJ-018 散货过驳']
  };
  var CARGO = {
    '散货': ['氧化钙', '煤', '硫矿', '磷矿', '硫磺'],
    '件杂货': ['钢材', '设备'],
    '集装箱': ['20尺标箱', '40尺高箱'],
    '吨包袋': ['工铵吨包', '吨包']
  };
  var WORK_MODES = ['船-船', '船-场', '船-船, 船-场'];
  var PORTS = ['南京港', '武汉港', '九江港', '武穴港', '上海港', '南通港', '芜湖港'];

  var PINYIN_FIRST = {
    '武': 'W', '联': 'L', '长': 'C', '鄂': 'E', '汉': 'H', '青': 'Q', '阳': 'Y',
    '黄': 'H', '荆': 'J', '宜': 'Y', '九': 'J', '远': 'Y', '海': 'H', '江': 'J',
    '皖': 'W', '宁': 'N', '申': 'S', '渝': 'Y', '钢': 'G', '投': 'T', '货': 'H',
    '矿': 'K', '东': 'D', '山': 'S', '逻': 'L', '石': 'S', '州': 'Z', '昌': 'C'
  };
  function letterOf(name) {
    var s = String(name || '').replace(/^\s+/, '');
    if (!s) return '#';
    var ch = s.charAt(0);
    if (/[A-Za-z]/.test(ch)) return ch.toUpperCase();
    if (/[0-9]/.test(ch)) return '#';
    return PINYIN_FIRST[ch] || '#';
  }
  function clone(v) { return JSON.parse(JSON.stringify(v)); }
  function uid() { return 'fc-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function nowStamp() {
    var d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }
  function fmtTime(v) {
    if (!v) return '—';
    return String(v).replace('T', ' ').slice(0, 16);
  }
  function etaValue(r) {
    if (!r) return '';
    if (r.etaAt) return r.etaAt;
    if (r.etaDate) return r.etaDate.length > 10 ? r.etaDate : r.etaDate + 'T08:00';
    return '';
  }
  function linesOf(r) {
    return (r && r.lines && r.lines.length) ? r.lines : [];
  }
  function tonnageTotal(r) {
    return linesOf(r).reduce(function (s, line) { return s + (Number(line.tonnage) || 0); }, 0);
  }
  function modeText(r) {
    var modes = [];
    linesOf(r).forEach(function (line) {
      if (line.process && modes.indexOf(line.process) < 0) modes.push(line.process);
    });
    if (!modes.length) return r && r.workMode ? r.workMode : '—';
    return modes.length === 1 ? modes[0] : '多种';
  }
  function cargoText(r) {
    var lines = linesOf(r);
    if (!lines.length) {
      if (r && r.cargoClass && r.cargoName) return r.cargoClass + ' / ' + r.cargoName;
      return '—';
    }
    if (lines.length === 1) return (lines[0].cargoClass || '') + ' / ' + (lines[0].cargoName || '');
    return (lines[0].cargoName || lines[0].cargoClass || '货种') + ' 等' + lines.length + '项';
  }

  function seed() {
    return [
      {
        id: 'fc-f1', customer: '武钢物流', contractName: 'HT-2026-WG-001 氧化钙中转', shipName: '远航 168',
        contact: '13800001111',
        etaAt: '2026-12-28T06:30', originPort: '南京港', destPort: '武穴港',
        loadType: '卸船',
        lines: [
          { process: '船-场', cargoClass: '散货', cargoName: '氧化钙', tonnage: 2000 },
          { process: '船-船', cargoClass: '散货', cargoName: '硫矿', tonnage: 1200 }
        ],
        status: 'forecast', createdAt: '2026-12-24T09:00', updatedAt: '2026-12-24T09:00'
      },
      {
        id: 'fc-f2', customer: '长江货代', contractName: 'HT-2026-CJ-011 钢材装船', shipName: '海丰致远',
        contact: '13900002222',
        etaAt: '2026-12-29T14:00', originPort: '武汉港', destPort: '武穴港',
        loadType: '装船',
        lines: [{ process: '船-船', cargoClass: '件杂货', cargoName: '钢材', tonnage: 1860.5 }],
        status: 'forecast', createdAt: '2026-12-24T10:20', updatedAt: '2026-12-24T10:20'
      },
      {
        id: 'fc-c1', customer: '联投港务', contractName: 'HT-2026-LT-009 硫矿作业', shipName: '长江明珠',
        contact: '13700003333',
        etaAt: '2026-12-26T09:10', originPort: '九江港', destPort: '武穴港',
        loadType: '卸船',
        lines: [{ process: '船-船, 船-场', cargoClass: '散货', cargoName: '硫矿', tonnage: 4500 }],
        status: 'confirmed', createdAt: '2026-12-23T08:10', updatedAt: '2026-12-23T15:40'
      },
      {
        id: 'fc-v1', customer: '武穴矿业', contractName: 'HT-2026-WX-007 煤炭进港', shipName: '远航 168',
        contact: '',
        etaAt: '2026-12-20T10:00', originPort: '武汉港', destPort: '武穴港',
        loadType: '',
        lines: [{ process: '船-场', cargoClass: '散货', cargoName: '煤', tonnage: 2100 }],
        voidReason: '船期取消', status: 'void', createdAt: '2026-12-18T11:00', updatedAt: '2026-12-19T09:30'
      }
    ];
  }

  function contractsOf(customer) {
    return (CONTRACTS[customer] || []).slice();
  }

  function migrate(list) {
    var seedMap = {};
    seed().forEach(function (r) { seedMap[r.id] = r; });
    var changed = false;
    list.forEach(function (r) {
      if (!r.updatedAt) { r.updatedAt = r.createdAt || ''; changed = true; }
      if (!r.contractName) {
        if (seedMap[r.id] && seedMap[r.id].contractName) r.contractName = seedMap[r.id].contractName;
        else {
          var cs = contractsOf(r.customer);
          r.contractName = cs[0] || '';
        }
        changed = true;
      }
      if (!r.etaAt) {
        r.etaAt = etaValue(r);
        changed = true;
      }
      if (!r.lines || !r.lines.length) {
        r.lines = [{
          process: r.workMode || '',
          cargoClass: r.cargoClass || '',
          cargoName: r.cargoName || '',
          tonnage: r.tonnage
        }];
        changed = true;
      }
      if (!r.contact && r.captainPhone) {
        r.contact = r.captainPhone;
        changed = true;
      }
      if (r.contact == null) { r.contact = ''; changed = true; }
      ['voyage', 'fleet', 'shipPhone', 'instructionNo', 'cargoInOut', 'etd', 'captain', 'captainPhone', 'remark'].forEach(function (key) {
        if (Object.prototype.hasOwnProperty.call(r, key)) {
          delete r[key];
          changed = true;
        }
      });
    });
    if (changed) saveAll(list);
    return list;
  }

  function loadAll() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) {
        var s = seed();
        localStorage.setItem(KEY, JSON.stringify(s));
        return clone(s);
      }
      return migrate(JSON.parse(raw));
    } catch (e) {
      return seed();
    }
  }

  function saveAll(list) {
    localStorage.setItem(KEY, JSON.stringify(list));
  }

  function get(id) {
    return loadAll().filter(function (r) { return r.id === id; })[0] || null;
  }

  function phoneOk(v) {
    if (!v) return true;
    return /^1\d{10}$/.test(String(v).trim());
  }

  function cargoOk(cls, name) {
    return !!(cls && name && CARGO[cls] && CARGO[cls].indexOf(name) >= 0);
  }

  function contractOk(customer, contractName) {
    return !!(customer && contractName && contractsOf(customer).indexOf(contractName) >= 0);
  }

  function normalizeLine(line) {
    line = line || {};
    var t = line.tonnage;
    return {
      process: String(line.process || '').trim(),
      cargoClass: String(line.cargoClass || '').trim(),
      cargoName: String(line.cargoName || '').trim(),
      tonnage: (t === '' || t == null) ? '' : Math.round(Number(t) * 100) / 100
    };
  }

  function validate(p) {
    var miss = [];
    if (!p.customer) miss.push('客户');
    if (!p.contractName) miss.push('合同名称');
    if (!p.shipName) miss.push('船名');
    if (!p.etaAt) miss.push('预抵时间');
    if (!p.originPort) miss.push('起运港');
    if (!p.destPort) miss.push('到达港');
    if (miss.length) return { ok: false, msg: '请补全必填项：' + miss.join('、') };
    if (PORTS.indexOf(p.originPort) < 0) return { ok: false, msg: '起运港必须从港口名单中选择' };
    if (PORTS.indexOf(p.destPort) < 0) return { ok: false, msg: '到达港必须从港口名单中选择' };
    if (!contractOk(p.customer, p.contractName)) return { ok: false, msg: '合同名称必须从属于已选客户' };
    if (!p.lines || !p.lines.length) return { ok: false, msg: '请至少添加 1 行装卸明细' };
    for (var i = 0; i < p.lines.length; i++) {
      var line = p.lines[i];
      var n = i + 1;
      if (!line.process || !line.cargoClass || !line.cargoName || line.tonnage === '' || line.tonnage == null) {
        return { ok: false, msg: '第' + n + '行请补全作业过程、货类、货种、吨数' };
      }
      if (WORK_MODES.indexOf(line.process) < 0) return { ok: false, msg: '第' + n + '行作业过程不在允许范围内' };
      if (!cargoOk(line.cargoClass, line.cargoName)) return { ok: false, msg: '第' + n + '行货种必须从属于已选货类' };
      var t = Number(line.tonnage);
      if (!(t > 0) || isNaN(t)) return { ok: false, msg: '第' + n + '行吨数须大于 0' };
      if (String(line.tonnage).indexOf('.') >= 0 && String(line.tonnage).split('.')[1].length > 2) {
        return { ok: false, msg: '第' + n + '行吨数最多保留 2 位小数' };
      }
    }
    if (!phoneOk(p.contact)) return { ok: false, msg: '联系方式须为 11 位手机号' };
    return { ok: true };
  }

  function normalize(p) {
    return {
      customer: String(p.customer || '').trim(),
      contractName: String(p.contractName || '').trim(),
      shipName: String(p.shipName || '').trim(),
      contact: String(p.contact || '').trim(),
      etaAt: String(p.etaAt || p.etaDate || '').trim(),
      originPort: String(p.originPort || '').trim(),
      destPort: String(p.destPort || '').trim(),
      loadType: String(p.loadType || '').trim(),
      lines: (p.lines || []).map(normalizeLine)
    };
  }

  function list(filter) {
    filter = filter || {};
    return loadAll().filter(function (r) {
      if (filter.status && r.status !== filter.status) return false;
      if (filter.shipName && r.shipName.indexOf(filter.shipName) < 0) return false;
      if (filter.customer && r.customer.indexOf(filter.customer) < 0) return false;
      var etaDay = (etaValue(r) || '').slice(0, 10);
      if (filter.etaFrom && etaDay < filter.etaFrom) return false;
      if (filter.etaTo && etaDay > filter.etaTo) return false;
      if (filter.cargoClass && !linesOf(r).some(function (line) { return line.cargoClass === filter.cargoClass; })) return false;
      if (filter.cargoName && !linesOf(r).some(function (line) { return line.cargoName === filter.cargoName; })) return false;
      if (filter.kw) {
        var blob = [r.shipName, r.customer, r.contractName].join(' ').toLowerCase();
        if (blob.indexOf(String(filter.kw).toLowerCase()) < 0) return false;
      }
      return true;
    });
  }

  function create(payload) {
    var p = normalize(payload);
    var chk = validate(p);
    if (!chk.ok) return chk;
    var listAll = loadAll();
    var stamp = nowStamp();
    var row = Object.assign({ id: uid(), status: 'forecast', createdAt: stamp, updatedAt: stamp }, p);
    listAll.unshift(row);
    saveAll(listAll);
    return { ok: true, row: row };
  }

  function update(id, payload) {
    var listAll = loadAll();
    var idx = -1;
    for (var i = 0; i < listAll.length; i++) if (listAll[i].id === id) idx = i;
    if (idx < 0) return { ok: false, msg: '单据不存在' };
    if (listAll[idx].status === 'void') return { ok: false, msg: '已作废单据只读' };
    var p = normalize(payload);
    p.shipName = listAll[idx].shipName;
    var chk = validate(p);
    if (!chk.ok) return chk;
    listAll[idx] = Object.assign({}, listAll[idx], p, { updatedAt: nowStamp() });
    saveAll(listAll);
    return { ok: true, row: listAll[idx] };
  }

  function confirmRow(id) {
    var listAll = loadAll();
    var row = null;
    for (var i = 0; i < listAll.length; i++) if (listAll[i].id === id) row = listAll[i];
    if (!row) return { ok: false, msg: '单据不存在' };
    if (row.status !== 'forecast') return { ok: false, msg: '仅预报可确报' };
    var chk = validate(row);
    if (!chk.ok) return chk;
    var prevStatus = row.status;
    row.status = 'confirmed';
    row.updatedAt = nowStamp();
    saveAll(listAll);
    if (global.ShipDispatchDemo) {
      var created = global.ShipDispatchDemo.createFromForecast(row);
      if (!created.ok) {
        row.status = prevStatus;
        row.updatedAt = nowStamp();
        saveAll(listAll);
        return created;
      }
    }
    return { ok: true };
  }

  function voidRow(id, reason) {
    var listAll = loadAll();
    var row = null;
    for (var i = 0; i < listAll.length; i++) if (listAll[i].id === id) row = listAll[i];
    if (!row) return { ok: false, msg: '单据不存在' };
    if (row.status === 'void') return { ok: false, msg: '单据已作废' };
    if (row.status === 'confirmed' && global.ShipDispatchDemo) {
      var cascade = global.ShipDispatchDemo.voidByForecast(id, reason || '预报作废同步');
      if (!cascade.ok) return cascade;
    }
    row.status = 'void';
    row.voidReason = String(reason || '').trim();
    row.updatedAt = nowStamp();
    saveAll(listAll);
    return { ok: true };
  }

  function statusText(s) {
    if (s === 'forecast') return '预报';
    if (s === 'confirmed') return '确报';
    return '已作废';
  }

  global.ShipForecastDemo = {
    KEY: KEY,
    ships: function () { return clone(SHIPS); },
    customers: function () { return CUSTOMERS.slice(); },
    contractsOf: contractsOf,
    cargoTree: function () { return clone(CARGO); },
    cargoClasses: function () { return Object.keys(CARGO); },
    cargoNames: function (cls) { return (CARGO[cls] || []).slice(); },
    workModes: function () { return WORK_MODES.slice(); },
    ports: function () { return PORTS.slice(); },
    letterOf: letterOf,
    loadAll: loadAll,
    get: get,
    list: list,
    create: create,
    update: update,
    confirmRow: confirmRow,
    voidRow: voidRow,
    validate: validate,
    statusText: statusText,
    cargoText: cargoText,
    modeText: modeText,
    tonnageTotal: tonnageTotal,
    etaValue: etaValue,
    fmtTime: fmtTime,
    reset: function () {
      localStorage.removeItem(KEY);
      if (global.ShipDispatchDemo) global.ShipDispatchDemo.reset();
      loadAll();
    }
  };
})(window);
