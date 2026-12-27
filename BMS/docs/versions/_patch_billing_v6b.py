# -*- coding: utf-8 -*-
from pathlib import Path

p = Path(r"H:/产品/BMS/prototype/versions/v5.0.0/pages/合同收款_合同管理_page.html")
t = p.read_text(encoding="utf-8")
reps = []

reps.append((
    """    function modulesFor(cargoType, feeName) {
      const cat = FEE_CAT[feeName] || '';
      const all = BMSFeeConfig.enabledFees();
      const prefer = all.filter((m) => {
        const cargoOk = !m.cargoType || m.cargoType === '通用' || m.cargoType === cargoType || (cargoType === '件杂货' && m.cargoType === '散货');
        const catOk = !cat || m.category === cat || m.category === '附加';
        return cargoOk && catOk;
      });
      return prefer.length ? prefer : all;
    }""",
    """    function modulesFor(cargoType, feeName) {
      const cat = FEE_CAT[feeName] || '';
      const all = BMSFeeConfig.enabledFees();
      const prefer = all.filter((m) => {
        const cargoOk = !m.cargoType || m.cargoType === '通用' || m.cargoType === cargoType || (cargoType === '件杂货' && m.cargoType === '散货');
        const catOk = !cat || m.category === cat;
        return cargoOk && catOk;
      });
      return prefer.length ? prefer : all.filter((m) => !cat || m.category === cat);
    }""",
))

reps.append((
    """          window: '合同期累计', freeDays: null, tiers: [], remark: '', edited: false,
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
    }""",
    """          window: '自然月累计', contractYearStart: '', freeDays: null, tiers: [], remark: '', edited: false,
        };
      }
      const win = (CUM_WINDOWS.indexOf(tpl.window) >= 0) ? tpl.window : '自然月累计';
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
        window: win,
        contractYearStart: tpl.contractYearStart || '',
        freeDays: tpl.freeDays != null ? tpl.freeDays : null,
        tiers: JSON.parse(JSON.stringify(tpl.tiers || [])),
        remark: tpl.remark || '',
        edited: false,
      };
    }""",
))

reps.append((
    """    function ruleSummary(line) {
      const unit = BMSFeeConfig.unitName(line.unitCode);
      const tier = line.tierEnabled
        ? ((line.algorithm || '') + ' · ' + ((line.tiers || []).length) + ' 档')
        : '一口价';
      return (line.priceMode || '—') + ' · ' + unit + ' · ' + line.basePrice + ' 元 · ' + tier;
    }""",
    """    function ruleSummary(line) {
      const unit = BMSFeeConfig.unitName(line.unitCode);
      const tier = line.tierEnabled
        ? ((line.algorithm || '') + ' · ' + ((line.tiers || []).length) + ' 档')
        : '一口价';
      const win = line.window || '自然月累计';
      const cy = (win === '合同年累计' && line.contractYearStart) ? ('（起算 ' + line.contractYearStart + '）') : '';
      return (line.priceMode || '—') + ' · ' + unit + ' · ' + line.basePrice + ' 元 · ' + tier + ' · ' + win + cy;
    }""",
))

reps.append((
    """          <div class="rounded-xl bg-slate-50 px-3 py-2"><div class="text-[11px] text-slate-400">累计窗口</div><div class="mt-0.5">${m.window || '合同期累计'}</div></div>""",
    """          <div class="rounded-xl bg-slate-50 px-3 py-2"><div class="text-[11px] text-slate-400">累计窗口</div><div class="mt-0.5">${m.window || '自然月累计'}</div></div>""",
))

reps.append((
    """    function syncElFreeWrap() {
      const on = document.getElementById('elPriceMode').value === '免堆+超期';
      document.getElementById('elFreeWrap').classList.toggle('hidden', !on);
    }""",
    """    function syncElFreeWrap() {
      const on = document.getElementById('elPriceMode').value === '免堆+超期';
      document.getElementById('elFreeWrap').classList.toggle('hidden', !on);
    }

    function syncElYearStart() {
      const on = document.getElementById('elWindow').value === '合同年累计';
      document.getElementById('elYearStartWrap').classList.toggle('hidden', !on);
    }""",
))

