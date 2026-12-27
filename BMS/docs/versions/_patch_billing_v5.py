# -*- coding: utf-8 -*-
from pathlib import Path

p = Path(r"H:\产品\BMS\prototype\versions\v5.0.0\pages\合同收款_合同管理_page.html")
t = p.read_text(encoding="utf-8")

# 1) page hint
t = t.replace(
    "流程：先<strong>保存合同</strong>，再配计费——左栏加<strong>货种</strong>，右栏在该货种下加<strong>费用项</strong>（可选模块快速填单价，可改）。客户选自 <a href=\"CRM_客户列表_page.html\" class=\"text-teal-700\">客户管理</a>。",
    "流程：先<strong>保存合同</strong>，再配计费——左栏选<strong>费种</strong>，右栏配置该费种在本合同下的参数（可按货种分行；选模块仅快速填充）。客户选自 <a href=\"CRM_客户列表_page.html\" class=\"text-teal-700\">客户管理</a>。",
)

# 2) modal html
old_modal_start = "    <!-- 计费方式：左货种 / 右费用项 -->"
old_modal_end = "    <!-- 详情 -->"
i0 = t.index(old_modal_start)
i1 = t.index(old_modal_end)

NEW_MODAL = r'''    <!-- 计费方式：左全部费种 / 右配置参数 -->
    <div id="modal-billing" data-modal class="fixed inset-0 z-50 hidden items-center justify-center p-3 sm:p-4">
      <div class="absolute inset-0 bg-slate-900/40" onclick="BMS.closeModal('modal-billing')"></div>
      <div class="relative bg-white rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.12)] w-[920px] max-w-[calc(100vw-1.5rem)] h-[640px] max-h-[calc(100vh-2rem)] overflow-hidden flex flex-col">
        <div class="shrink-0 px-5 sm:px-6 py-4 border-b">
          <div class="flex justify-between items-start gap-3">
            <div class="min-w-0">
              <h3 class="text-lg font-semibold text-slate-900">配置计费方式</h3>
              <p class="text-xs text-slate-500 mt-1 truncate" id="billingSub">左栏费种 · 右栏配置本合同参数</p>
            </div>
            <button type="button" class="w-9 h-9 rounded-xl border border-slate-200 text-slate-400 hover:bg-slate-50" onclick="BMS.closeModal('modal-billing')"><i class="fa-solid fa-xmark"></i></button>
          </div>
          <p class="mt-2 text-[11px] text-slate-400 leading-relaxed">费种就这些。点左侧费种，在右侧按货种配置参数；选模块只为快速填数，可改。</p>
        </div>

        <div class="flex-1 min-h-0 flex flex-col md:flex-row">
          <!-- 左：全部费种 -->
          <aside class="md:w-48 shrink-0 border-b md:border-b-0 md:border-r border-slate-200 bg-slate-50/80 flex flex-col">
            <div class="p-3 border-b border-slate-200">
              <p class="text-xs font-medium text-slate-600">全部费种</p>
            </div>
            <div id="feeSideList" class="flex-1 overflow-y-auto bill-scroll p-2 space-y-1"></div>
          </aside>

          <!-- 右：当前费种参数（按货种分行） -->
          <div class="flex-1 min-w-0 flex flex-col min-h-0">
            <div class="shrink-0 px-4 sm:px-5 py-3 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p class="text-sm font-semibold text-slate-900" id="feePanelTitle">请选择费种</p>
                <p class="text-[11px] text-slate-400 mt-0.5" id="feePanelHint">为本合同配置该费种在不同货种下的参数</p>
              </div>
              <div id="feeAddBar" class="hidden flex flex-wrap gap-1.5 items-center">
                <select id="cargoPick" class="border border-slate-200 rounded-lg px-2 py-1.5 text-sm bg-white">
                  <option value="散货">散货</option>
                  <option value="件杂货">件杂货</option>
                  <option value="集装箱">集装箱</option>
                </select>
                <button type="button" onclick="addCargoLine()" class="text-sm px-3 py-1.5 rounded-lg btn-cta text-white inline-flex items-center gap-1"><i class="fa-solid fa-plus"></i>添加货种参数</button>
              </div>
            </div>
            <div id="feeItemList" class="bill-scroll flex-1 overflow-y-auto px-4 sm:px-5 py-4 space-y-3"></div>
            <p class="shrink-0 px-4 sm:px-5 pb-3 text-[11px] text-slate-400">选择模块只为快速填充；改单价不回写 <a href="基础配置_费用模块_page.html" class="text-teal-700 hover:underline">基础配置 · 费用模块</a>。</p>
          </div>
        </div>

        <div class="shrink-0 px-5 sm:px-6 py-3.5 border-t bg-white flex flex-wrap gap-2 sm:gap-3 items-center justify-between">
          <div class="flex flex-wrap gap-2 items-center">
            <button type="button" onclick="saveBilling()" class="btn-cta text-white text-sm px-5 py-2.5 rounded-xl">保存计费方式</button>
            <button type="button" onclick="BMS.closeModal('modal-billing')" class="text-sm px-3 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50">稍后配置</button>
          </div>
          <span id="billingSaveHint" class="text-xs text-slate-400">左选费种，右配参数</span>
        </div>
      </div>
    </div>

'''

