# -*- coding: utf-8 -*-
"""合同计费：模板弹窗详参选择 + 费用完整编辑"""
from pathlib import Path

p = Path(r"H:\产品\BMS\prototype\versions\v5.0.0\pages\合同收款_合同管理_page.html")
t = p.read_text(encoding="utf-8")

# --- insert two modals before detail ---
DETAIL_MARK = "    <!-- 详情 -->"
if "modal-pick-tpl" not in t:
    MODALS = r'''
    <!-- 选择费用模板（详参） -->
    <div id="modal-pick-tpl" data-modal class="fixed inset-0 z-[60] hidden items-center justify-center p-3 sm:p-4">
      <div class="absolute inset-0 bg-slate-900/40" onclick="BMS.closeModal('modal-pick-tpl')"></div>
      <div class="relative bg-white rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.16)] w-[880px] max-w-[calc(100vw-1.5rem)] h-[560px] max-h-[calc(100vh-2rem)] overflow-hidden flex flex-col">
        <div class="shrink-0 px-5 py-3.5 border-b flex justify-between items-start gap-3">
          <div>
            <h3 class="text-base font-semibold text-slate-900">选择费用模板</h3>
            <p class="text-xs text-slate-500 mt-0.5" id="pickTplSub">查看参数后选用，仅快速填充本合同，不改模板库</p>
          </div>
          <button type="button" class="w-9 h-9 rounded-xl border border-slate-200 text-slate-400 hover:bg-slate-50" onclick="BMS.closeModal('modal-pick-tpl')"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <div class="flex-1 min-h-0 flex">
          <aside class="w-56 shrink-0 border-r border-slate-200 bg-slate-50/80 overflow-y-auto bill-scroll p-2 space-y-1" id="pickTplList"></aside>
          <div class="flex-1 min-w-0 overflow-y-auto bill-scroll px-5 py-4" id="pickTplDetail"></div>
        </div>
        <div class="shrink-0 px-5 py-3 border-t flex gap-2 items-center">
          <button type="button" id="pickTplConfirm" onclick="confirmPickTpl()" class="btn-cta text-white text-sm px-5 py-2.5 rounded-xl">使用此模板</button>
          <button type="button" onclick="BMS.closeModal('modal-pick-tpl')" class="text-sm px-3 py-2 rounded-xl border border-slate-200 text-slate-600">取消</button>
          <span class="text-xs text-slate-400 ml-auto">选用后可在「编辑费用」中继续改</span>
        </div>
      </div>
    </div>

    <!-- 编辑合同费用参数 -->
    <div id="modal-edit-line" data-modal class="fixed inset-0 z-[60] hidden items-center justify-center p-3 sm:p-4">
      <div class="absolute inset-0 bg-slate-900/40" onclick="BMS.closeModal('modal-edit-line')"></div>
      <div class="relative bg-white rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.16)] w-[720px] max-w-[calc(100vw-1.5rem)] h-[600px] max-h-[calc(100vh-2rem)] overflow-hidden flex flex-col">
        <div class="shrink-0 px-5 py-3.5 border-b flex justify-between items-start gap-3">
          <div>
            <h3 class="text-base font-semibold text-slate-900" id="editLineTitle">编辑费用</h3>
            <p class="text-xs text-slate-500 mt-0.5">仅改本合同参数，不回写基础配置</p>
          </div>
          <button type="button" class="w-9 h-9 rounded-xl border border-slate-200 text-slate-400 hover:bg-slate-50" onclick="BMS.closeModal('modal-edit-line')"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <div class="flex-1 min-h-0 overflow-y-auto bill-scroll px-5 py-4 space-y-4">
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs text-slate-500 mb-1">计价方式</label>
              <select id="elPriceMode" class="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm">
                <option>单价×数量</option><option>固定包干</option><option>免堆+超期</option>
              </select>
            </div>
            <div>
              <label class="block text-xs text-slate-500 mb-1">计量单位</label>
              <select id="elUnit" class="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm"></select>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs text-slate-500 mb-1">基准单价 / 包干（元）</label>
              <input id="elBase" type="number" step="0.01" class="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm" />
            </div>
            <div id="elFreeWrap" class="hidden">
              <label class="block text-xs text-slate-500 mb-1">免堆天数</label>
              <input id="elFreeDays" type="number" min="0" class="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm" value="7" />
            </div>
          </div>
          <div class="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 space-y-3">
            <div class="flex items-center justify-between gap-2">
              <p class="text-sm font-medium text-slate-800">等级计费</p>
              <label class="inline-flex items-center gap-2 text-sm"><input id="elTierOn" type="checkbox" class="rounded border-slate-300" />启用等级</label>
            </div>
            <div class="grid grid-cols-3 gap-3">
              <div>
                <label class="block text-[11px] text-slate-500 mb-1">触发维度</label>
                <select id="elTrigger" class="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm bg-white">
                  <option>累计计费量</option><option>累计金额</option>
                </select>
              </div>
              <div>
                <label class="block text-[11px] text-slate-500 mb-1">档位结果</label>
                <select id="elResult" class="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm bg-white">
                  <option>单价</option><option>折扣</option>
                </select>
              </div>
              <div>
                <label class="block text-[11px] text-slate-500 mb-1">跨档算法</label>
                <select id="elAlgo" class="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm bg-white">
                  <option>分段累进</option><option>全量落档</option>
                </select>
              </div>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-xs bg-white rounded-xl border border-slate-100">
                <thead class="bg-slate-50 text-slate-500">
                  <tr>
                    <th class="px-2 py-2 text-left">等级</th>
                    <th class="px-2 py-2 text-left">名称</th>
                    <th class="px-2 py-2 text-left">下限</th>
                    <th class="px-2 py-2 text-left">上限</th>
                    <th class="px-2 py-2 text-left">单价/折扣</th>
                    <th class="px-2 py-2"></th>
                  </tr>
                </thead>
                <tbody id="elTierBody"></tbody>
              </table>
            </div>
            <button type="button" onclick="addEditTierRow()" class="text-xs text-teal-700 hover:underline">+ 增加等级</button>
          </div>
          <div>
            <label class="block text-xs text-slate-500 mb-1">备注</label>
            <textarea id="elRemark" class="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm h-16" placeholder="可选"></textarea>
          </div>
        </div>
        <div class="shrink-0 px-5 py-3 border-t flex gap-2">
          <button type="button" onclick="saveEditLine()" class="btn-cta text-white text-sm px-5 py-2.5 rounded-xl">保存费用参数</button>
          <button type="button" onclick="BMS.closeModal('modal-edit-line')" class="text-sm px-3 py-2 rounded-xl border border-slate-200 text-slate-600">取消</button>
        </div>
      </div>
    </div>

'''
    t = t.replace(DETAIL_MARK, MODALS + DETAIL_MARK, 1)

