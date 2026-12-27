# -*- coding: utf-8 -*-
from pathlib import Path

p = Path(r"H:/产品/BMS/prototype/versions/v5.0.0/pages/合同收款_合同管理_page.html")
t = p.read_text(encoding="utf-8")

replacements = []

replacements.append((
    """    const CONTRACT_KEY = 'bms_v5_contracts';
    const BILLING_KEY = 'bms_v5_contract_billing_v5';

    const ALL_FEE_TYPES = ['装卸费', '堆存费', '过磅费', '清舱费', '过驳费'];
    const ALL_CARGO_TYPES = ['散货', '件杂货', '集装箱'];""",
    """    const CONTRACT_KEY = 'bms_v5_contracts';
    const BILLING_KEY = 'bms_v5_contract_billing_v6';

    const ALL_FEE_TYPES = ['装卸费', '堆存费', '过磅费', '杂项作业费'];
    const ALL_CARGO_TYPES = ['散货', '件杂货', '集装箱'];
    const CUM_WINDOWS = ['自然月累计', '自然年累计', '合同年累计'];""",
))

replacements.append((
    """    const FEE_TEMPLATE_MAP = {
      '装卸费': { '散货': 'BULK_TON', '件杂货': 'BULK_TON', '集装箱': 'CNTR_TEU' },
      '堆存费': { '散货': 'STG_TON_DAY', '件杂货': 'STG_TON_DAY', '集装箱': 'STG_TEU_DAY' },
      '过磅费': { '散货': 'FEE_WEIGH', '件杂货': 'FEE_WEIGH', '集装箱': 'FEE_WEIGH' },
      '清舱费': { '散货': 'BULK_SWEEP', '件杂货': 'BULK_SWEEP', '集装箱': 'BULK_SWEEP' },
      '过驳费': { '散货': 'BULK_LIGHTER', '件杂货': 'BULK_LIGHTER', '集装箱': 'BULK_LIGHTER' },
    };

    const FEE_CAT = {
      '装卸费': '装卸', '堆存费': '堆存', '过磅费': '附加', '清舱费': '装卸', '过驳费': '装卸',
    };""",
    """    const FEE_TEMPLATE_MAP = {
      '装卸费': { '散货': 'BULK_TON', '件杂货': 'BULK_TON', '集装箱': 'CNTR_TEU' },
      '堆存费': { '散货': 'STG_TON_DAY', '件杂货': 'STG_TON_DAY', '集装箱': 'STG_TEU_DAY' },
      '过磅费': { '散货': 'FEE_WEIGH', '件杂货': 'FEE_WEIGH', '集装箱': 'FEE_WEIGH' },
      '杂项作业费': { '散货': 'MISC_LIGHTER', '件杂货': 'MISC_BAG', '集装箱': 'FEE_WEIGH' },
    };

    const FEE_CAT = {
      '装卸费': '装卸', '堆存费': '堆存', '过磅费': '过磅', '杂项作业费': '杂项作业',
    };""",
))

