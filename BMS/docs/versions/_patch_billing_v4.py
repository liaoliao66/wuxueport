# -*- coding: utf-8 -*-
from pathlib import Path

p = Path(r"H:\产品\BMS\prototype\versions\v5.0.0\pages\合同收款_合同管理_page.html")
t = p.read_text(encoding="utf-8")
start = t.index("    const CONTRACT_KEY = 'bms_v5_contracts';")
end = t.index("    (function applyQueryPrefill()")

NEW = r'''    const CONTRACT_KEY = 'bms_v5_contracts';
    const BILLING_KEY = 'bms_v5_contract_billing_v4';

    const DEFAULT_CONTRACTS = [
      { code: 'HT-2026-0076', name: '宝钢铁矿铁水联运框架合同', type: '铁水联运框架', customer: '宝钢股份有限公司', terms: '月结 60 天', amount: 860, invoice: 320, receipt: 240, status: '执行中', sign: '2026-01-10', start: '2026-01-01', end: '2026-12-31', dept: '商务部', owner: '陈敏', dueFrom: '自然月结日', remark: '' },
      { code: 'HT-2026-0012', name: '2026 年度集装箱装卸服务合同', type: '装卸服务', customer: '远洋航运有限公司', terms: '货到后 45 天', amount: 1200, invoice: 900, receipt: 680, status: '执行中', sign: '2026-01-15', start: '2026-01-01', end: '2026-12-31', dept: '商务部', owner: '陈敏', dueFrom: '货到 / 作业完成后 N 天', remark: '含桥吊装卸、堆场周转相关服务条款。' },
      { code: 'HT-2026-0008', name: '堆场仓储服务合同', type: '堆存', customer: '港联物流集团', terms: '月结 30 天', amount: 860, invoice: 860, receipt: 860, status: '已完成', sign: '2025-12-01', start: '2026-01-01', end: '2026-06-30', dept: '调度中心', owner: '刘强', dueFrom: '自然月结日', remark: '' },
      { code: 'HT-2026-0015', name: '设备维保年度合同', type: '综合', customer: '港机装备股份', terms: '季度结算（季末）', amount: 420, invoice: 280, receipt: 150, status: '执行中', sign: '2026-02-01', start: '2026-01-01', end: '2026-12-31', dept: '设备部', owner: '周杰', dueFrom: '季度末', remark: '' },
    ];

    /** 费用名 → 推荐模块 id（按货种，仅作默认建议） */
    const FEE_TEMPLATE_MAP = {
      '装卸费': { '散货': 'BULK_TON', '件杂货': 'BULK_TON', '集装箱': 'CNTR_TEU' },
      '堆存费': { '散货': 'STG_TON_DAY', '件杂货': 'STG_TON_DAY', '集装箱': 'STG_TEU_DAY' },
      '过磅费': { '散货': 'FEE_WEIGH', '件杂货': 'FEE_WEIGH', '集装箱': 'FEE_WEIGH' },
      '清舱费': { '散货': 'BULK_SWEEP', '件杂货': 'BULK_SWEEP', '集装箱': 'BULK_SWEEP' },
      '过驳费': { '散货': 'BULK_LIGHTER', '件杂货': 'BULK_LIGHTER', '集装箱': 'BULK_LIGHTER' },
    };

    const FEE_CAT = {
      '装卸费': '装卸', '堆存费': '堆存', '过磅费': '附加', '清舱费': '装卸', '过驳费': '装卸',
    };

    /** 新结构：按货种分组挂费用 */
    const DEFAULT_BILLING = {
      'HT-2026-0012': {
        cargoGroups: [
          { cargoType: '集装箱', fees: [
            { feeName: '装卸费', sourceId: 'CNTR_TEU', sourceName: '集装箱装卸 · 按 TEU', unitCode: 'TEU', basePrice: 420, priceMode: '单价×数量', edited: false },
          ]},
        ],
      },
      'HT-2026-0076': {
        cargoGroups: [
          { cargoType: '散货', fees: [
            { feeName: '装卸费', sourceId: 'BULK_TON', sourceName: '散货装卸 · 按吨计价', unitCode: 'TON', basePrice: 12, priceMode: '单价×数量', edited: false },
            { feeName: '堆存费', sourceId: 'STG_TON_DAY', sourceName: '堆存 · 吨·天超期', unitCode: 'TON_DAY', basePrice: 0.8, priceMode: '单价×数量', edited: false },
          ]},
        ],
      },
      'HT-2026-0008': {
        cargoGroups: [
          { cargoType: '散货', fees: [
            { feeName: '装卸费', sourceId: 'BULK_TON', sourceName: '散货装卸 · 按吨计价', unitCode: 'TON', basePrice: 12, priceMode: '单价×数量', edited: false },
            { feeName: '堆存费', sourceId: 'STG_TON_DAY', sourceName: '堆存 · 吨·天超期', unitCode: 'TON_DAY', basePrice: 0.8, priceMode: '单价×数量', edited: false },
          ]},
          { cargoType: '件杂货', fees: [
            { feeName: '装卸费', sourceId: 'BULK_TON', sourceName: '散货装卸 · 按吨计价', unitCode: 'TON', basePrice: 12, priceMode: '单价×数量', edited: false },
          ]},
        ],
      },
    };

    function readJson(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        if (!raw) return JSON.parse(JSON.stringify(fallback));
        return JSON.parse(raw);
      } catch (e) {
        return JSON.parse(JSON.stringify(fallback));
      }
    }

    let contracts = readJson(CONTRACT_KEY, DEFAULT_CONTRACTS);
    let billingMap = readJson(BILLING_KEY, DEFAULT_BILLING);
    let billingCode = '';
    /** @type {{ cargoType: string, fees: any[] }[]} */
    let billGroups = [];
    let activeCargo = '';
    let formMode = 'create';

    function persistContracts() {
      localStorage.setItem(CONTRACT_KEY, JSON.stringify(contracts));
    }
    function persistBilling() {
      localStorage.setItem(BILLING_KEY, JSON.stringify(billingMap));
    }

    function uid() {
      return 'BI_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    }

    /** 兼容旧 v3：cargoTypes + feeItems(applyCargo) → cargoGroups */
    function normalizeBilling(raw) {
      if (!raw) return { cargoGroups: [] };
      if (Array.isArray(raw)) return { cargoGroups: [] };
      if (raw.cargoGroups) {
        return { cargoGroups: JSON.parse(JSON.stringify(raw.cargoGroups)) };
      }
      const groups = [];
      const map = {};
      (raw.cargoTypes || []).forEach((ct) => {
        map[ct] = { cargoType: ct, fees: [] };
        groups.push(map[ct]);
      });
      (raw.feeItems || []).forEach((f) => {
        const cargos = (f.applyCargo && f.applyCargo.length) ? f.applyCargo : (raw.cargoTypes || []);
        cargos.forEach((ct) => {
          if (!map[ct]) {
            map[ct] = { cargoType: ct, fees: [] };
            groups.push(map[ct]);
          }
          map[ct].fees.push({
            instanceId: uid(),
            feeName: f.feeName,
            sourceId: f.sourceId || '',
            sourceName: f.sourceName || f.sourceId || '',
            unitCode: f.unitCode || 'TON',
            basePrice: f.basePrice != null ? f.basePrice : 0,
            priceMode: f.priceMode || '单价×数量',
            edited: !!f.edited,
          });
        });
      });
      return { cargoGroups: groups };
    }

    function getBilling(code) {
      return normalizeBilling(billingMap[code]);
    }

    function feeCount(b) {
      return (b.cargoGroups || []).reduce((s, g) => s + (g.fees || []).length, 0);
    }

    function billingStatusText(code) {
      const b = getBilling(code);
      const n = (b.cargoGroups || []).length;
      const f = feeCount(b);
      if (!n && !f) {
        return '<span class="text-xs px-2 py-0.5 rounded-full bg-amber-50 text-amber-700">未配置</span>';
      }
      return `<span class="text-xs px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">货种 ${n} · 费用 ${f}</span>`;
    }

    function statusBadge(st) {
      if (st === '已完成') return 'bg-emerald-50 text-emerald-700';
      if (st === '已终止' || st === '已作废') return 'bg-slate-100 text-slate-500';
      return 'bg-sky-50 text-sky-700';
    }

    function typeBadge(t) {
      return t === '铁水联运框架' ? 'bg-teal-50 text-teal-800' : 'bg-slate-100 text-slate-700';
    }

    function renderContractTable() {
      const body = document.getElementById('contractTableBody');
      body.innerHTML = contracts.map((c) => `
        <tr class="border-t row-hover">
          <td class="px-5 py-3"><button type="button" class="text-teal-700 hover:underline text-left" onclick="openContractDetail('${c.code}')">${c.name}</button></td>
          <td class="px-4 py-3">${c.code}</td>
          <td class="px-4 py-3"><span class="text-xs px-2 py-0.5 rounded-full ${typeBadge(c.type)}">${c.type}</span></td>
          <td class="px-4 py-3">${c.customer}</td>
          <td class="px-4 py-3">${c.terms}</td>
          <td class="px-4 py-3">${Number(c.amount).toLocaleString('zh-CN')} 万</td>
          <td class="px-4 py-3">${billingStatusText(c.code)}</td>
          <td class="px-4 py-3 text-violet-700">${Number(c.invoice || 0).toLocaleString('zh-CN')} 万</td>
          <td class="px-4 py-3">${Number(c.receipt || 0).toLocaleString('zh-CN')} 万</td>
          <td class="px-4 py-3"><span class="text-xs px-2 py-0.5 rounded-full ${statusBadge(c.status)}">${c.status}</span></td>
          <td class="px-5 py-3 space-x-2 whitespace-nowrap">
            <button type="button" onclick="openBilling('${c.code}')" class="text-teal-700 hover:underline">计费方式</button>
            <button type="button" onclick="openContractForm('edit','${c.code}')" class="hover:text-teal-700">编辑</button>
            <a href="合同收款_开票记录_page.html?open=modal-invoice&contract=${encodeURIComponent(c.code)}" class="text-teal-700">开票</a>
            <a href="合同收款_收款记录_page.html?open=modal-receipt&contract=${encodeURIComponent(c.code)}" class="text-teal-700">收款</a>
          </td>
        </tr>`).join('');
      document.getElementById('contractCount').textContent = '共 ' + contracts.length + ' 条合同';
    }

    function activeGroup() {
      return billGroups.find((g) => g.cargoType === activeCargo) || null;
    }

    function syncBillingHint() {
      const n = billGroups.length;
      const f = billGroups.reduce((s, g) => s + g.fees.length, 0);
      document.getElementById('billingSaveHint').textContent = n
        ? ('货种 ' + n + ' · 费用 ' + f + (activeCargo ? ' · 当前：' + activeCargo : ''))
        : '请先在左侧添加货种';
    }

    function modulesFor(cargoType, feeName) {
      const cat = FEE_CAT[feeName] || '';
      const all = BMSFeeConfig.enabledFees();
      const prefer = all.filter((m) => {
        const cargoOk = !m.cargoType || m.cargoType === '通用' || m.cargoType === cargoType || (cargoType === '件杂货' && m.cargoType === '散货');
        const catOk = !cat || m.category === cat || m.category === '附加';
        return cargoOk && catOk;
      });
      return prefer.length ? prefer : all;
    }

    function moduleOptionsHtml(cargoType, feeName, selectedId) {
      const list = modulesFor(cargoType, feeName);
      let html = '<option value="">不选模块（手工填）</option>';
      list.forEach((m) => {
        html += `<option value="${m.id}" ${m.id === selectedId ? 'selected' : ''}>${m.name}（${m.basePrice} 元）</option>`;
      });
      return html;
    }

    function renderCargoSide() {
      const box = document.getElementById('cargoSideList');
      const pick = document.getElementById('cargoPick');
      Array.from(pick.options).forEach((o) => { o.disabled = billGroups.some((g) => g.cargoType === o.value); });
      if (!billGroups.length) {
        box.innerHTML = '<p class="text-xs text-slate-400 text-center px-2 py-6">还没有货种。<br/>上方选择后点 +</p>';
      } else {
        box.innerHTML = billGroups.map((g) => {
          const on = g.cargoType === activeCargo;
          return `<button type="button" onclick="selectCargo('${g.cargoType}')" class="w-full text-left px-3 py-2.5 rounded-xl text-sm flex items-center justify-between gap-2 ${on ? 'bg-teal-700 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:border-teal-200'}">
            <span class="truncate"><i class="fa-solid fa-box ${on ? 'text-teal-100' : 'text-teal-600'} text-xs mr-1.5"></i>${g.cargoType}</span>
            <span class="inline-flex items-center gap-1 shrink-0">
              <span class="text-[10px] ${on ? 'text-teal-100' : 'text-slate-400'}">${g.fees.length} 项</span>
              <span role="button" class="${on ? 'text-teal-100 hover:text-white' : 'text-slate-300 hover:text-rose-500'} px-0.5" onclick="event.stopPropagation(); removeCargoType('${g.cargoType}')" title="移除货种"><i class="fa-solid fa-xmark text-xs"></i></span>
            </span>
          </button>`;
        }).join('');
      }
      renderFeePanel();
      syncBillingHint();
    }

    function selectCargo(ct) {
      activeCargo = ct;
      renderCargoSide();
    }

    function addCargoType() {
      const v = document.getElementById('cargoPick').value;
      if (!v) return;
      if (billGroups.some((g) => g.cargoType === v)) { BMS.toast('该货种已添加', 'warn'); return; }
      billGroups.push({ cargoType: v, fees: [] });
      activeCargo = v;
      renderCargoSide();
      BMS.toast('已添加货种：' + v);
    }

    function removeCargoType(ct) {
      billGroups = billGroups.filter((g) => g.cargoType !== ct);
      if (activeCargo === ct) activeCargo = billGroups.length ? billGroups[0].cargoType : '';
      renderCargoSide();
    }

    function emptyFeeFromName(feeName, cargoType) {
      const tid = (FEE_TEMPLATE_MAP[feeName] || {})[cargoType] || '';
      const tpl = tid ? BMSFeeConfig.cloneForContract(tid) : null;
      return {
        instanceId: uid(),
        feeName,
        sourceId: tpl ? tpl.sourceId : '',
        sourceName: tpl ? tpl.name : '',
        unitCode: tpl ? tpl.unitCode : 'TON',
        basePrice: tpl ? tpl.basePrice : 0,
        priceMode: tpl ? tpl.priceMode : '单价×数量',
        edited: false,
      };
    }

    function applyModuleToFee(fee, moduleId) {
      if (!moduleId) {
        fee.sourceId = '';
        fee.sourceName = '';
        return;
      }
      const tpl = BMSFeeConfig.cloneForContract(moduleId);
      if (!tpl) return;
      fee.sourceId = tpl.sourceId;
      fee.sourceName = tpl.name;
      fee.unitCode = tpl.unitCode;
      fee.basePrice = tpl.basePrice;
      fee.priceMode = tpl.priceMode;
      fee.edited = false;
    }

    function renderFeePanel() {
      const g = activeGroup();
      const addBar = document.getElementById('feeAddBar');
      const title = document.getElementById('feePanelTitle');
      const hint = document.getElementById('feePanelHint');
      const box = document.getElementById('feeItemList');

      if (!billGroups.length) {
        addBar.classList.add('hidden');
        title.textContent = '请先添加并选择货种';
        hint.textContent = '在左侧添加货种后，在此为该货种挂费用';
        box.innerHTML = '<div class="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 p-8 text-center text-sm text-slate-400">左侧添加「散货」「件杂货」等货种后开始配置</div>';
        return;
      }
      if (!g) {
        addBar.classList.add('hidden');
        title.textContent = '请选择左侧货种';
        hint.textContent = '点选一个货种后，为其添加费用项';
        box.innerHTML = '<div class="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 p-8 text-center text-sm text-slate-400">请选择左侧货种</div>';
        return;
      }

      addBar.classList.remove('hidden');
      title.textContent = g.cargoType + ' · 费用项';
      hint.textContent = '在本货种下逐个添加费用；选模块可快速填单价，填完可改';

      if (!g.fees.length) {
        box.innerHTML = `<div class="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 p-8 text-center text-sm text-slate-400">「${g.cargoType}」下还没有费用项。<br/>上方选费用名 → 添加；添加后可再选模块快速填充。</div>`;
        return;
      }

      const unitOpts = (code) => BMSFeeConfig.getUnits().filter((u) => u.status === '启用').map((u) =>
        `<option value="${u.code}" ${u.code === code ? 'selected' : ''}>${u.name}</option>`
      ).join('');

      box.innerHTML = g.fees.map((f, idx) => `
        <div class="rounded-xl border border-slate-200 p-4 bg-white">
          <div class="flex flex-wrap justify-between gap-2 items-start">
            <div>
              <p class="text-sm font-semibold text-slate-900">${f.feeName}</p>
              <p class="text-[11px] text-slate-400 mt-0.5">${f.sourceName ? ('模块：' + f.sourceName) : '未选模块'}${f.edited ? ' · 已改' : ''}</p>
            </div>
            <button type="button" class="text-slate-400 hover:text-rose-600 text-xs px-2 py-1" onclick="removeFeeItem(${idx})"><i class="fa-solid fa-trash-can"></i> 移除</button>
          </div>
          <div class="mt-3">
            <label class="block text-[11px] text-slate-500 mb-1">选择费用模块（快速填充，可选）</label>
            <select class="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" onchange="onPickModule(${idx}, this.value)">
              ${moduleOptionsHtml(g.cargoType, f.feeName, f.sourceId)}
            </select>
          </div>
          <div class="mt-3 grid grid-cols-2 gap-3">
            <div>
              <label class="block text-[11px] text-slate-500 mb-1">单价 / 包干（元）</label>
              <input type="number" step="0.01" class="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" value="${f.basePrice}" onchange="updateFeeField(${idx}, 'basePrice', Number(this.value)||0)" />
            </div>
            <div>
              <label class="block text-[11px] text-slate-500 mb-1">计量单位</label>
              <select class="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" onchange="updateFeeField(${idx}, 'unitCode', this.value)">${unitOpts(f.unitCode)}</select>
            </div>
          </div>
        </div>`).join('');
    }

    function addFeeItem() {
      const g = activeGroup();
      if (!g) { BMS.toast('请先选择货种', 'warn'); return; }
      const feeName = document.getElementById('feeItemPick').value;
      if (g.fees.some((f) => f.feeName === feeName)) {
        BMS.toast('「' + g.cargoType + '」下已有「' + feeName + '」', 'warn');
        return;
      }
      g.fees.push(emptyFeeFromName(feeName, g.cargoType));
      renderCargoSide();
      BMS.toast('已在「' + g.cargoType + '」下添加「' + feeName + '」');
    }

    function removeFeeItem(idx) {
      const g = activeGroup();
      if (!g) return;
      g.fees.splice(idx, 1);
      renderCargoSide();
    }

    function onPickModule(idx, moduleId) {
      const g = activeGroup();
      if (!g || !g.fees[idx]) return;
      applyModuleToFee(g.fees[idx], moduleId);
      renderFeePanel();
      syncBillingHint();
      if (moduleId) BMS.toast('已用模块数据填充，可继续修改');
    }

    function updateFeeField(idx, key, value) {
      const g = activeGroup();
      if (!g || !g.fees[idx]) return;
      g.fees[idx][key] = value;
      g.fees[idx].edited = true;
      const sub = g.fees[idx];
      // 轻量刷新标题状态
      const cards = document.querySelectorAll('#feeItemList > div');
      if (cards[idx]) {
        const tip = cards[idx].querySelector('p.text-\\[11px\\]');
        if (tip) tip.textContent = (sub.sourceName ? ('模块：' + sub.sourceName) : '未选模块') + ' · 已改';
      }
    }

    function openBilling(code, fromCreate) {
      const c = contracts.find((x) => x.code === code);
      if (!c) { BMS.toast('合同不存在', 'error'); return; }
      billingCode = code;
      const b = getBilling(code);
      billGroups = b.cargoGroups;
      activeCargo = billGroups.length ? billGroups[0].cargoType : '';
      document.getElementById('billingSub').textContent =
        (fromCreate ? '合同已保存 · ' : '') + c.name + '（' + c.code + '）';
      renderCargoSide();
      BMS.openModal('modal-billing');
    }

    function saveBilling() {
      if (!billingCode) return;
      if (!billGroups.length) { BMS.toast('请至少添加一个货种', 'warn'); return; }
      const empty = billGroups.filter((g) => !g.fees.length);
      if (empty.length) {
        BMS.toast('「' + empty[0].cargoType + '」下还没有费用项', 'warn');
        selectCargo(empty[0].cargoType);
        return;
      }
      billingMap[billingCode] = {
        cargoGroups: JSON.parse(JSON.stringify(billGroups)),
      };
      persistBilling();
      renderContractTable();
      BMS.toast('计费方式已保存');
      BMS.closeModal('modal-billing');
    }

    function openContractForm(mode, code) {
      formMode = mode;
      document.getElementById('cFormMode').value = mode;
      document.getElementById('contractFormTitle').textContent = mode === 'create' ? '新建合同' : '编辑合同';
      const c = code ? contracts.find((x) => x.code === code) : null;
      if (c) {
        document.getElementById('cName').value = c.name;
        document.getElementById('cCode').value = c.code;
        document.getElementById('cCode').disabled = true;
        document.getElementById('cCustomer').value = c.customer;
        document.getElementById('cType').value = c.type;
        document.getElementById('cAmount').value = c.amount;
        document.getElementById('cSign').value = c.sign || '';
        document.getElementById('cDept').value = c.dept || '商务部';
        document.getElementById('cTerms').value = c.terms;
        document.getElementById('cDueFrom').value = c.dueFrom || '货到 / 作业完成后 N 天';
        document.getElementById('cStart').value = c.start || '';
        document.getElementById('cEnd').value = c.end || '';
        document.getElementById('cOwner').value = c.owner || '陈敏';
        document.getElementById('cStatus').value = c.status;
        document.getElementById('cRemark').value = c.remark || '';
      } else {
        document.getElementById('cCode').disabled = false;
        document.getElementById('cName').value = '';
        document.getElementById('cCode').value = 'HT-2026-' + String(Math.floor(Math.random() * 9000) + 1000);
        document.getElementById('cCustomer').value = '';
        document.getElementById('cType').value = '装卸服务';
        document.getElementById('cAmount').value = '';
        document.getElementById('cSign').value = '2026-03-01';
        document.getElementById('cDept').value = '商务部';
        document.getElementById('cTerms').value = '货到后 45 天';
        document.getElementById('cDueFrom').value = '货到 / 作业完成后 N 天';
        document.getElementById('cStart').value = '2026-01-01';
        document.getElementById('cEnd').value = '2026-12-31';
        document.getElementById('cOwner').value = '陈敏';
        document.getElementById('cStatus').value = '执行中';
        document.getElementById('cRemark').value = '';
      }
      BMS.openModal('modal-contract');
    }

    function saveContract() {
      const name = document.getElementById('cName').value.trim();
      const code = document.getElementById('cCode').value.trim();
      const cust = document.getElementById('cCustomer').value.trim();
      const amt = Number(document.getElementById('cAmount').value);
      if (!name || !code) { BMS.toast('请填写合同名称与编号', 'error'); return; }
      if (!cust) { BMS.toast('请从客户管理选择客户', 'error'); return; }
      if (!amt || amt <= 0) { BMS.toast('请填写有效合同金额', 'error'); return; }

      const row = {
        code, name,
        type: document.getElementById('cType').value,
        customer: cust,
        terms: document.getElementById('cTerms').value,
        amount: amt,
        invoice: 0,
        receipt: 0,
        status: document.getElementById('cStatus').value,
        sign: document.getElementById('cSign').value,
        start: document.getElementById('cStart').value,
        end: document.getElementById('cEnd').value,
        dept: document.getElementById('cDept').value,
        owner: document.getElementById('cOwner').value,
        dueFrom: document.getElementById('cDueFrom').value,
        remark: document.getElementById('cRemark').value.trim(),
      };

      const mode = document.getElementById('cFormMode').value;
      if (mode === 'create') {
        if (contracts.some((c) => c.code === code)) { BMS.toast('合同编号已存在', 'error'); return; }
        contracts.unshift(row);
        persistContracts();
        renderContractTable();
        BMS.closeModal('modal-contract');
        BMS.toast('合同已保存，请配置计费方式');
        setTimeout(() => openBilling(code, true), 200);
      } else {
        const old = contracts.find((c) => c.code === code);
        if (old) {
          row.invoice = old.invoice || 0;
          row.receipt = old.receipt || 0;
        }
        contracts = contracts.map((c) => (c.code === code ? row : c));
        persistContracts();
        renderContractTable();
        BMS.closeModal('modal-contract');
        BMS.toast('合同基本信息已保存');
      }
    }

    function openContractDetail(code) {
      const c = contracts.find((x) => x.code === code);
      if (!c) return;
      const b = getBilling(code);
      document.getElementById('dName').textContent = c.name;
      document.getElementById('dMeta').textContent = `${c.code} · ${c.type} · ${c.customer} · ${c.status}`;
      document.getElementById('dAmount').textContent = Number(c.amount).toLocaleString('zh-CN') + ' 万';
      document.getElementById('dInvoice').textContent = Number(c.invoice || 0).toLocaleString('zh-CN') + ' 万';
      document.getElementById('dReceipt').textContent = Number(c.receipt || 0).toLocaleString('zh-CN') + ' 万';
      const n = (b.cargoGroups || []).length;
      const f = feeCount(b);
      const ok = n > 0 && f > 0;
      document.getElementById('dBilling').textContent = ok ? (`货种 ${n} · 费用 ${f}`) : '未配置';
      document.getElementById('dBilling').className = 'mt-1 font-medium ' + (ok ? 'text-emerald-700' : 'text-amber-700');
      document.getElementById('dFeeTable').innerHTML = ok
        ? b.cargoGroups.map((g) => `
          <div class="border-b border-slate-100 last:border-0">
            <div class="px-4 py-2.5 bg-slate-50 text-sm font-medium text-slate-800">${g.cargoType}<span class="ml-2 text-xs font-normal text-slate-400">${g.fees.length} 个费用项</span></div>
            <table class="w-full">
              <thead class="text-slate-500 text-xs"><tr><th class="text-left px-4 py-2">费用项</th><th class="text-left px-4 py-2">费用模块</th><th class="text-left px-4 py-2">单位</th><th class="text-left px-4 py-2">单价</th></tr></thead>
              <tbody>
                ${g.fees.map((fee) => `<tr class="border-t border-slate-50">
                  <td class="px-4 py-2.5">${fee.feeName}</td>
                  <td class="px-4 py-2.5 text-slate-500">${fee.sourceName || fee.sourceId || '手工'}</td>
                  <td class="px-4 py-2.5">${BMSFeeConfig.unitName(fee.unitCode)}</td>
                  <td class="px-4 py-2.5">${fee.basePrice}${fee.edited ? ' <span class="text-amber-600 text-xs">已改</span>' : ''}</td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>`).join('')
        : '<div class="px-4 py-6 text-center text-slate-400 text-sm">尚未配置。左加货种，右在该货种下加费用项。</div>';
      document.getElementById('dBillingBtn').onclick = () => { BMS.closeModal('modal-contract-detail'); openBilling(code); };
      document.getElementById('dEditBtn').onclick = () => { BMS.closeModal('modal-contract-detail'); openContractForm('edit', code); };
      document.getElementById('dInvoiceLink').href = '合同收款_开票记录_page.html?open=modal-invoice&contract=' + encodeURIComponent(code);
      document.getElementById('dReceiptLink').href = '合同收款_收款记录_page.html?open=modal-receipt&contract=' + encodeURIComponent(code);
      BMS.openModal('modal-contract-detail');
    }

'''

out = t[:start] + NEW + t[end:]
p.write_text(out, encoding="utf-8")
print("patched", p, "new_len", len(NEW))
