/**
 * v2.0.0 船舶预报 · 文字/语音一句拆槽（原型示意）
 */
(function (global) {
  var CN_NUM = { 零: 0, 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
  function ports() {
    var demo = D();
    return demo && demo.ports ? demo.ports() : ['南京港', '武汉港', '九江港', '武穴港', '上海港', '南通港', '芜湖港'];
  }

  function D() { return global.ShipForecastDemo; }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function parseCnInt(text) {
    if (text == null || text === '') return null;
    var arabic = String(text).replace(/,/g, '').match(/(\d+(?:\.\d+)?)/);
    if (arabic) return Number(arabic[1]);
    var s = String(text).replace(/吨|改为|改成/g, '');
    if (!/[零一二两三四五六七八九十百千万]/.test(s)) return null;
    var total = 0, section = 0, number = 0;
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (CN_NUM[ch] != null) { number = CN_NUM[ch]; continue; }
      if (ch === '十') { section += (number || 1) * 10; number = 0; continue; }
      if (ch === '百') { section += (number || 1) * 100; number = 0; continue; }
      if (ch === '千') { section += (number || 1) * 1000; number = 0; continue; }
      if (ch === '万') { total += (section + number) * 10000; section = 0; number = 0; }
    }
    var n = total + section + number;
    return n > 0 ? n : null;
  }

  function compact(s) { return String(s || '').replace(/\s+/g, ''); }

  function normalize(text) {
    return String(text || '')
      .replace(/幺/g, '1')
      .replace(/两/g, '二')
      .replace(/船到船/g, '船-船')
      .replace(/船到场/g, '船-场')
      .replace(/过驳/g, '船-船')
      .replace(/\s+/g, '');
  }

  function pickUnique(hits) {
    var uniq = [];
    (hits || []).forEach(function (h) {
      var key = typeof h === 'string' ? h : (h.id || h.name || h.nameCn || JSON.stringify(h));
      if (uniq.indexOf(key) < 0) uniq.push(key);
    });
    if (!hits || !hits.length) return { status: 'miss', item: null, candidates: [] };
    if (uniq.length === 1) return { status: 'hit', item: hits[0], candidates: hits };
    return { status: 'multi', item: null, candidates: hits };
  }

  function findNames(list, text, aliases) {
    var hits = [];
    (list || []).forEach(function (name) {
      if (name && text.indexOf(compact(name)) >= 0) hits.push(name);
    });
    if (hits.length) return hits;
    Object.keys(aliases || {}).forEach(function (k) {
      if (text.indexOf(k) >= 0 && hits.indexOf(aliases[k]) < 0) hits.push(aliases[k]);
    });
    return hits;
  }

  function parseHourMin(text) {
    var m = text.match(/(\d{1,2})[点时:](\d{1,2})分?/);
    if (m) return { h: Number(m[1]), min: Number(m[2]) };
    m = text.match(/(\d{1,2})[点时]/);
    if (m) return { h: Number(m[1]), min: 0 };
    m = text.match(/([零一二三四五六七八九十]{1,3})点(?:([零一二三四五六七八九十]{1,3})分?)?/);
    if (m) {
      var h = parseCnInt(m[1]);
      var min = m[2] ? parseCnInt(m[2]) : 0;
      if (h != null) return { h: h, min: min || 0 };
    }
    return null;
  }

  function parseLabeledTime(text, labels) {
    var re = new RegExp('(?:' + labels + ')[^0-9零一二三四五六七八九十]{0,6}((?:20\\d{2}[-年/.])?\\d{1,2}[-月/.]\\d{1,2}日?(?:[T\\s]?(?:\\d{1,2}[:点时]\\d{0,2}分?|[零一二三四五六七八九十]{1,3}点(?:[零一二三四五六七八九十\\d]{1,3}分?)?))?)');
    var m = text.match(re);
    if (!m) return '';
    return toDateTime(m[1]);
  }

  function toDateTime(raw) {
    var s = String(raw || '');
    var y = 2026, m = 12, d = 25, h = 8, min = 0;
    var ymd = s.match(/(20\d{2})[-年/.](\d{1,2})[-月/.](\d{1,2})/);
    if (ymd) { y = Number(ymd[1]); m = Number(ymd[2]); d = Number(ymd[3]); }
    else {
      var md = s.match(/(\d{1,2})月(\d{1,2})日/);
      if (md) { m = Number(md[1]); d = Number(md[2]); }
    }
    var hm = parseHourMin(s);
    if (hm) { h = hm.h; min = hm.min; }
    if (h > 23) h = 23;
    return y + '-' + pad(m) + '-' + pad(d) + 'T' + pad(h) + ':' + pad(min);
  }

  function parsePort(text, labels) {
    var PORTS = ports();
    var re = new RegExp('(?:' + labels + ')([^，。；;、]{2,12})');
    var m = text.match(re);
    if (m) {
      var hit = PORTS.filter(function (p) { return m[1].indexOf(p) >= 0 || compact(m[1]).indexOf(compact(p)) >= 0; })[0];
      if (hit) return { value: hit, pending: false };
      return { value: '', pending: true };
    }
    return { value: '', pending: false };
  }

  function parseLoadType(text) {
    if (/又装又卸|装卸/.test(text) && !/装船|卸船/.test(text)) return '装卸';
    if (/卸船|卸货/.test(text)) return '卸船';
    if (/装船|装货/.test(text)) return '装船';
    if (/装卸/.test(text)) return '装卸';
    return '';
  }

  function cargoIndex() {
    var tree = D().cargoTree();
    var list = [];
    Object.keys(tree).forEach(function (cls) {
      (tree[cls] || []).forEach(function (name) {
        list.push({ cargoClass: cls, cargoName: name });
      });
    });
    return list;
  }

  function parseProcess(text) {
    if (/船-船,?船-场|船-船、船-场/.test(text)) return '船-船, 船-场';
    if (text.indexOf('船-场') >= 0) return '船-场';
    if (text.indexOf('船-船') >= 0) return '船-船';
    return '';
  }

  function parseLine(seg) {
    var line = { process: '', cargoClass: '', cargoName: '', tonnage: '' };
    var hit = false;
    var process = parseProcess(seg);
    if (process) { line.process = process; hit = true; }
    var cargos = cargoIndex();
    var cargoHits = cargos.filter(function (g) { return seg.indexOf(g.cargoName) >= 0; });
    if (cargoHits.length === 1) {
      line.cargoClass = cargoHits[0].cargoClass;
      line.cargoName = cargoHits[0].cargoName;
      hit = true;
    } else {
      D().cargoClasses().forEach(function (cls) {
        if (seg.indexOf(cls) >= 0) { line.cargoClass = cls; hit = true; }
      });
    }
    var ton = seg.match(/([零一二三四五六七八九十百千万\d\.]+)吨/);
    if (ton) {
      var n = parseCnInt(ton[1]);
      if (n != null) { line.tonnage = n; hit = true; }
    }
    return hit ? line : null;
  }

  function splitLines(text) {
    var marks = [];
    var re = /第([一二三四五六七八九十\d]+)行/g;
    var m;
    while ((m = re.exec(text))) marks.push({ idx: m.index, no: m[1] });
    var segs = [];
    if (marks.length) {
      marks.forEach(function (mk, i) {
        var end = i + 1 < marks.length ? marks[i + 1].idx : text.length;
        segs.push(text.slice(mk.idx, end));
      });
    } else {
      var parts = text.split(/另外|还有|以及|;|；/);
      parts.forEach(function (p) {
        if (parseLine(p)) segs.push(p);
      });
      if (!segs.length && parseLine(text)) segs.push(text);
    }
    return segs.map(parseLine).filter(Boolean);
  }

  function parseUtterance(raw) {
    var text = normalize(raw);
    var result = { raw: raw, fields: {}, highlights: [], pending: [], candidates: {}, lines: [] };
    var demo = D();

    var customers = findNames(demo.customers(), text, { 武钢: '武钢物流', 联投: '联投港务', 长江货代: '长江货代', 武穴: '武穴矿业' });
    var customer = pickUnique(customers);
    if (customer.status === 'hit') {
      result.fields.customer = customer.item;
      result.highlights.push('customer');
    } else if (customer.status === 'multi') {
      result.pending.push('customer');
      result.candidates.customer = customer.candidates;
    }

    var contractPool = [];
    (customer.status === 'hit' ? demo.contractsOf(customer.item) : demo.customers().reduce(function (acc, c) {
      return acc.concat(demo.contractsOf(c));
    }, [])).forEach(function (name) { contractPool.push(name); });
    var contractHits = [];
    contractPool.forEach(function (name) {
      var cpt = compact(name);
      var code = (name.match(/HT-\d{4}-[A-Z]+-\d+/) || [])[0];
      var tail = name.replace(/^HT-\d{4}-[A-Z]+-\d+\s*/, '');
      if (text.indexOf(cpt) >= 0 || (code && text.indexOf(code) >= 0) || (tail && tail.length >= 2 && text.indexOf(compact(tail)) >= 0)) {
        contractHits.push(name);
      }
    });
    var contract = pickUnique(contractHits);
    if (contract.status === 'hit') {
      result.fields.contractName = contract.item;
      result.highlights.push('contract');
      if (!result.fields.customer) {
        demo.customers().forEach(function (c) {
          if (demo.contractsOf(c).indexOf(contract.item) >= 0) {
            result.fields.customer = c;
            if (result.highlights.indexOf('customer') < 0) result.highlights.push('customer');
          }
        });
      }
    } else if (contract.status === 'multi') {
      result.pending.push('contract');
      result.candidates.contract = contract.candidates;
    }

    var ships = demo.ships().map(function (s) { return s.nameCn; });
    var shipHits = ships.filter(function (name) { return text.indexOf(compact(name)) >= 0; });
    var ship = pickUnique(shipHits);
    if (ship.status === 'hit') {
      result.fields.shipName = ship.item;
      result.highlights.push('ship');
    } else if (ship.status === 'multi') {
      result.pending.push('ship');
      result.candidates.ship = ship.candidates;
    }

    var eta = parseLabeledTime(text, '预抵时间|预抵');
    if (eta) { result.fields.etaAt = eta; result.highlights.push('eta'); }
    var etd = parseLabeledTime(text, '预计离港|离港');
    if (etd) { result.fields.etd = etd; result.highlights.push('etd'); }

    var PORTS = ports();
    var origin = parsePort(text, '起运港|装货港口|装货港');
    if (!origin.value && !origin.pending) {
      var from = text.match(/从([^，。；;]{2,8}港)/);
      if (from) {
        var fromHit = PORTS.filter(function (p) { return from[1].indexOf(p) >= 0; })[0];
        origin = fromHit ? { value: fromHit, pending: false } : { value: '', pending: true };
      }
    }
    if (origin.value) { result.fields.originPort = origin.value; result.highlights.push('origin'); }
    else if (origin.pending) result.pending.push('origin');

    var dest = parsePort(text, '到达港|目的港|卸货港');
    if (!dest.value && !dest.pending) {
      var to = text.match(/(?:到达|开往|到)([^，。；;]{2,8}港)/);
      if (to) {
        var toHit = PORTS.filter(function (p) { return to[1].indexOf(p) >= 0; })[0];
        dest = toHit ? { value: toHit, pending: false } : { value: '', pending: true };
      }
    }
    if (dest.value) { result.fields.destPort = dest.value; result.highlights.push('dest'); }
    else if (dest.pending) result.pending.push('dest');

    var loadType = parseLoadType(text);
    if (loadType) { result.fields.loadType = loadType; result.highlights.push('loadType'); }

    var cap = text.match(/船长([\u4e00-\u9fa5]{2,4})/);
    if (cap) { result.fields.captain = cap[1]; result.highlights.push('captain'); }

    var phone = text.match(/(?:船长(?:联系方式|电话)|联系方式|电话)(1\d{10})/) || text.match(/(1\d{10})/);
    if (phone) { result.fields.captainPhone = phone[1]; result.highlights.push('captainPhone'); }

    var remark = text.match(/备注(?:改为|改成|为|:|：)?([^。；;]+)/);
    if (remark) { result.fields.remark = remark[1]; result.highlights.push('remark'); }

    var lines = splitLines(text);
    if (lines.length) {
      result.lines = lines;
      result.highlights.push('lines');
    }
    return result;
  }

  global.ShipForecastFill = {
    DEMO_CREATE: '客户武钢物流，合同氧化钙中转，船舶远航168，预抵2026年12月28日6点30分，起运港南京港，到达港武穴港，预计离港12月30日18点，卸船，船长张伟，船长电话13800001111。第一行作业过程船-场，散货氧化钙2000吨；第二行作业过程船-船，散货硫矿1200吨。',
    DEMO_EDIT: '备注改为等泊通知',
    parseUtterance: parseUtterance
  };
})(window);