replacements.append((
    """    /** feeGroups: [{ feeName, lines: [{ cargoType, sourceId, sourceName, unitCode, basePrice, priceMode, edited }] }] */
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
    };""",
    """    /** versions: [{ id, name, effectiveFrom, status, feeGroups }] */
    const DEFAULT_BILLING = {
      'HT-2026-0012': {
        versions: [{
          id: 'BV_12_1', name: '版本1', effectiveFrom: '2026-01-01', status: '启用',
          feeGroups: [
            { feeName: '装卸费', lines: [
              { cargoType: '集装箱', sourceId: 'CNTR_TEU', sourceName: '装卸 · 集装箱按 TEU', unitCode: 'TEU', basePrice: 420, priceMode: '单价×数量', window: '自然年累计', edited: false },
            ]},
          ],
        }],
      },
      'HT-2026-0076': {
        versions: [
          {
            id: 'BV_76_1', name: '版本1', effectiveFrom: '2026-01-01', status: '启用',
            feeGroups: [
              { feeName: '装卸费', lines: [
                { cargoType: '散货', sourceId: 'BULK_TON', sourceName: '装卸 · 散货按吨', unitCode: 'TON', basePrice: 12, priceMode: '单价×数量', window: '自然月累计', edited: false },
              ]},
              { feeName: '堆存费', lines: [
                { cargoType: '散货', sourceId: 'STG_TON_DAY', sourceName: '堆存 · 吨·天超期', unitCode: 'TON_DAY', basePrice: 0.8, priceMode: '单价×数量', window: '自然月累计', edited: false },
              ]},
            ],
          },
          {
            id: 'BV_76_2', name: '版本2', effectiveFrom: '2026-07-01', status: '启用',
            feeGroups: [
              { feeName: '装卸费', lines: [
                { cargoType: '散货', sourceId: 'BULK_TON', sourceName: '装卸 · 散货按吨', unitCode: 'TON', basePrice: 11, priceMode: '单价×数量', window: '合同年累计', contractYearStart: '2026-01-01', edited: false },
              ]},
              { feeName: '堆存费', lines: [
                { cargoType: '散货', sourceId: 'STG_TON_DAY', sourceName: '堆存 · 吨·天超期', unitCode: 'TON_DAY', basePrice: 0.8, priceMode: '单价×数量', window: '自然月累计', edited: false },
              ]},
              { feeName: '杂项作业费', lines: [
                { cargoType: '散货', sourceId: 'MISC_LIGHTER', sourceName: '杂项作业 · 过驳', unitCode: 'TON', basePrice: 15, priceMode: '单价×数量', window: '自然月累计', edited: false },
              ]},
            ],
          },
        ],
      },
      'HT-2026-0008': {
        versions: [{
          id: 'BV_08_1', name: '版本1', effectiveFrom: '2026-01-01', status: '启用',
          feeGroups: [
            { feeName: '装卸费', lines: [
              { cargoType: '散货', sourceId: 'BULK_TON', sourceName: '装卸 · 散货按吨', unitCode: 'TON', basePrice: 12, priceMode: '单价×数量', window: '自然月累计', edited: false },
              { cargoType: '件杂货', sourceId: 'BULK_TON', sourceName: '装卸 · 散货按吨', unitCode: 'TON', basePrice: 12, priceMode: '单价×数量', window: '自然月累计', edited: false },
            ]},
            { feeName: '堆存费', lines: [
              { cargoType: '散货', sourceId: 'STG_TON_DAY', sourceName: '堆存 · 吨·天超期', unitCode: 'TON_DAY', basePrice: 0.8, priceMode: '单价×数量', window: '自然月累计', edited: false },
            ]},
          ],
        }],
      },
    };""",
))

replacements.append((
    """    let contracts = readJson(CONTRACT_KEY, DEFAULT_CONTRACTS);
    let billingMap = readJson(BILLING_KEY, DEFAULT_BILLING);
    let billingCode = '';
    /** @type {{ feeName: string, lines: any[] }[]} */
    let billFeeGroups = [];
    let activeFee = ALL_FEE_TYPES[0];
    let formMode = 'create';""",
    """    let contracts = readJson(CONTRACT_KEY, DEFAULT_CONTRACTS);
    let billingMap = readJson(BILLING_KEY, DEFAULT_BILLING);
    let billingCode = '';
    /** @type {{ id: string, name: string, effectiveFrom: string, status: string, feeGroups: any[] }[]} */
    let billVersions = [];
    let activeVersionId = '';
    /** @type {{ feeName: string, lines: any[] }[]} */
    let billFeeGroups = [];
    let activeFee = ALL_FEE_TYPES[0];
    let formMode = 'create';""",
))

