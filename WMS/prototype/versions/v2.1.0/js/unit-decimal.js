/* 计量单位小数位数：原型演示。直接截取，不四舍五入。 */
(function () {
  const UNIT_KEY = 'wms_v210_units';
  const HIST_KEY = 'wms_v210_unit_qty_history';

  const DEFAULT_UNITS = [
    { code: 'DW202606001', name: '桶', symbol: '桶', applyType: '耗材', decimalPlaces: 4, status: '启用' },
    { code: 'DW202606002', name: '台', symbol: '台', applyType: '资产', decimalPlaces: 4, status: '启用' },
    { code: 'DW202606003', name: '米', symbol: 'm', applyType: '通用', decimalPlaces: 4, status: '启用' },
    { code: 'DW202606004', name: '箱', symbol: '箱', applyType: '耗材', decimalPlaces: 4, status: '启用' },
    { code: 'DW202606005', name: '个', symbol: '个', applyType: '资产', decimalPlaces: 4, status: '启用' },
    { code: 'DW202606006', name: '顶', symbol: '顶', applyType: '耗材', decimalPlaces: 4, status: '启用' },
    { code: 'DW202606007', name: '双', symbol: '双', applyType: '耗材', decimalPlaces: 4, status: '启用' },
  ];

  const DEFAULT_HISTORY = [
    { unitName: '米', materialCode: 'DL-00234', materialName: '电缆 YJV-3×2.5', field: '已入库数量', qty: '400.12345' },
    { unitName: '米', materialCode: 'LA-00457', materialName: '钢丝绳', field: '待入库数量', qty: '100.67891' },
    { unitName: '箱', materialCode: 'HC-00089', materialName: '打印纸 A4', field: '已入库数量', qty: '50.0000' },
  ];

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return JSON.parse(JSON.stringify(fallback));
      return JSON.parse(raw);
    } catch (e) {
      return JSON.parse(JSON.stringify(fallback));
    }
  }

  function saveJson(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function getUnits() {
    const list = loadJson(UNIT_KEY, DEFAULT_UNITS);
    return Array.isArray(list) && list.length ? list : JSON.parse(JSON.stringify(DEFAULT_UNITS));
  }

  function setUnits(list) {
    saveJson(UNIT_KEY, list);
  }

  function getHistory() {
    const list = loadJson(HIST_KEY, DEFAULT_HISTORY);
    return Array.isArray(list) ? list : JSON.parse(JSON.stringify(DEFAULT_HISTORY));
  }

  function setHistory(list) {
    saveJson(HIST_KEY, list);
  }

  function findUnitByName(name) {
    return getUnits().find((u) => u.name === name || u.symbol === name) || null;
  }

  function getDecimalPlaces(unitName) {
    const unit = findUnitByName(unitName);
    const n = unit ? Number(unit.decimalPlaces) : 4;
    if (!Number.isInteger(n) || n < 0 || n > 10) return 4;
    return n;
  }

  function truncateQty(raw, places) {
    const text = String(raw == null ? '' : raw).trim();
    if (!text) return '';
    const neg = text.startsWith('-');
    const body = neg ? text.slice(1) : text;
    if (!/^\d+(\.\d*)?$/.test(body) && !/^\.\d+$/.test(body)) return null;
    const normalized = body.startsWith('.') ? `0${body}` : body;
    const parts = normalized.split('.');
    const intPart = parts[0].replace(/^0+(?=\d)/, '') || '0';
    const frac = parts[1] || '';
    const n = Number(places);
    let out;
    if (n <= 0) {
      out = intPart;
    } else if (!frac) {
      out = intPart;
    } else {
      out = `${intPart}.${frac.slice(0, n)}`;
    }
    return (neg ? '-' : '') + out;
  }

  function truncateHistoryForUnit(unitName, places) {
    const next = getHistory().map((row) => {
      if (row.unitName !== unitName) return row;
      const cut = truncateQty(row.qty, places);
      return { ...row, qty: cut == null ? row.qty : cut };
    });
    setHistory(next);
  }

  function statusBadge(status) {
    if (status === '停用') {
      return '<span class="inline-flex rounded-lg px-2 py-0.5 text-xs font-medium ring-1 ring-inset bg-slate-100 text-slate-600 ring-slate-500/20">停用</span>';
    }
    return '<span class="inline-flex rounded-lg px-2 py-0.5 text-xs font-medium ring-1 ring-inset bg-emerald-50 text-emerald-700 ring-emerald-600/20">启用</span>';
  }

  function renderUnitList() {
    const tbody = document.querySelector('[data-wms-unit-tbody]');
    if (!tbody) return;
    const units = getUnits();
    tbody.innerHTML = units.map((u) => {
      const search = `${u.code} ${u.name} ${u.symbol} ${u.applyType} ${u.decimalPlaces} ${u.status}`.toLowerCase();
      return `<tr class="border-t border-slate-100 hover:bg-slate-50/80" data-wms-list-row data-list-search="${search}" data-list-tab="" data-list-filter-status="${u.status}">
        <td class="px-4 py-3.5 text-sm text-slate-700 whitespace-nowrap">${u.code}</td>
        <td class="px-4 py-3.5 text-sm text-slate-700 whitespace-nowrap">${u.name}</td>
        <td class="px-4 py-3.5 text-sm text-slate-700 whitespace-nowrap">${u.symbol}</td>
        <td class="px-4 py-3.5 text-sm text-slate-700 whitespace-nowrap">${u.applyType}</td>
        <td class="px-4 py-3.5 text-sm text-slate-700 whitespace-nowrap" data-unit-decimal-cell>${u.decimalPlaces}</td>
        <td class="px-4 py-3.5 text-sm text-slate-700 whitespace-nowrap">${statusBadge(u.status)}</td>
        <td class="wms-col-actions px-4 py-3.5 text-slate-900 text-right text-sm whitespace-nowrap">
          <a href="config_unit_form.html?mode=view&code=${encodeURIComponent(u.code)}" class="mr-2 hover:underline">查看</a>
          <a href="config_unit_form.html?mode=edit&code=${encodeURIComponent(u.code)}" class="hover:underline">编辑</a>
        </td>
      </tr>`;
    }).join('');
    const count = document.querySelector('[data-wms-list-count]');
    if (count) count.textContent = `共 ${units.length} 条`;
  }

  function fillUnitForm() {
    const form = document.querySelector('[data-wms-unit-form]');
    if (!form) return;
    const params = new URLSearchParams(location.search);
    const mode = params.get('mode') || 'create';
    const code = params.get('code') || '';
    const units = getUnits();
    const current = units.find((u) => u.code === code);
    const title = document.getElementById('wms-modal-title');
    const nameInput = form.querySelector('[data-unit-name]');
    const symbolInput = form.querySelector('[data-unit-symbol]');
    const typeSelect = form.querySelector('[data-unit-type]');
    const decimalInput = form.querySelector('[data-unit-decimal]');
    const codeInput = form.querySelector('[data-unit-code]');
    const saveBtn = document.querySelector('[data-unit-save]');
    const historyBox = document.querySelector('[data-unit-history]');

    if (mode === 'create') {
      if (title) title.textContent = '添加计量单位';
      if (codeInput) codeInput.value = '系统自动生成';
      if (decimalInput) decimalInput.value = '4';
    } else if (current) {
      if (title) title.textContent = mode === 'view' ? '查看计量单位' : '编辑计量单位';
      if (codeInput) codeInput.value = current.code;
      if (nameInput) nameInput.value = current.name;
      if (symbolInput) symbolInput.value = current.symbol;
      if (typeSelect) typeSelect.value = current.applyType;
      if (decimalInput) decimalInput.value = String(current.decimalPlaces);
    }

    if (mode === 'view') {
      form.querySelectorAll('input, select').forEach((el) => {
        if (el.hasAttribute('data-unit-code')) return;
        el.disabled = true;
        el.classList.add('bg-slate-50', 'text-slate-500');
      });
      if (saveBtn) saveBtn.style.display = 'none';
    }

    if (historyBox && current) {
      const rows = getHistory().filter((h) => h.unitName === current.name);
      historyBox.innerHTML = rows.length
        ? `<p class="mb-2 text-xs text-slate-500">该单位历史数量（按当前小数位数展示截取结果）</p>
           <div class="overflow-hidden rounded-xl border border-slate-200"><table class="min-w-full text-sm"><thead class="bg-slate-50"><tr>
           <th class="px-3 py-2 text-left text-xs text-slate-500">物资</th><th class="px-3 py-2 text-left text-xs text-slate-500">数量字段</th><th class="px-3 py-2 text-left text-xs text-slate-500">数量</th>
           </tr></thead><tbody>${rows.map((r) => `<tr class="border-t border-slate-100"><td class="px-3 py-2">${r.materialName}</td><td class="px-3 py-2">${r.field}</td><td class="px-3 py-2 font-medium" data-history-qty>${r.qty}</td></tr>`).join('')}</tbody></table></div>`
        : '<p class="text-xs text-slate-400">暂无该单位历史数量样例</p>';
    } else if (historyBox) {
      historyBox.innerHTML = '';
    }

    saveBtn?.addEventListener('click', () => {
      const name = (nameInput?.value || '').trim();
      const symbol = (symbolInput?.value || '').trim();
      const applyType = typeSelect?.value || '';
      const decimalRaw = (decimalInput?.value || '').trim();
      const decimalPlaces = Number(decimalRaw);
      if (!name || !symbol || !applyType) {
        alert('请完整填写单位名称、单位符号和适用类型');
        return;
      }
      if (!/^\d+$/.test(decimalRaw) || decimalPlaces < 0 || decimalPlaces > 10) {
        alert('小数位数须为 0～10 的整数');
        return;
      }
      const list = getUnits();
      if (mode === 'create') {
        const nextNo = String(list.length + 1).padStart(3, '0');
        list.push({
          code: `DW202606${nextNo}`,
          name,
          symbol,
          applyType,
          decimalPlaces,
          status: '启用',
        });
        setUnits(list);
        location.href = 'config_unit_list.html';
        return;
      }
      if (!current) {
        alert('未找到该计量单位');
        return;
      }
      const changed = Number(current.decimalPlaces) !== decimalPlaces;
      if (changed) {
        const ok = confirm(`小数位数将从 ${current.decimalPlaces} 调整为 ${decimalPlaces}。该单位历史数量将直接截取，是否继续？`);
        if (!ok) return;
      }
      const next = list.map((u) => u.code === current.code ? { ...u, name, symbol, applyType, decimalPlaces } : u);
      setUnits(next);
      if (changed) truncateHistoryForUnit(current.name, decimalPlaces);
      location.href = 'config_unit_list.html';
    });
  }

  function currentInboundUnitName() {
    const el = document.querySelector('[data-inbound-field="unit"]');
    return (el && (el.value || el.textContent) || '').trim();
  }

  function bindQtyInput(input) {
    if (!input || input.dataset.unitDecimalBound) return;
    input.dataset.unitDecimalBound = '1';
    input.setAttribute('step', 'any');
    input.removeAttribute('min');
    const apply = () => {
      if (!input.value) return;
      const places = getDecimalPlaces(currentInboundUnitName());
      const cut = truncateQty(input.value, places);
      if (cut == null) return;
      if (cut !== input.value) input.value = cut;
    };
    input.addEventListener('blur', apply);
    input.addEventListener('change', apply);
  }

  function bindInboundQty() {
    const form = document.querySelector('[data-wms-inbound-form]');
    if (!form) return;
    const unitName = currentInboundUnitName();
    const places = getDecimalPlaces(unitName);
    let hint = form.querySelector('[data-unit-decimal-hint]');
    if (!hint) {
      hint = document.createElement('p');
      hint.dataset.unitDecimalHint = '1';
      hint.className = 'mt-2 text-xs text-slate-500';
      const loc = form.querySelector('[data-wms-inbound-locations]');
      if (loc) loc.appendChild(hint);
    }
    hint.textContent = `当前计量单位「${unitName || '—'}」小数位数为 ${places}。超出位数将直接截取，不四舍五入。例如位数为 4 时，1.23456 变为 1.2345。`;

    const historyHost = form.querySelector('[data-inbound-unit-history]');
    if (historyHost) {
      const unit = findUnitByName(unitName);
      const historyName = unit ? unit.name : unitName;
      const rows = getHistory().filter((h) => h.unitName === historyName);
      historyHost.textContent = rows.length
        ? `历史数量样例：${rows.map((r) => `${r.materialName} ${r.field} ${r.qty}`).join('；')}`
        : '暂无该单位历史数量样例';
    }

    form.querySelectorAll('[data-inbound-qty]').forEach(bindQtyInput);
    const addBtn = form.querySelector('[data-inbound-loc-add]');
    addBtn?.addEventListener('click', () => {
      setTimeout(() => form.querySelectorAll('[data-inbound-qty]').forEach(bindQtyInput), 0);
    });

    const submitBtn = document.querySelector('[data-inbound-submit]');
    submitBtn?.addEventListener('click', () => {
      form.querySelectorAll('[data-inbound-qty]').forEach((input) => {
        if (!input.value) return;
        const cut = truncateQty(input.value, getDecimalPlaces(currentInboundUnitName()));
        if (cut != null) input.value = cut;
      });
    }, true);
  }

  function syncHistoryToCurrentPlaces() {
    const units = getUnits();
    const next = getHistory().map((row) => {
      const unit = units.find((u) => u.name === row.unitName);
      const places = unit ? unit.decimalPlaces : 4;
      const cut = truncateQty(row.qty, places);
      return { ...row, qty: cut == null ? row.qty : cut };
    });
    setHistory(next);
  }

  function init() {
    if (!localStorage.getItem(UNIT_KEY)) setUnits(DEFAULT_UNITS);
    if (!localStorage.getItem(HIST_KEY)) setHistory(DEFAULT_HISTORY);
    syncHistoryToCurrentPlaces();
    renderUnitList();
    fillUnitForm();
    bindInboundQty();
  }

  document.addEventListener('DOMContentLoaded', init);
  window.WMSUnitDecimal = { truncateQty, getDecimalPlaces, getUnits, getHistory };
})();