reps.append((
    """      document.getElementById('elTrigger').value = line.trigger || '累计计费量';
      document.getElementById('elResult').value = line.resultType || '单价';
      document.getElementById('elAlgo').value = line.algorithm || '分段累进';
      document.getElementById('elRemark').value = line.remark || '';
      syncElFreeWrap();
      renderEditTierBody(line.tiers || [], line.resultType || '单价');
      document.getElementById('elPriceMode').onchange = syncElFreeWrap;
      document.getElementById('elResult').onchange = () => renderEditTierBody(collectEditTiers(), document.getElementById('elResult').value);
      BMS.openModal('modal-edit-line');
    }""",
    """      document.getElementById('elTrigger').value = line.trigger || '累计计费量';
      document.getElementById('elResult').value = line.resultType || '单价';
      document.getElementById('elAlgo').value = line.algorithm || '分段累进';
      const win = (CUM_WINDOWS.indexOf(line.window) >= 0) ? line.window : '自然月累计';
      document.getElementById('elWindow').value = win;
      const c = contracts.find((x) => x.code === billingCode);
      document.getElementById('elYearStart').value = line.contractYearStart || (c && c.start) || '';
      document.getElementById('elRemark').value = line.remark || '';
      syncElFreeWrap();
      syncElYearStart();
      renderEditTierBody(line.tiers || [], line.resultType || '单价');
      document.getElementById('elPriceMode').onchange = syncElFreeWrap;
      document.getElementById('elResult').onchange = () => renderEditTierBody(collectEditTiers(), document.getElementById('elResult').value);
      BMS.openModal('modal-edit-line');
    }""",
))

reps.append((
    """      line.trigger = document.getElementById('elTrigger').value;
      line.resultType = document.getElementById('elResult').value;
      line.algorithm = document.getElementById('elAlgo').value;
      line.window = '合同期累计';
      line.tiers = tiers;
      line.remark = document.getElementById('elRemark').value.trim();
      line.edited = true;""",
    """      line.trigger = document.getElementById('elTrigger').value;
      line.resultType = document.getElementById('elResult').value;
      line.algorithm = document.getElementById('elAlgo').value;
      line.window = document.getElementById('elWindow').value;
      if (line.window === '合同年累计') {
        const ys = document.getElementById('elYearStart').value;
        if (!ys) { BMS.toast('合同年累计请手选起算日', 'warn'); return; }
        line.contractYearStart = ys;
      } else {
        line.contractYearStart = '';
      }
      line.tiers = tiers;
      line.remark = document.getElementById('elRemark').value.trim();
      line.edited = true;""",
))

reps.append((
    """    function openBilling(code, fromCreate) {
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
      if (window.BMSBizData) {
        const facts = BMSBizData.recalcContractRevenue(billingCode);
        const miss = (facts || []).filter((f) => f.status === 'missing_rule').length;
        BMS.toast('计费已保存，已重算营收' + (miss ? '（' + miss + ' 条缺规则）' : ''));
      } else {
        BMS.toast('计费方式已保存');
      }
      renderContractTable();
      BMS.closeModal('modal-billing');
    }""",
    """    function openBilling(code, fromCreate) {
      const c = contracts.find((x) => x.code === code);
      if (!c) { BMS.toast('合同不存在', 'error'); return; }
      billingCode = code;
      const b = getBilling(code);
      billVersions = b.versions && b.versions.length
        ? JSON.parse(JSON.stringify(b.versions))
        : [{ id: uid(), name: '版本1', effectiveFrom: c.start || '2026-01-01', status: '启用', feeGroups: [] }];
      const sorted = sortedVersions();
      activeVersionId = sorted[sorted.length - 1].id;
      syncActiveFeeGroupsFromVersion();
      const firstUsed = billFeeGroups.find((g) => g.lines.length);
      activeFee = firstUsed ? firstUsed.feeName : ALL_FEE_TYPES[0];
      document.getElementById('billingSub').textContent =
        (fromCreate ? '合同已保存 · ' : '') + c.name + '（' + c.code + '）';
      renderVersionTabs();
      renderFeeSide();
      BMS.openModal('modal-billing');
    }

    function saveBilling() {
      if (!billingCode) return;
      flushFeeGroupsToVersion();
      const enabled = billVersions.filter((v) => v.status !== '停用');
      if (!enabled.length) {
        BMS.toast('请至少保留一个启用版本', 'warn');
        return;
      }
      const dates = enabled.map((v) => v.effectiveFrom);
      if (dates.some((d) => !d)) {
        BMS.toast('每个版本须填写生效起日', 'warn');
        return;
      }
      const uniq = new Set(dates);
      if (uniq.size !== dates.length) {
        BMS.toast('启用版本的生效起日不可重复', 'warn');
        return;
      }
      const anyFee = enabled.some((v) => (v.feeGroups || []).some((g) => (g.lines || []).length));
      if (!anyFee) {
        BMS.toast('请至少在一个版本中配置费种参数', 'warn');
        return;
      }
      // 校验合同年累计起算日
      for (const v of enabled) {
        for (const g of (v.feeGroups || [])) {
          for (const line of (g.lines || [])) {
            if (line.window === '合同年累计' && !line.contractYearStart) {
              BMS.toast(v.name + ' · ' + g.feeName + ' · ' + line.cargoType + '：合同年累计须手选起算日', 'warn');
              return;
            }
          }
        }
      }
      billingMap[billingCode] = {
        versions: JSON.parse(JSON.stringify(billVersions)),
      };
      persistBilling();
      if (window.BMSBizData) {
        const facts = BMSBizData.recalcContractRevenue(billingCode);
        const miss = (facts || []).filter((f) => f.status === 'missing_rule' || f.status === 'missing_version').length;
        BMS.toast('计费已保存，已重算营收' + (miss ? '（' + miss + ' 条缺规则/版本）' : ''));
      } else {
        BMS.toast('计费方式已保存');
      }
      renderContractTable();
      BMS.closeModal('modal-billing');
    }""",
))