# --- update billing hint copy ---
t = t.replace(
    "费种就这些。点左侧费种，在右侧按货种配置参数；选模块只为快速填数，可改。",
    "费种就这些。点左侧费种，右侧按货种配置；通过弹窗选模板看详参，并可在本页完整编辑费用。",
)
t = t.replace(
    "选择模块只为快速填充；改单价不回写 <a href=\"基础配置_费用模块_page.html\" class=\"text-teal-700 hover:underline\">基础配置 · 费用模块</a>。",
    "选模板 / 编辑费用均只改本合同；不回写 <a href=\"基础配置_费用模块_page.html\" class=\"text-teal-700 hover:underline\">基础配置 · 费用模块</a>。",
)

# --- replace JS helpers from applyModuleToLine through updateLineField ---
start = t.index("    function applyModuleToLine(line, moduleId) {")
end = t.index("    function openBilling(code, fromCreate) {")

NEW = r'''    function lineFromTpl(tpl, cargoType) {
      if (!tpl) {
        return {
          instanceId: uid(), cargoType, sourceId: '', sourceName: '',
          unitCode: 'TON', basePrice: 0, priceMode: '单价×数量',
          tierEnabled: false, trigger: '累计计费量', resultType: '单价', algorithm: '全量落档',
          window: '合同期累计', freeDays: null, tiers: [], remark: '', edited: false,
        };
      }
      return {
        instanceId: uid(),
        cargoType,
        sourceId: tpl.sourceId || tpl.id || '',
        sourceName: tpl.name || '',
        unitCode: tpl.unitCode || 'TON',
        basePrice: tpl.basePrice != null ? tpl.basePrice : 0,
        priceMode: tpl.priceMode || '单价×数量',
        tierEnabled: !!tpl.tierEnabled,
        trigger: tpl.trigger || '累计计费量',
        resultType: tpl.resultType || '单价',
        algorithm: tpl.algorithm || '全量落档',
        window: tpl.window || '合同期累计',
        freeDays: tpl.freeDays != null ? tpl.freeDays : null,
        tiers: JSON.parse(JSON.stringify(tpl.tiers || [])),
        remark: tpl.remark || '',
        edited: false,
      };
    }

    function applyModuleToLine(line, moduleId) {
      if (!moduleId) {
        line.sourceId = '';
        line.sourceName = '';
        return;
      }
      const tpl = BMSFeeConfig.cloneForContract(moduleId);
      if (!tpl) return;
      const filled = lineFromTpl(tpl, line.cargoType);
      Object.assign(line, filled, { instanceId: line.instanceId || filled.instanceId, cargoType: line.cargoType });
    }

    function emptyLine(feeName, cargoType) {
      const tid = (FEE_TEMPLATE_MAP[feeName] || {})[cargoType] || '';
      if (tid) {
        const tpl = BMSFeeConfig.cloneForContract(tid);
        if (tpl) return lineFromTpl(tpl, cargoType);
      }
      return lineFromTpl(null, cargoType);
    }

    function ruleSummary(line) {
      const unit = BMSFeeConfig.unitName(line.unitCode);
      const tier = line.tierEnabled
        ? ((line.algorithm || '') + ' · ' + ((line.tiers || []).length) + ' 档')
        : '一口价';
      return (line.priceMode || '—') + ' · ' + unit + ' · ' + line.basePrice + ' 元 · ' + tier;
    }

    function tierTableHtml(tiers, resultType) {
      if (!(tiers || []).length) return '<p class="text-xs text-slate-400">无等级档</p>';
      const valHead = resultType === '折扣' ? '折扣%' : '单价';
      return `<table class="w-full text-xs border border-slate-100 rounded-xl overflow-hidden">
        <thead class="bg-slate-50 text-slate-500"><tr>
          <th class="text-left px-2 py-1.5">等级</th><th class="text-left px-2 py-1.5">名称</th>
          <th class="text-left px-2 py-1.5">下限</th><th class="text-left px-2 py-1.5">上限</th>
          <th class="text-left px-2 py-1.5">${valHead}</th>
        </tr></thead>
        <tbody>${tiers.map((x) => `<tr class="border-t border-slate-50">
          <td class="px-2 py-1.5">${x.level || ''}</td><td class="px-2 py-1.5">${x.name || ''}</td>
          <td class="px-2 py-1.5">${x.min}</td><td class="px-2 py-1.5">${x.max == null ? '∞' : x.max}</td>
          <td class="px-2 py-1.5">${resultType === '折扣' ? (x.discount != null ? x.discount : 100) : x.price}</td>
        </tr>`).join('')}</tbody></table>`;
    }

    function moduleDetailHtml(m) {
      if (!m) return '<p class="text-sm text-slate-400 text-center py-10">请选择左侧模板查看参数</p>';
      return `<div class="space-y-3">
        <div>
          <p class="text-base font-semibold text-slate-900">${m.name}</p>
          <p class="text-xs text-slate-400 mt-1">${m.cargoType || '—'} · ${m.category || ''} · ${m.modeName || ''}</p>
        </div>
        <div class="grid grid-cols-2 gap-2 text-sm">
          <div class="rounded-xl bg-slate-50 px-3 py-2"><div class="text-[11px] text-slate-400">计价方式</div><div class="mt-0.5">${m.priceMode}</div></div>
          <div class="rounded-xl bg-slate-50 px-3 py-2"><div class="text-[11px] text-slate-400">单位</div><div class="mt-0.5">${BMSFeeConfig.unitName(m.unitCode)}</div></div>
          <div class="rounded-xl bg-slate-50 px-3 py-2"><div class="text-[11px] text-slate-400">基准价</div><div class="mt-0.5">${m.basePrice} 元</div></div>
          <div class="rounded-xl bg-slate-50 px-3 py-2"><div class="text-[11px] text-slate-400">等级</div><div class="mt-0.5">${m.tierEnabled ? (m.algorithm + ' / ' + m.resultType) : '未启用'}</div></div>
          <div class="rounded-xl bg-slate-50 px-3 py-2"><div class="text-[11px] text-slate-400">触发</div><div class="mt-0.5">${m.trigger || '—'}</div></div>
          <div class="rounded-xl bg-slate-50 px-3 py-2"><div class="text-[11px] text-slate-400">累计窗口</div><div class="mt-0.5">${m.window || '合同期累计'}</div></div>
        </div>
        ${m.tierEnabled ? ('<div><p class="text-xs font-medium text-slate-600 mb-1.5">等级档位</p>' + tierTableHtml(m.tiers, m.resultType) + '</div>') : ''}
        ${m.remark ? ('<p class="text-xs text-slate-500 leading-relaxed">' + m.remark + '</p>') : ''}
      </div>`;
    }

    let pickTplLineIdx = -1;
    let pickTplSelectedId = '';
    let editLineIdx = -1;

    function openPickTpl(idx) {
      const g = ensureFeeGroup(activeFee);
      const line = g.lines[idx];
      if (!line) return;
      pickTplLineIdx = idx;
      pickTplSelectedId = line.sourceId || '';
      document.getElementById('pickTplSub').textContent =
        activeFee + ' · ' + line.cargoType + ' — 查看参数后选用（快速填充）';
      const list = modulesFor(line.cargoType, activeFee);
      if (!pickTplSelectedId && list.length) pickTplSelectedId = list[0].id;
      const box = document.getElementById('pickTplList');
      box.innerHTML = list.map((m) => {
        const on = m.id === pickTplSelectedId;
        return `<button type="button" onclick="selectPickTpl('${m.id}')" class="w-full text-left px-3 py-2.5 rounded-xl text-xs ${on ? 'bg-teal-700 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:border-teal-200'}">
          <div class="font-medium truncate">${m.modeName || m.name}</div>
          <div class="${on ? 'text-teal-100' : 'text-slate-400'} mt-0.5 truncate">${m.basePrice} 元 · ${BMSFeeConfig.unitName(m.unitCode)}</div>
        </button>`;
      }).join('') || '<p class="text-xs text-slate-400 p-3 text-center">暂无可用模板</p>';
      renderPickTplDetail();
      BMS.openModal('modal-pick-tpl');
    }

    function selectPickTpl(id) {
      pickTplSelectedId = id;
      openPickTpl(pickTplLineIdx);
    }

    function renderPickTplDetail() {
      const m = BMSFeeConfig.getFees().find((x) => x.id === pickTplSelectedId);
      document.getElementById('pickTplDetail').innerHTML = moduleDetailHtml(m);
      document.getElementById('pickTplConfirm').disabled = !m;
    }

    function confirmPickTpl() {
      if (pickTplLineIdx < 0 || !pickTplSelectedId) return;
      const g = ensureFeeGroup(activeFee);
      if (!g.lines[pickTplLineIdx]) return;
      applyModuleToLine(g.lines[pickTplLineIdx], pickTplSelectedId);
      BMS.closeModal('modal-pick-tpl');
      renderFeeSide();
      BMS.toast('已填充模板，可继续「编辑费用」');
    }

    function syncElFreeWrap() {
      const on = document.getElementById('elPriceMode').value === '免堆+超期';
      document.getElementById('elFreeWrap').classList.toggle('hidden', !on);
    }

    function renderEditTierBody(tiers, resultType) {
      const body = document.getElementById('elTierBody');
      const list = tiers && tiers.length ? tiers : [];
      if (!list.length) {
        body.innerHTML = '<tr><td colspan="6" class="px-3 py-3 text-slate-400 text-center">暂无等级，可点下方增加</td></tr>';
        return;
      }
      body.innerHTML = list.map((t, i) => `
        <tr class="border-t border-slate-50">
          <td class="px-2 py-1.5">${i + 1}</td>
          <td class="px-2 py-1.5"><input data-k="name" data-i="${i}" class="w-full border border-slate-200 rounded-lg px-2 py-1" value="${t.name || ''}" /></td>
          <td class="px-2 py-1.5"><input data-k="min" data-i="${i}" type="number" class="w-20 border border-slate-200 rounded-lg px-2 py-1" value="${t.min != null ? t.min : 0}" /></td>
          <td class="px-2 py-1.5"><input data-k="max" data-i="${i}" type="number" class="w-20 border border-slate-200 rounded-lg px-2 py-1" value="${t.max == null ? '' : t.max}" placeholder="空=∞" /></td>
          <td class="px-2 py-1.5"><input data-k="${resultType === '折扣' ? 'discount' : 'price'}" data-i="${i}" type="number" step="0.01" class="w-20 border border-slate-200 rounded-lg px-2 py-1" value="${resultType === '折扣' ? (t.discount != null ? t.discount : 100) : (t.price != null ? t.price : 0)}" /></td>
          <td class="px-2 py-1.5"><button type="button" class="text-slate-300 hover:text-rose-500" onclick="removeEditTierRow(${i})"><i class="fa-solid fa-xmark"></i></button></td>
        </tr>`).join('');
    }

    function collectEditTiers() {
      const resultType = document.getElementById('elResult').value;
      const rows = Array.from(document.querySelectorAll('#elTierBody tr')).filter((tr) => tr.querySelector('input'));
      return rows.map((tr, i) => {
        const get = (k) => {
          const el = tr.querySelector(`input[data-k="${k}"]`);
          return el ? el.value : '';
        };
        const maxRaw = get('max');
        const row = {
          level: i + 1,
          name: get('name') || ('等级' + (i + 1)),
          min: Number(get('min')) || 0,
          max: maxRaw === '' ? null : Number(maxRaw),
          price: 0,
          discount: 100,
        };
        if (resultType === '折扣') row.discount = Number(get('discount')) || 100;
        else row.price = Number(get('price')) || 0;
        return row;
      });
    }

    function addEditTierRow() {
      const tiers = collectEditTiers();
      const resultType = document.getElementById('elResult').value;
      const last = tiers[tiers.length - 1];
      tiers.push({
        level: tiers.length + 1,
        name: '等级' + (tiers.length + 1),
        min: last ? (last.max != null ? last.max : last.min) : 0,
        max: null,
        price: last ? last.price : Number(document.getElementById('elBase').value) || 0,
        discount: 100,
      });
      renderEditTierBody(tiers, resultType);
    }

    function removeEditTierRow(i) {
      const tiers = collectEditTiers();
      tiers.splice(i, 1);
      renderEditTierBody(tiers, document.getElementById('elResult').value);
    }

    function openEditLine(idx) {
      const g = ensureFeeGroup(activeFee);
      const line = g.lines[idx];
      if (!line) return;
      editLineIdx = idx;
      document.getElementById('editLineTitle').textContent = '编辑费用 · ' + activeFee + ' · ' + line.cargoType;
      const unitSel = document.getElementById('elUnit');
      unitSel.innerHTML = BMSFeeConfig.getUnits().filter((u) => u.status === '启用').map((u) =>
        `<option value="${u.code}" ${u.code === line.unitCode ? 'selected' : ''}>${u.name}</option>`
      ).join('');
      document.getElementById('elPriceMode').value = line.priceMode || '单价×数量';
      document.getElementById('elBase').value = line.basePrice != null ? line.basePrice : 0;
      document.getElementById('elFreeDays').value = line.freeDays != null ? line.freeDays : 7;
      document.getElementById('elTierOn').checked = !!line.tierEnabled;
      document.getElementById('elTrigger').value = line.trigger || '累计计费量';
      document.getElementById('elResult').value = line.resultType || '单价';
      document.getElementById('elAlgo').value = line.algorithm || '分段累进';
      document.getElementById('elRemark').value = line.remark || '';
      syncElFreeWrap();
      renderEditTierBody(line.tiers || [], line.resultType || '单价');
      document.getElementById('elPriceMode').onchange = syncElFreeWrap;
      document.getElementById('elResult').onchange = () => renderEditTierBody(collectEditTiers(), document.getElementById('elResult').value);
      BMS.openModal('modal-edit-line');
    }

    function saveEditLine() {
      const g = ensureFeeGroup(activeFee);
      if (editLineIdx < 0 || !g.lines[editLineIdx]) return;
      const line = g.lines[editLineIdx];
      const tierOn = document.getElementById('elTierOn').checked;
      const tiers = tierOn ? collectEditTiers() : [];
      if (tierOn && !tiers.length) { BMS.toast('启用等级时请至少一档', 'warn'); return; }
      line.priceMode = document.getElementById('elPriceMode').value;
      line.unitCode = document.getElementById('elUnit').value;
      line.basePrice = Number(document.getElementById('elBase').value) || 0;
      line.freeDays = line.priceMode === '免堆+超期' ? (Number(document.getElementById('elFreeDays').value) || 0) : null;
      line.tierEnabled = tierOn;
      line.trigger = document.getElementById('elTrigger').value;
      line.resultType = document.getElementById('elResult').value;
      line.algorithm = document.getElementById('elAlgo').value;
      line.window = '合同期累计';
      line.tiers = tiers;
      line.remark = document.getElementById('elRemark').value.trim();
      line.edited = true;
      BMS.closeModal('modal-edit-line');
      renderFeeSide();
      BMS.toast('费用参数已更新（仅本合同）');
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
      hint.textContent = '按货种分行；选模板看详参，或直接编辑费用';

      Array.from(pick.options).forEach((o) => {
        o.disabled = g.lines.some((l) => l.cargoType === o.value);
      });

      if (!g.lines.length) {
        box.innerHTML = `<div class="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 p-8 text-center text-sm text-slate-400">「${activeFee}」尚未配置。<br/>选择货种后点「添加货种参数」，再「选择模板」或「编辑费用」。</div>`;
        return;
      }

      box.innerHTML = g.lines.map((line, idx) => `
        <div class="rounded-xl border border-slate-200 p-4 bg-white">
          <div class="flex flex-wrap justify-between gap-2 items-start">
            <div class="min-w-0">
              <p class="text-sm font-semibold text-slate-900">${line.cargoType}${line.edited ? ' <span class="text-amber-600 text-xs font-normal">已改</span>' : ''}</p>
              <p class="text-[11px] text-slate-400 mt-0.5 truncate">${line.sourceName ? ('模板：' + line.sourceName) : '未选模板（手工）'}</p>
              <p class="text-xs text-slate-600 mt-1.5 leading-relaxed">${ruleSummary(line)}</p>
            </div>
            <button type="button" class="text-slate-400 hover:text-rose-600 text-xs px-2 py-1 shrink-0" onclick="removeCargoLine(${idx})"><i class="fa-solid fa-trash-can"></i></button>
          </div>
          <div class="mt-3 flex flex-wrap gap-2">
            <button type="button" onclick="openPickTpl(${idx})" class="text-sm px-3 py-1.5 rounded-lg border border-teal-200 text-teal-800 bg-teal-50 hover:bg-teal-100"><i class="fa-solid fa-table-list mr-1"></i>选择模板</button>
            <button type="button" onclick="openEditLine(${idx})" class="text-sm px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"><i class="fa-solid fa-pen-to-square mr-1"></i>编辑费用</button>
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
      if (!g.lines.length) {
        billFeeGroups = billFeeGroups.filter((x) => x.feeName !== activeFee || x.lines.length);
      }
      renderFeeSide();
    }

'''