t = t[:i0] + NEW_MODAL + t[i1:]

# 3) replace JS from CONTRACT_KEY to applyQueryPrefill
start = t.index("    const CONTRACT_KEY = 'bms_v5_contracts';")
end = t.index("    (function applyQueryPrefill()")

NEW_JS = r'''    const CONTRACT_KEY = 'bms_v5_contracts';
    const BILLING_KEY = 'bms_v5_contract_billing_v5';

    const ALL_FEE_TYPES = ['装卸费', '堆存费', '过磅费', '清舱费', '过驳费'];
    const ALL_CARGO_TYPES = ['散货', '件杂货', '集装箱'];

    const DEFAULT_CONTRACTS = [
      { code: 'HT-2026-0076', name: '宝钢铁矿铁水联运框架合同', type: '铁水联运框架', customer: '宝钢股份有限公司', terms: '月结 60 天', amount: 860, invoice: 320, receipt: 240, status: '执行中', sign: '2026-01-10', start: '2026-01-01', end: '2026-12-31', dept: '商务部', owner: '陈敏', dueFrom: '自然月结日', remark: '' },
      { code: 'HT-2026-0012', name: '2026 年度集装箱装卸服务合同', type: '装卸服务', customer: '远洋航运有限公司', terms: '货到后 45 天', amount: 1200, invoice: 900, receipt: 680, status: '执行中', sign: '2026-01-15', start: '2026-01-01', end: '2026-12-31', dept: '商务部', owner: '陈敏', dueFrom: '货到 / 作业完成后 N 天', remark: '含桥吊装卸、堆场周转相关服务条款。' },
      { code: 'HT-2026-0008', name: '堆场仓储服务合同', type: '堆存', customer: '港联物流集团', terms: '月结 30 天', amount: 860, invoice: 860, receipt: 860, status: '已完成', sign: '2025-12-01', start: '2026-01-01', end: '2026-06-30', dept: '调度中心', owner: '刘强', dueFrom: '自然月结日', remark: '' },
      { code: 'HT-2026-0015', name: '设备维保年度合同', type: '综合', customer: '港机装备股份', terms: '季度结算（季末）', amount: 420, invoice: 280, receipt: 150, status: '执行中', sign: '2026-02-01', start: '2026-01-01', end: '2026-12-31', dept: '设备部', owner: '周杰', dueFrom: '季度末', remark: '' },
    ];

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

    /** feeGroups: [{ feeName, lines: [{ cargoType, sourceId, sourceName, unitCode, basePrice, priceMode, edited }] }] */
    const DEFAULT_BILLING = {
      'HT-2026-0012': {
        feeGroups: [
          { feeName: '装卸费', lines: [
            { cargoType: '集装箱', sourceId: 'CNTR_TEU', sourceName: '集装箱装卸 · 按 TEU', unitCode: 'TEU', basePrice: 420, priceMode: '单价×数量', edited: false },
          ]},
        ],
      },
      'HT-2026-0076': {
        feeGroups: [
          { feeName: '装卸费', lines: [
            { cargoType: '散货', sourceId: 'BULK_TON', sourceName: '散货装卸 · 按吨计价', unitCode: 'TON', basePrice: 12, priceMode: '单价×数量', edited: false },
          ]},
          { feeName: '堆存费', lines: [
            { cargoType: '散货', sourceId: 'STG_TON_DAY', sourceName: '堆存 · 吨·天超期', unitCode: 'TON_DAY', basePrice: 0.8, priceMode: '单价×数量', edited: false },
          ]},
        ],
      },
      'HT-2026-0008': {
        feeGroups: [
          { feeName: '装卸费', lines: [
            { cargoType: '散货', sourceId: 'BULK_TON', sourceName: '散货装卸 · 按吨计价', unitCode: 'TON', basePrice: 12, priceMode: '单价×数量', edited: false },
            { cargoType: '件杂货', sourceId: 'BULK_TON', sourceName: '散货装卸 · 按吨计价', unitCode: 'TON', basePrice: 12, priceMode: '单价×数量', edited: false },
          ]},
          { feeName: '堆存费', lines: [
            { cargoType: '散货', sourceId: 'STG_TON_DAY', sourceName: '堆存 · 吨·天超期', unitCode: 'TON_DAY', basePrice: 0.8, priceMode: '单价×数量', edited: false },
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
    /** @type {{ feeName: string, lines: any[] }[]} */
    let billFeeGroups = [];
    let activeFee = ALL_FEE_TYPES[0];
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

    function ensureFeeGroup(feeName) {
      let g = billFeeGroups.find((x) => x.feeName === feeName);
      if (!g) {
        g = { feeName, lines: [] };
        billFeeGroups.push(g);
      }
      return g;
    }

    function activeFeeGroup() {
      return billFeeGroups.find((x) => x.feeName === activeFee) || null;
    }

    function lineCount(groups) {
      return (groups || []).reduce((s, g) => s + (g.lines || []).length, 0);
    }

    /** 兼容 v4 cargoGroups / 更早结构 → feeGroups */
    function normalizeBilling(raw) {
      if (!raw) return { feeGroups: [] };
      if (Array.isArray(raw)) return { feeGroups: [] };
      if (raw.feeGroups) return { feeGroups: JSON.parse(JSON.stringify(raw.feeGroups)) };

      const map = {};
      const push = (feeName, cargoType, f) => {
        if (!map[feeName]) map[feeName] = { feeName, lines: [] };
        if (map[feeName].lines.some((l) => l.cargoType === cargoType)) return;
        map[feeName].lines.push({
          instanceId: uid(),
          cargoType,
          sourceId: f.sourceId || '',
          sourceName: f.sourceName || f.sourceId || '',
          unitCode: f.unitCode || 'TON',
          basePrice: f.basePrice != null ? f.basePrice : 0,
          priceMode: f.priceMode || '单价×数量',
          edited: !!f.edited,
        });
      };

      if (raw.cargoGroups) {
        raw.cargoGroups.forEach((g) => {
          (g.fees || []).forEach((f) => push(f.feeName, g.cargoType, f));
        });
      } else if (raw.feeItems) {
        (raw.feeItems || []).forEach((f) => {
          const cargos = (f.applyCargo && f.applyCargo.length) ? f.applyCargo : (raw.cargoTypes || ['散货']);
          cargos.forEach((ct) => push(f.feeName, ct, f));
        });
      }
      return { feeGroups: Object.values(map) };
    }

    function getBilling(code) {
      return normalizeBilling(billingMap[code]);
    }

    function billingStatusText(code) {
      const b = getBilling(code);
      const fees = (b.feeGroups || []).filter((g) => (g.lines || []).length).length;
      const lines = lineCount(b.feeGroups);
      if (!fees) {
        return '<span class="text-xs px-2 py-0.5 rounded-full bg-amber-50 text-amber-700">未配置</span>';
      }
      return `<span class="text-xs px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">费种 ${fees} · 参数 ${lines}</span>`;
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

    function syncBillingHint() {
      const used = billFeeGroups.filter((g) => g.lines.length);
      document.getElementById('billingSaveHint').textContent = used.length
        ? ('已配 ' + used.map((g) => g.feeName).join('、') + ' · 当前：' + activeFee)
        : ('当前费种：' + activeFee + '（尚未配置参数）');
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

    function renderFeeSide() {
      const box = document.getElementById('feeSideList');
      box.innerHTML = ALL_FEE_TYPES.map((name) => {
        const g = billFeeGroups.find((x) => x.feeName === name);
        const n = g ? g.lines.length : 0;
        const on = name === activeFee;
        return `<button type="button" onclick="selectFeeType('${name}')" class="w-full text-left px-3 py-2.5 rounded-xl text-sm flex items-center justify-between gap-2 ${on ? 'bg-teal-700 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:border-teal-200'}">
          <span class="truncate">${name}</span>
          <span class="text-[10px] shrink-0 ${on ? 'text-teal-100' : (n ? 'text-teal-700' : 'text-slate-300')}">${n ? n + ' 行' : '未配'}</span>
        </button>`;
      }).join('');
      renderFeePanel();
      syncBillingHint();
    }

    function selectFeeType(name) {
      activeFee = name;
      renderFeeSide();
    }

    function applyModuleToLine(line, moduleId) {
      if (!moduleId) {
        line.sourceId = '';
        line.sourceName = '';
        return;
      }
      const tpl = BMSFeeConfig.cloneForContract(moduleId);
      if (!tpl) return;
      line.sourceId = tpl.sourceId;
      line.sourceName = tpl.name;
      line.unitCode = tpl.unitCode;
      line.basePrice = tpl.basePrice;
      line.priceMode = tpl.priceMode;
      line.edited = false;
    }

    function emptyLine(feeName, cargoType) {
      const tid = (FEE_TEMPLATE_MAP[feeName] || {})[cargoType] || '';
      const line = {
        instanceId: uid(),
        cargoType,
        sourceId: '',
        sourceName: '',
        unitCode: 'TON',
        basePrice: 0,
        priceMode: '单价×数量',
        edited: false,
      };
      if (tid) applyModuleToLine(line, tid);
      return line;
    }

    function renderFeePanel() {
      const g = ensureFeeGroup(activeFee);
      const addBar = document.getElementById('feeAddBar');
      const title = document.getElementById('feePanelTitle');
      const hint = document.getElementById('feePanelHint');
      const box = document.getElementById('feeItemList');
      const pick = document.getElementById('cargoPick');

      addBar.classList.remove('hidden');
      title.textContent = activeFee + ' · 合同参数';
      hint.textContent = '按货种分行配置；本合同不收此费则不添加即可';

      Array.from(pick.options).forEach((o) => {
        o.disabled = g.lines.some((l) => l.cargoType === o.value);
      });

      if (!g.lines.length) {
        box.innerHTML = `<div class="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 p-8 text-center text-sm text-slate-400">「${activeFee}」尚未配置。<br/>选择货种后点「添加货种参数」，再选模块快速填充。</div>`;
        return;
      }

      const unitOpts = (code) => BMSFeeConfig.getUnits().filter((u) => u.status === '启用').map((u) =>
        `<option value="${u.code}" ${u.code === code ? 'selected' : ''}>${u.name}</option>`
      ).join('');

      box.innerHTML = g.lines.map((line, idx) => `
        <div class="rounded-xl border border-slate-200 p-4 bg-white">
          <div class="flex flex-wrap justify-between gap-2 items-start">
            <div>
              <p class="text-sm font-semibold text-slate-900">${line.cargoType}</p>
              <p class="text-[11px] text-slate-400 mt-0.5">${line.sourceName ? ('模块：' + line.sourceName) : '未选模块'}${line.edited ? ' · 已改' : ''}</p>
            </div>
            <button type="button" class="text-slate-400 hover:text-rose-600 text-xs px-2 py-1" onclick="removeCargoLine(${idx})"><i class="fa-solid fa-trash-can"></i> 移除</button>
          </div>
          <div class="mt-3">
            <label class="block text-[11px] text-slate-500 mb-1">选择费用模块（快速填充，可选）</label>
            <select class="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" onchange="onPickModule(${idx}, this.value)">
              ${moduleOptionsHtml(line.cargoType, activeFee, line.sourceId)}
            </select>
          </div>
          <div class="mt-3 grid grid-cols-2 gap-3">
            <div>
              <label class="block text-[11px] text-slate-500 mb-1">单价 / 包干（元）</label>
              <input type="number" step="0.01" class="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" value="${line.basePrice}" onchange="updateLineField(${idx}, 'basePrice', Number(this.value)||0)" />
            </div>
            <div>
              <label class="block text-[11px] text-slate-500 mb-1">计量单位</label>
              <select class="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" onchange="updateLineField(${idx}, 'unitCode', this.value)">${unitOpts(line.unitCode)}</select>
            </div>
          </div>
        </div>`).join('');
    }

    function addCargoLine() {
      const g = ensureFeeGroup(activeFee);
      const cargo = document.getElementById('cargoPick').value;
      if (g.lines.some((l) => l.cargoType === cargo)) {
        BMS.toast('「' + activeFee + '」下已有「' + cargo + '」', 'warn');
        return;
      }
      g.lines.push(emptyLine(activeFee, cargo));
      renderFeeSide();
      BMS.toast('已添加「' + cargo + '」参数');
    }

    function removeCargoLine(idx) {
      const g = ensureFeeGroup(activeFee);
      g.lines.splice(idx, 1);
      // 无参数时从 billFeeGroups 去掉空组（侧栏仍显示全部费种）
      if (!g.lines.length) {
        billFeeGroups = billFeeGroups.filter((x) => x.feeName !== activeFee || x.lines.length);
      }
      renderFeeSide();
    }

    function onPickModule(idx, moduleId) {
      const g = ensureFeeGroup(activeFee);
      if (!g.lines[idx]) return;
      applyModuleToLine(g.lines[idx], moduleId);
      renderFeePanel();
      syncBillingHint();
      if (moduleId) BMS.toast('已用模块数据填充，可继续修改');
    }

    function updateLineField(idx, key, value) {
      const g = ensureFeeGroup(activeFee);
      if (!g.lines[idx]) return;
      g.lines[idx][key] = value;
      g.lines[idx].edited = true;
    }

    function openBilling(code, fromCreate) {
      const c = contracts.find((x) => x.code === code);
      if (!c) { BMS.toast('合同不存在', 'error'); return; }
      billingCode = code;
      const b = getBilling(code);
      billFeeGroups = b.feeGroups;
      const firstUsed = billFeeGroups.find((g) => g.lines.length);
      activeFee = firstUsed ? firstUsed.feeName : ALL_FEE_TYPES[0];
      document.getElementById('billingSub').textContent =
        (fromCreate ? '合同已保存 · ' : '') + c.name + '（' + c.code + '）';
      renderFeeSide();
      BMS.openModal('modal-billing');
    }

    function saveBilling() {
      if (!billingCode) return;
      const used = billFeeGroups.filter((g) => g.lines.length);
      if (!used.length) {
        BMS.toast('请至少配置一个费种参数', 'warn');
        return;
      }
      billingMap[billingCode] = {
        feeGroups: JSON.parse(JSON.stringify(used)),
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
      const used = (b.feeGroups || []).filter((g) => (g.lines || []).length);
      document.getElementById('dName').textContent = c.name;
      document.getElementById('dMeta').textContent = `${c.code} · ${c.type} · ${c.customer} · ${c.status}`;
      document.getElementById('dAmount').textContent = Number(c.amount).toLocaleString('zh-CN') + ' 万';
      document.getElementById('dInvoice').textContent = Number(c.invoice || 0).toLocaleString('zh-CN') + ' 万';
      document.getElementById('dReceipt').textContent = Number(c.receipt || 0).toLocaleString('zh-CN') + ' 万';
      const ok = used.length > 0;
      document.getElementById('dBilling').textContent = ok
        ? (`费种 ${used.length} · 参数 ${lineCount(used)}`)
        : '未配置';
      document.getElementById('dBilling').className = 'mt-1 font-medium ' + (ok ? 'text-emerald-700' : 'text-amber-700');
      document.getElementById('dFeeTable').innerHTML = ok
        ? used.map((g) => `
          <div class="border-b border-slate-100 last:border-0">
            <div class="px-4 py-2.5 bg-slate-50 text-sm font-medium text-slate-800">${g.feeName}<span class="ml-2 text-xs font-normal text-slate-400">${g.lines.length} 个货种</span></div>
            <table class="w-full">
              <thead class="text-slate-500 text-xs"><tr><th class="text-left px-4 py-2">货种</th><th class="text-left px-4 py-2">费用模块</th><th class="text-left px-4 py-2">单位</th><th class="text-left px-4 py-2">单价</th></tr></thead>
              <tbody>
                ${g.lines.map((line) => `<tr class="border-t border-slate-50">
                  <td class="px-4 py-2.5">${line.cargoType}</td>
                  <td class="px-4 py-2.5 text-slate-500">${line.sourceName || line.sourceId || '手工'}</td>
                  <td class="px-4 py-2.5">${BMSFeeConfig.unitName(line.unitCode)}</td>
                  <td class="px-4 py-2.5">${line.basePrice}${line.edited ? ' <span class="text-amber-600 text-xs">已改</span>' : ''}</td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>`).join('')
        : '<div class="px-4 py-6 text-center text-slate-400 text-sm">尚未配置。左选费种，右按货种添加参数。</div>';
      document.getElementById('dBillingBtn').onclick = () => { BMS.closeModal('modal-contract-detail'); openBilling(code); };
      document.getElementById('dEditBtn').onclick = () => { BMS.closeModal('modal-contract-detail'); openContractForm('edit', code); };
      document.getElementById('dInvoiceLink').href = '合同收款_开票记录_page.html?open=modal-invoice&contract=' + encodeURIComponent(code);
      document.getElementById('dReceiptLink').href = '合同收款_收款记录_page.html?open=modal-receipt&contract=' + encodeURIComponent(code);
      BMS.openModal('modal-contract-detail');
    }

'''

t = t[:start] + NEW_JS + t[end:]
p.write_text(t, encoding="utf-8")
print("ok", p.stat().st_size)