replacements.append((
    """    /** 兼容 v4 cargoGroups / 更早结构 → feeGroups */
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
    }""",
    """    function migrateFeeName(name) {
      if (name === '清舱费' || name === '过驳费') return '杂项作业费';
      return name;
    }

    function normalizeFeeGroups(groups) {
      const map = {};
      (groups || []).forEach((g) => {
        const feeName = migrateFeeName(g.feeName);
        if (!map[feeName]) map[feeName] = { feeName, lines: [] };
        (g.lines || []).forEach((l) => {
          const line = JSON.parse(JSON.stringify(l));
          if (CUM_WINDOWS.indexOf(line.window) < 0) line.window = '自然月累计';
          if (!map[feeName].lines.some((x) => x.cargoType === line.cargoType)) {
            map[feeName].lines.push(line);
          }
        });
      });
      return Object.values(map);
    }

    /** 兼容旧单版本 / v4 → { versions } */
    function normalizeBilling(raw) {
      if (!raw) return { versions: [] };
      if (Array.isArray(raw)) return { versions: [] };
      if (raw.versions && Array.isArray(raw.versions)) {
        return {
          versions: raw.versions.map((v, i) => ({
            id: v.id || ('BV_' + (i + 1)),
            name: v.name || ('版本' + (i + 1)),
            effectiveFrom: v.effectiveFrom || '2026-01-01',
            status: v.status === '停用' ? '停用' : '启用',
            feeGroups: normalizeFeeGroups(v.feeGroups || []),
          })),
        };
      }

      let feeGroups = [];
      if (raw.feeGroups) {
        feeGroups = normalizeFeeGroups(raw.feeGroups);
      } else {
        const map = {};
        const push = (feeName, cargoType, f) => {
          feeName = migrateFeeName(feeName);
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
            window: '自然月累计',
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
        feeGroups = Object.values(map);
      }
      if (!feeGroups.length) return { versions: [] };
      return {
        versions: [{
          id: 'BV_MIG',
          name: '版本1',
          effectiveFrom: '2026-01-01',
          status: '启用',
          feeGroups,
        }],
      };
    }

    function getBilling(code) {
      return normalizeBilling(billingMap[code]);
    }

    function activeVersion() {
      return billVersions.find((v) => v.id === activeVersionId) || null;
    }

    function syncActiveFeeGroupsFromVersion() {
      const v = activeVersion();
      billFeeGroups = v ? (v.feeGroups || []) : [];
    }

    function flushFeeGroupsToVersion() {
      const v = activeVersion();
      if (!v) return;
      v.feeGroups = billFeeGroups;
    }

    function sortedVersions() {
      return billVersions.slice().sort((a, b) => String(a.effectiveFrom).localeCompare(String(b.effectiveFrom)));
    }

    function versionEndHint(ver) {
      const sorted = sortedVersions().filter((x) => x.status !== '停用');
      const idx = sorted.findIndex((x) => x.id === ver.id);
      if (idx < 0) return '已停用';
      if (idx < sorted.length - 1) return '至 ' + sorted[idx + 1].effectiveFrom + ' 前一日';
      return '当前生效中（无后续版本）';
    }

    function renderVersionTabs() {
      const box = document.getElementById('billingVersionTabs');
      const list = sortedVersions();
      box.innerHTML = list.map((v) => {
        const on = v.id === activeVersionId;
        const off = v.status === '停用';
        return `<button type="button" onclick="selectBillingVersion('${v.id}')" class="px-3 py-1.5 rounded-lg text-xs border ${on ? 'bg-teal-700 text-white border-teal-700' : (off ? 'bg-slate-100 text-slate-400 border-slate-200' : 'bg-white text-slate-700 border-slate-200 hover:border-teal-200')}">
          ${v.name}<span class="ml-1 ${on ? 'text-teal-100' : 'text-slate-400'}">${v.effectiveFrom || '—'}</span>
        </button>`;
      }).join('') || '<span class="text-xs text-slate-400 px-1">暂无版本</span>';
      const v = activeVersion();
      if (v) {
        document.getElementById('verEffectiveFrom').value = v.effectiveFrom || '';
        document.getElementById('verName').value = v.name || '';
        document.getElementById('verEffHint').textContent = versionEndHint(v);
      }
    }

    function selectBillingVersion(id) {
      flushFeeGroupsToVersion();
      activeVersionId = id;
      syncActiveFeeGroupsFromVersion();
      const firstUsed = billFeeGroups.find((g) => g.lines.length);
      activeFee = firstUsed ? firstUsed.feeName : ALL_FEE_TYPES[0];
      renderVersionTabs();
      renderFeeSide();
    }

    function onVerMetaChange() {
      const v = activeVersion();
      if (!v) return;
      v.effectiveFrom = document.getElementById('verEffectiveFrom').value || v.effectiveFrom;
      v.name = document.getElementById('verName').value.trim() || v.name;
      const clash = billVersions.filter((x) => x.id !== v.id && x.status !== '停用' && x.effectiveFrom === v.effectiveFrom);
      if (clash.length) BMS.toast('与「' + clash[0].name + '」生效日起日相同，请调整', 'warn');
      renderVersionTabs();
    }

    function addBillingVersion() {
      flushFeeGroupsToVersion();
      const sorted = sortedVersions();
      const last = sorted[sorted.length - 1];
      const base = last && last.effectiveFrom ? last.effectiveFrom : '2026-01-01';
      const parts = base.split('-').map(Number);
      let y = parts[0], m = parts[1], d = parts[2];
      m += 6;
      if (m > 12) { y += 1; m -= 12; }
      const next = y + '-' + String(m).padStart(2, '0') + '-' + String(d).padStart(2, '0');
      const ver = {
        id: uid(),
        name: '版本' + (billVersions.length + 1),
        effectiveFrom: next,
        status: '启用',
        feeGroups: [],
      };
      billVersions.push(ver);
      activeVersionId = ver.id;
      syncActiveFeeGroupsFromVersion();
      activeFee = ALL_FEE_TYPES[0];
      renderVersionTabs();
      renderFeeSide();
      BMS.toast('已新建版本，请填写生效起日并配置费种');
    }

    function copyBillingVersion() {
      flushFeeGroupsToVersion();
      const cur = activeVersion();
      if (!cur) { BMS.toast('请先选择版本', 'warn'); return; }
      const sorted = sortedVersions();
      const last = sorted[sorted.length - 1];
      const base = last && last.effectiveFrom ? last.effectiveFrom : (cur.effectiveFrom || '2026-01-01');
      const parts = base.split('-').map(Number);
      let y = parts[0], m = parts[1], d = parts[2];
      m += 1;
      if (m > 12) { y += 1; m -= 12; }
      const next = y + '-' + String(m).padStart(2, '0') + '-' + String(Math.min(d, 28)).padStart(2, '0');
      const ver = {
        id: uid(),
        name: (cur.name || '版本') + '·副本',
        effectiveFrom: next,
        status: '启用',
        feeGroups: JSON.parse(JSON.stringify(cur.feeGroups || [])),
      };
      billVersions.push(ver);
      activeVersionId = ver.id;
      syncActiveFeeGroupsFromVersion();
      renderVersionTabs();
      renderFeeSide();
      BMS.toast('已复制版本，默认生效起日已顺延');
    }

    function billingStatusText(code) {
      const b = getBilling(code);
      const vers = (b.versions || []).filter((v) => v.status !== '停用');
      const fees = vers.reduce((s, v) => s + (v.feeGroups || []).filter((g) => (g.lines || []).length).length, 0);
      const lines = vers.reduce((s, v) => s + lineCount(v.feeGroups), 0);
      if (!vers.length || !fees) {
        return '<span class="text-xs px-2 py-0.5 rounded-full bg-amber-50 text-amber-700">未配置</span>';
      }
      return `<span class="text-xs px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">版本 ${vers.length} · 参数 ${lines}</span>`;
    }""",
))

for i, (a, b) in enumerate(replacements):
    if a not in t:
        raise SystemExit(f"block {i} not found")
    t = t.replace(a, b, 1)
    print("patched", i)

p.write_text(t, encoding="utf-8")
print("done constants/normalize")