reps.append((
    """    function openContractDetail(code) {
      const c = contracts.find((x) => x.code === code);
      if (!c) return;
      const b = getBilling(code);
      const used = (b.feeGroups || []).filter((g) => (g.lines || []).length);
      const invoices = DEMO_INVOICES().filter((x) => x.contract === code);
      const receipts = DEMO_RECEIPTS().filter((x) => x.contract === code);
      const remain = Number(c.amount || 0) - Number(c.receipt || 0);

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

      document.getElementById('dBasicGrid').innerHTML = [
        kv('合同编号', c.code),
        kv('客户', c.customer),
        kv('合同类型', c.type),
        kv('合同状态', c.status),
        kv('签订日期', c.sign),
        kv('有效期', (c.start || '—') + ' ~ ' + (c.end || '—')),
        kv('责任部门', c.dept),
        kv('负责人', c.owner),
        kv('付款条件 / 账期', c.terms),
        kv('应付日起算', c.dueFrom),
        kv('剩余收款', remain.toLocaleString('zh-CN') + ' 万'),
        kv('合同说明', c.remark || '无'),
      ].join('');

      document.getElementById('dFeeTable').innerHTML = ok
        ? used.map((g) => `
          <div class="border-b border-slate-100 last:border-0">
            <div class="px-4 py-2.5 bg-slate-50 text-sm font-medium text-slate-800">${g.feeName}<span class="ml-2 text-xs font-normal text-slate-400">${g.lines.length} 个货种</span></div>
            <table class="w-full">
              <thead class="text-slate-500 text-xs"><tr><th class="text-left px-4 py-2">货种</th><th class="text-left px-4 py-2">模板</th><th class="text-left px-4 py-2">计费规则</th></tr></thead>
              <tbody>
                ${g.lines.map((line) => `<tr class="border-t border-slate-50">
                  <td class="px-4 py-2.5">${line.cargoType}</td>
                  <td class="px-4 py-2.5 text-slate-500">${line.sourceName || line.sourceId || '手工'}</td>
                  <td class="px-4 py-2.5">${ruleSummary(line)}${line.edited ? ' <span class="text-amber-600 text-xs">已改</span>' : ''}</td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>`).join('')
        : '<div class="px-4 py-6 text-center text-slate-400 text-sm">尚未配置计费方式</div>';""",
    """    function openContractDetail(code) {
      const c = contracts.find((x) => x.code === code);
      if (!c) return;
      const b = getBilling(code);
      const vers = sortedDetailVersions(b.versions || []);
      const invoices = DEMO_INVOICES().filter((x) => x.contract === code);
      const receipts = DEMO_RECEIPTS().filter((x) => x.contract === code);
      const remain = Number(c.amount || 0) - Number(c.receipt || 0);

      document.getElementById('dName').textContent = c.name;
      document.getElementById('dMeta').textContent = `${c.code} · ${c.type} · ${c.customer} · ${c.status}`;
      document.getElementById('dAmount').textContent = Number(c.amount).toLocaleString('zh-CN') + ' 万';
      document.getElementById('dInvoice').textContent = Number(c.invoice || 0).toLocaleString('zh-CN') + ' 万';
      document.getElementById('dReceipt').textContent = Number(c.receipt || 0).toLocaleString('zh-CN') + ' 万';
      const ok = vers.some((v) => (v.feeGroups || []).some((g) => (g.lines || []).length));
      document.getElementById('dBilling').textContent = ok
        ? (`版本 ${vers.length} · 参数 ${vers.reduce((s, v) => s + lineCount(v.feeGroups), 0)}`)
        : '未配置';
      document.getElementById('dBilling').className = 'mt-1 font-medium ' + (ok ? 'text-emerald-700' : 'text-amber-700');

      document.getElementById('dBasicGrid').innerHTML = [
        kv('合同编号', c.code),
        kv('客户', c.customer),
        kv('合同类型', c.type),
        kv('合同状态', c.status),
        kv('签订日期', c.sign),
        kv('有效期', (c.start || '—') + ' ~ ' + (c.end || '—')),
        kv('责任部门', c.dept),
        kv('负责人', c.owner),
        kv('付款条件 / 账期', c.terms),
        kv('应付日起算', c.dueFrom),
        kv('剩余收款', remain.toLocaleString('zh-CN') + ' 万'),
        kv('合同说明', c.remark || '无'),
      ].join('');

      document.getElementById('dFeeTable').innerHTML = ok
        ? vers.map((v, vi) => {
            const next = vers[vi + 1];
            const range = next ? (v.effectiveFrom + ' ~ ' + next.effectiveFrom + ' 前') : (v.effectiveFrom + ' 起（当前）');
            const used = (v.feeGroups || []).filter((g) => (g.lines || []).length);
            return `<div class="border-b border-slate-100 last:border-0">
              <div class="px-4 py-2.5 bg-slate-50 text-sm font-medium text-slate-800 flex flex-wrap justify-between gap-2">
                <span>${v.name}<span class="ml-2 text-xs font-normal text-slate-400">${range}</span></span>
                <span class="text-xs font-normal text-slate-400">${v.status || '启用'}</span>
              </div>
              ${used.map((g) => `
                <div class="px-4 py-2 text-xs font-medium text-slate-600 bg-white border-t border-slate-50">${g.feeName}<span class="ml-2 text-slate-400 font-normal">${g.lines.length} 个货种</span></div>
                <table class="w-full">
                  <thead class="text-slate-500 text-xs"><tr><th class="text-left px-4 py-2">货种</th><th class="text-left px-4 py-2">模板</th><th class="text-left px-4 py-2">计费规则</th></tr></thead>
                  <tbody>
                    ${g.lines.map((line) => `<tr class="border-t border-slate-50">
                      <td class="px-4 py-2.5">${line.cargoType}</td>
                      <td class="px-4 py-2.5 text-slate-500">${line.sourceName || line.sourceId || '手工'}</td>
                      <td class="px-4 py-2.5">${ruleSummary(line)}${line.edited ? ' <span class="text-amber-600 text-xs">已改</span>' : ''}</td>
                    </tr>`).join('')}
                  </tbody>
                </table>`).join('') || '<div class="px-4 py-3 text-xs text-slate-400">本版本尚未配置费种</div>'}
            </div>`;
          }).join('')
        : '<div class="px-4 py-6 text-center text-slate-400 text-sm">尚未配置计费方式</div>';""",
))

# insert helper before openContractDetail
needle = "    function openContractDetail(code) {"
helper = """    function sortedDetailVersions(list) {
      return (list || []).slice().sort((a, b) => String(a.effectiveFrom).localeCompare(String(b.effectiveFrom)));
    }

    function openContractDetail(code) {
"""
if needle not in t:
    # might already be partially patched - check after reps
    pass
else:
    # will add after other reps by separate replace
    reps.append((needle, helper))

for i, (a, b) in enumerate(reps):
    if a not in t:
        raise SystemExit(f"block {i} not found:\n{a[:120]}")
    t = t.replace(a, b, 1)
    print("patched", i)

p.write_text(t, encoding="utf-8")
print("done part2")