t = t[:start] + NEW + t[end:]

# detail view: show rule summary
old_detail_row = """                ${g.lines.map((line) => `<tr class="border-t border-slate-50">
                  <td class="px-4 py-2.5">${line.cargoType}</td>
                  <td class="px-4 py-2.5 text-slate-500">${line.sourceName || line.sourceId || '手工'}</td>
                  <td class="px-4 py-2.5">${BMSFeeConfig.unitName(line.unitCode)}</td>
                  <td class="px-4 py-2.5">${line.basePrice}${line.edited ? ' <span class="text-amber-600 text-xs">已改</span>' : ''}</td>
                </tr>`).join('')}"""

new_detail_row = """                ${g.lines.map((line) => `<tr class="border-t border-slate-50">
                  <td class="px-4 py-2.5">${line.cargoType}</td>
                  <td class="px-4 py-2.5 text-slate-500">${line.sourceName || line.sourceId || '手工'}</td>
                  <td class="px-4 py-2.5" colspan="2">${ruleSummary(line)}${line.edited ? ' <span class="text-amber-600 text-xs">已改</span>' : ''}</td>
                </tr>`).join('')}"""

if old_detail_row in t:
    t = t.replace(old_detail_row, new_detail_row)
    t = t.replace(
        '<thead class="text-slate-500 text-xs"><tr><th class="text-left px-4 py-2">货种</th><th class="text-left px-4 py-2">费用模块</th><th class="text-left px-4 py-2">单位</th><th class="text-left px-4 py-2">单价</th></tr></thead>',
        '<thead class="text-slate-500 text-xs"><tr><th class="text-left px-4 py-2">货种</th><th class="text-left px-4 py-2">模板</th><th class="text-left px-4 py-2" colspan="2">计费规则</th></tr></thead>',
    )

# remove obsolete onPickModule / updateLineField / moduleOptionsHtml if still present after partial replace
# (applyModule block replaced; moduleOptionsHtml may remain unused - ok)

p.write_text(t, encoding="utf-8")
print("patched ok", "modal-pick-tpl" in t, "openEditLine" in t, "confirmPickTpl" in t)
