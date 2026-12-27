# -*- coding: utf-8 -*-
from pathlib import Path

p = Path(r"H:\产品\BMS\prototype\versions\v5.0.0\pages\合同收款_合同管理_page.html")
text = p.read_text(encoding="utf-8")
start = text.find("    const TYPE_PACKS = {")
end = text.find("    function openContractForm(mode, code) {")
if start < 0 or end < 0:
    raise SystemExit(f"anchors not found start={start} end={end}")

new_block = r'''
    function syncBillSteps() {
      const hasCargo = billCargoTypes.length > 0;
      const hasFee = billFeeItems.length > 0;
      document.getElementById('step1Dot').className = 'step-dot ' + (hasCargo ? 'on' : 'off');
      document.getElementById('step2Dot').className = 'step-dot ' + (hasFee ? 'on' : 'off');
      document.getElementById('step3Dot').className = 'step-dot ' + (hasCargo && hasFee ? 'on' : 'off');
      document.getElementById('billingSaveHint').textContent = hasCargo && hasFee
        ? ('货种 ' + billCargoTypes.join('、') + ' · 费用 ' + billFeeItems.map((f) => f.feeName).join('、'))
        : (hasCargo ? '已选货种，请继续添加费用项' : '请先添加至少一个货种');
    }

    function renderCargoList() {
      const box = document.getElementById('cargoList');
      const pick = document.getElementById('cargoPick');
      Array.from(pick.options).forEach((o) => { o.disabled = billCargoTypes.includes(o.value); });
      if (!billCargoTypes.length) {
        box.innerHTML = '<p class="text-sm text-slate-400 text-center py-3">还没有货种。请选择后点「添加货种」。</p>';
      } else {
        box.innerHTML = '<div class="flex flex-wrap gap-2">' + billCargoTypes.map((c, i) =>
          `<span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-teal-50 text-teal-900 text-sm border border-teal-100">
            <i class="fa-solid fa-box text-teal-600 text-xs"></i>${c}
            <button type="button" class="text-teal-700/70 hover:text-rose-600" onclick="removeCargoType(${i})" title="移除"><i class="fa-solid fa-xmark"></i></button>
          </span>`
        ).join('') + '</div>';
      }
      billFeeItems.forEach((f) => {
        f.applyCargo = (f.applyCargo || []).filter((c) => billCargoTypes.includes(c));
        if (!f.applyCargo.length && billCargoTypes.length) f.applyCargo = billCargoTypes.slice();
      });
      renderFeeItemList();
      syncBillSteps();
    }

    function addCargoType() {
      const v = document.getElementById('cargoPick').value;
      if (!v) return;
      if (billCargoTypes.includes(v)) { BMS.toast('该货种已添加', 'warn'); return; }
      billCargoTypes.push(v);
      renderCargoList();
      BMS.toast('已添加货种：' + v);
    }

    function removeCargoType(idx) {
      billCargoTypes.splice(idx, 1);
      renderCargoList();
    }

    function defaultFeeFromTemplate(feeName, cargo) {
      const map = FEE_TEMPLATE_MAP[feeName] || {};
      const tid = map[cargo] || map['散货'] || map['集装箱'];
      const tpl = tid ? BMSFeeConfig.cloneForContract(tid) : null;
      return {
        instanceId: uid(),
        feeName,
        applyCargo: cargo ? [cargo] : billCargoTypes.slice(),
        unitCode: tpl ? tpl.unitCode : 'TON',
        basePrice: tpl ? tpl.basePrice : 0,
        priceMode: tpl ? tpl.priceMode : '单价×数量',
        sourceId: tid || '',
        edited: false,
      };
    }

    function renderFeeItemList() {
      const box = document.getElementById('feeItemList');
      if (!billFeeItems.length) {
        box.innerHTML = '<p class="text-sm text-slate-400 text-center py-6">还没有费用项。例如本合同只收装卸费，添加一次「装卸费」即可。</p>';
        syncBillSteps();
        return;
      }
      box.innerHTML = billFeeItems.map((f, idx) => {
        const cargoChecks = billCargoTypes.length
          ? billCargoTypes.map((c) => {
              const on = (f.applyCargo || []).includes(c);
              return `<label class="inline-flex items-center gap-1.5 text-xs px-2 py-1 rounded-lg border ${on ? 'bg-teal-50 border-teal-200 text-teal-900' : 'bg-white border-slate-200 text-slate-500'}">
                <input type="checkbox" class="rounded border-slate-300" ${on ? 'checked' : ''} onchange="toggleFeeCargo(${idx}, '${c}', this.checked)" />${c}
              </label>`;
            }).join('')
          : '<span class="text-xs text-amber-600">请先在第一步添加货种</span>';
        const unitOpts = BMSFeeConfig.getUnits().filter((u) => u.status === '启用').map((u) =>
          `<option value="${u.code}" ${u.code === f.unitCode ? 'selected' : ''}>${u.name}</option>`
        ).join('');
        return `<div class="rounded-xl border border-slate-200 p-4 bg-white">
          <div class="flex flex-wrap justify-between gap-2 items-start">
            <div>
              <p class="text-sm font-medium text-slate-900">${f.feeName}</p>
              <p class="text-[11px] text-slate-400 mt-0.5">${f.sourceId ? ('引用模板 ' + f.sourceId) : '手工'}${f.edited ? ' · 已改价' : ''}</p>
            </div>
            <button type="button" class="text-slate-400 hover:text-rose-600 text-xs px-2 py-1" onclick="removeFeeItem(${idx})"><i class="fa-solid fa-trash-can"></i> 移除</button>
          </div>
          <div class="mt-3">
            <p class="text-[11px] text-slate-500 mb-1.5">适用货种</p>
            <div class="flex flex-wrap gap-1.5">${cargoChecks}</div>
          </div>
          <div class="mt-3 grid grid-cols-2 gap-3">
            <div>
              <label class="block text-[11px] text-slate-500 mb-1">单价 / 包干（元）</label>
              <input type="number" step="0.01" class="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" value="${f.basePrice}" onchange="updateFeeItem(${idx}, 'basePrice', Number(this.value)||0)" />
            </div>
            <div>
              <label class="block text-[11px] text-slate-500 mb-1">计量单位</label>
              <select class="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" onchange="updateFeeItem(${idx}, 'unitCode', this.value)">${unitOpts}</select>
            </div>
          </div>
        </div>`;
      }).join('');
      syncBillSteps();
    }

    function addFeeItem() {
      if (!billCargoTypes.length) { BMS.toast('请先添加货种', 'warn'); return; }
      const feeName = document.getElementById('feeItemPick').value;
      if (billFeeItems.some((f) => f.feeName === feeName)) {
        BMS.toast('该费用项已添加，可在下方改适用货种与单价', 'warn');
        return;
      }
      const item = defaultFeeFromTemplate(feeName, billCargoTypes[0]);
      item.applyCargo = billCargoTypes.slice();
      billFeeItems.push(item);
      renderFeeItemList();
      BMS.toast('已添加费用项：' + feeName);
    }

    function removeFeeItem(idx) {
      billFeeItems.splice(idx, 1);
      renderFeeItemList();
    }

    function toggleFeeCargo(idx, cargo, on) {
      const f = billFeeItems[idx];
      if (!f) return;
      f.applyCargo = f.applyCargo || [];
      const i = f.applyCargo.indexOf(cargo);
      if (on && i < 0) f.applyCargo.push(cargo);
      if (!on && i >= 0) f.applyCargo.splice(i, 1);
      f.edited = true;
      renderFeeItemList();
    }

    function updateFeeItem(idx, key, value) {
      if (!billFeeItems[idx]) return;
      billFeeItems[idx][key] = value;
      billFeeItems[idx].edited = true;
    }

    function openBilling(code, fromCreate) {
      const c = contracts.find((x) => x.code === code);
      if (!c) { BMS.toast('合同不存在', 'error'); return; }
      billingCode = code;
      const b = getBilling(code);
      billCargoTypes = b.cargoTypes;
      billFeeItems = b.feeItems;
      document.getElementById('billingSub').textContent =
        (fromCreate ? '合同已保存，请配置货种与费用项 · ' : '') + c.name + '（' + c.code + '）';
      renderCargoList();
      BMS.openModal('modal-billing');
    }

    function saveBilling() {
      if (!billingCode) return;
      if (!billCargoTypes.length) { BMS.toast('请至少添加一个货种', 'warn'); return; }
      if (!billFeeItems.length) { BMS.toast('请至少添加一个费用项', 'warn'); return; }
      for (let i = 0; i < billFeeItems.length; i++) {
        if (!(billFeeItems[i].applyCargo || []).length) {
          BMS.toast('「' + billFeeItems[i].feeName + '」请勾选适用货种', 'warn');
          return;
        }
      }
      billingMap[billingCode] = {
        cargoTypes: billCargoTypes.slice(),
        feeItems: JSON.parse(JSON.stringify(billFeeItems)),
      };
      persistBilling();
      renderContractTable();
      BMS.toast('计费方式已保存');
      BMS.closeModal('modal-billing');
    }

'''

p.write_text(text[:start] + new_block + text[end:], encoding="utf-8")
print("ok", end - start)
