(function () {
  var S = WorkStatSheetStore;
  var activeUnitId = '';
  var readonly = false;
  var editCargoCtl = null;
  var rowEditVesselCtl = null;
  var editDriverCtl = null;
  var rowDriverCtls = {};

  function showToast(msg, type) {
    type = type || 'ok';
    var el = document.createElement('div');
    el.className = 'toast fade-in px-4 py-3 text-sm text-white ' + (type === 'err' ? 'bg-red-500' : type === 'warn' ? 'bg-amber-500' : 'bg-emerald-500');
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 2600);
  }

  function statusClass(st) {
    if (st === '审批中') return 'badge-pending';
    if (st === '已驳回') return 'badge-reject';
    if (st === '已通过') return 'badge-ok';
    return 'badge-draft';
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  }

  function activeDrivers(selected) {
    var list = (S.listActiveDrivers ? S.listActiveDrivers() : (S.DRIVERS || [])).slice();
    if (selected && list.indexOf(selected) < 0) list.unshift(selected);
    return list;
  }

  function driverSelectOptions(selected) {
    return activeDrivers(selected).map(function (d) { return { id: d, name: d }; });
  }

  function workingShips() {
    if (!window.ShipDispatchDemo || typeof ShipDispatchDemo.list !== 'function') return [];
    return ShipDispatchDemo.list({ status: 'working' }).filter(function (row) {
      return row && row.start && row.start.time;
    });
  }

  function fillCreateShipOptions() {
    var sel = document.getElementById('createShip');
    var ships = workingShips();
    sel.innerHTML = '<option value="">请选择开工中船舶</option>' + ships.map(function (row) {
      var name = (row.snapshot && row.snapshot.shipName) || row.id;
      return '<option value="' + esc(row.id) + '">' + esc(name) + '</option>';
    }).join('');
  }

  function resetCreateEcho() {
    document.getElementById('createEcho').classList.add('hidden');
    document.getElementById('echoCustomer').value = '';
    document.getElementById('echoContract').value = '';
    document.getElementById('echoCargoL1').value = '';
    document.getElementById('echoCargoL2').value = '';
    document.getElementById('echoBerth').value = '';
    document.getElementById('echoUnits').innerHTML = '';
  }

  window.onCreateShipChange = function () {
    var id = document.getElementById('createShip').value;
    resetCreateEcho();
    if (!id || !window.ShipDispatchDemo) return;
    var row = ShipDispatchDemo.get(id);
    if (!row) return;
    var preview = S.previewUnitsFromDispatch(row);
    document.getElementById('echoCustomer').value = preview.customerName || '—';
    document.getElementById('echoContract').value = preview.contractName || '—';
    document.getElementById('echoCargoL1').value = preview.cargoL1 || '—';
    document.getElementById('echoCargoL2').value = preview.cargoL2 || '—';
    document.getElementById('echoBerth').value = preview.berth || '—';
    if (!preview.units.length) {
      document.getElementById('echoUnits').innerHTML = '<div class="text-slate-400">该船开工时未配置有司机的装卸设备，无法生成机台表</div>';
    } else {
      document.getElementById('echoUnits').innerHTML = preview.units.map(function (u) {
        return '<div>' + esc(u.berth) + ' · ' + esc(u.machine) + ' · 司机 ' + esc(u.driver) + '</div>';
      }).join('');
    }
    document.getElementById('createEcho').classList.remove('hidden');
  };

  window.toggleCreate = function (on) {
    if (on && readonly) { showToast('当前班次不可新增', 'err'); return; }
    if (on) {
      fillCreateShipOptions();
      document.getElementById('createShip').value = '';
      resetCreateEcho();
    }
    document.getElementById('createModal').classList.toggle('open', !!on);
  };

  window.createUnit = function () {
    var id = document.getElementById('createShip').value;
    if (!id) { showToast('请选择开工中船舶', 'err'); return; }
    var res = S.createUnitsForShift(id, getDate(), getShift());
    if (!res.ok) { showToast(res.msg, 'err'); if (res.existing) render(); return; }
    toggleCreate(false);
    showToast('已按开工信息生成 ' + res.created + ' 张机台表');
    render();
  };

  function initFields() {
    editDriverCtl = SearchSelect.mount(document.getElementById('editDriver'), {
      options: driverSelectOptions(''),
      placeholder: '搜索在职司机',
      fixedPanel: true
    });
    editCargoCtl = CargoCascade.bindPair(document.getElementById('editCargoL1'), document.getElementById('editCargoL2'), { entryMode: true });
    document.getElementById('editReason').innerHTML = '<option value="">请选择原因</option>' +
      (AbnormalFill.REASONS || []).map(function (x) { return '<option value="' + esc(x) + '">' + esc(x) + '</option>'; }).join('');
    rowEditVesselCtl = VesselSearch.bind(document.getElementById('rowEditVesselWrap'), { placeholder: '搜索确报/靠泊/开工船舶' });
  }

  function getDate() { return document.getElementById('hdrDate').value; }
  function getShift() { return document.getElementById('hdrShift').value; }

  function applyDateRange() {
    var range = S.selectableDateRange ? S.selectableDateRange() : S.dateRange();
    var dateEl = document.getElementById('hdrDate');
    dateEl.min = range.from;
    dateEl.max = range.to;
    return range;
  }

  function bootContext() {
    if (S.syncFromDispatch) S.syncFromDispatch();
    var range = applyDateRange();
    var dateEl = document.getElementById('hdrDate');
    var a = S.getActive();
    if (a && a.date && a.date >= range.from && a.date <= range.to) {
      dateEl.value = a.date;
      document.getElementById('hdrShift').value = a.shift || '白班';
      activeUnitId = a.unitId || '';
    } else {
      var pick = S.pickLatestEditable();
      if (pick) {
        dateEl.value = pick.date;
        document.getElementById('hdrShift').value = pick.shift;
        activeUnitId = (pick.units && pick.units[0]) ? pick.units[0].id : '';
      } else {
        dateEl.value = S.todayStr();
        document.getElementById('hdrShift').value = '白班';
        S.ensureSheet(S.todayStr(), '白班');
      }
    }
    S.setActive({ date: getDate(), shift: getShift(), unitId: activeUnitId });
    syncHourlyStoppage();
  }

  function syncHourlyStoppage() {
    try {
      if (window.WorkStatStoppageStore && WorkStatStoppageStore.syncHourlyFromDispatch) {
        WorkStatStoppageStore.syncHourlyFromDispatch(getDate());
      }
    } catch (e) {}
  }

  window.onContextChange = function () {
    activeUnitId = '';
    applyDateRange();
    S.setActive({ date: getDate(), shift: getShift(), unitId: '' });
    S.ensureSheet(getDate(), getShift());
    syncHourlyStoppage();
    render();
  };

  window.selectUnit = function (id) {
    activeUnitId = id;
    S.setActive({ date: getDate(), shift: getShift(), unitId: activeUnitId });
    render();
  };

  window.deleteUnitConfirm = function (unitId) {
    if (readonly) { showToast('当前班次状态不可删除机台表', 'err'); return; }
    var unit = S.findUnit(S.getSheet(getDate(), getShift()), unitId);
    if (!unit) return;
    if (S.unitHasSentRows(unit)) { showToast('该机台表含已推送企微的行，不可删除', 'err'); return; }
    if (!confirm('确认删除该机台表？\n' + unit.berth + ' · ' + unit.machine)) return;
    var res = S.deleteUnit(getDate(), getShift(), unitId);
    if (!res.ok) { showToast(res.msg, 'err'); return; }
    if (activeUnitId === unitId) activeUnitId = '';
    showToast('已删除机台表');
    render();
  };

  function validateRows(rows) {
    var errors = [];
    rows.forEach(function (r, i) {
      if (!r.normal) {
        if (!r.reason) errors.push('第 ' + (i + 1) + ' 行（' + r.slot + '）非正常须选择原因');
        if (r.abMins == null || isNaN(r.abMins) || r.abMins <= 0) errors.push('第 ' + (i + 1) + ' 行请填写非正常时长');
        if (r.reason === '其他' && !r.remark) errors.push('第 ' + (i + 1) + ' 行选「其他」须填备注');
      }
      if (r.qty < 0) errors.push('第 ' + (i + 1) + ' 行作业量不能为负');
    });
    return errors;
  }

  window.submitCurrent = function () {
    if (readonly) { showToast('当前状态不可提交', 'err'); return; }
    var sheet = S.getSheet(getDate(), getShift());
    if (!sheet || !sheet.units.length) { showToast('本班尚无机台表，无法提交', 'err'); return; }
    var allRows = [];
    sheet.units.forEach(function (u) { (u.rows || []).forEach(function (r) { allRows.push(r); }); });
    var errs = validateRows(allRows);
    if (errs.length) { showToast(errs[0], 'err'); return; }
    if (!confirm('确认提交本班审批？\n' + getDate() + ' · ' + getShift() + '\n须本班全部时段已推送企微（含作业量 0）。')) return;
    var res = S.submitSheet(getDate(), getShift());
    if (!res.ok) { showToast(res.msg, 'err'); return; }
    var next = res.next || {};
    var tip = '已提交本班，请到「司机作业记录」审批';
    if (next.created) {
      tip = '已提交本班，已为未完工船舶创建下个工班 ' + next.date + ' · ' + next.shift;
    } else if (next.locked) {
      tip = '已提交本班；下个工班已锁定，未自动建表';
    }
    showToast(tip);
    setTimeout(function () { location.href = 'work-stat-records-pc.html'; }, 900);
  };

  function reasonOptionsHtml(selected) {
    var opts = '<option value="">请选择原因</option>';
    (AbnormalFill.REASONS || []).forEach(function (x) {
      opts += '<option value="' + esc(x) + '"' + (selected === x ? ' selected' : '') + '>' + esc(x) + '</option>';
    });
    return opts;
  }

  window.saveInlineRow = function (slot) {
    if (readonly || !activeUnitId) return;
    var unit = S.findUnit(S.getSheet(getDate(), getShift()), activeUnitId);
    if (!unit) return;
    var row = null;
    for (var i = 0; i < (unit.rows || []).length; i++) {
      if (unit.rows[i].slot === slot) { row = unit.rows[i]; break; }
    }
    if (!row) return;
    var wasSent = !!row.wecomSent;
    var tr = document.querySelector('#matrixBody tr[data-slot="' + slot + '"]');
    if (!tr) return;
    var qtyEl = tr.querySelector('[data-field="qty"]');
    var remarkEl = tr.querySelector('[data-field="remark"]');
    var normalEl = tr.querySelector('[data-field="normal"]');
    var reasonEl = tr.querySelector('[data-field="reason"]');
    var minsEl = tr.querySelector('[data-field="abMins"]');
    var driverEl = rowDriverCtls[slot] || null;
    var normal = !(normalEl && normalEl.value === 'no');
    var reason = reasonEl ? String(reasonEl.value || '').trim() : '';
    var abMinsRaw = minsEl ? String(minsEl.value || '').trim() : '';
    var abMins = abMinsRaw === '' ? null : Number(abMinsRaw);
    var remark = remarkEl ? String(remarkEl.value || '').trim() : '';
    if (!normal) {
      if (!reason) { showToast(row.slot + ' 非正常须选择原因', 'err'); return; }
      if (abMins == null || isNaN(abMins) || abMins <= 0) { showToast(row.slot + ' 请填写非正常时长', 'err'); return; }
      if (abMins > 60) { showToast(row.slot + ' 非正常时长不能超过 60 分钟', 'err'); return; }
      if (reason === '其他' && !remark) { showToast(row.slot + ' 选「其他」须填备注', 'err'); return; }
    }
    var patch = {
      qty: qtyEl ? (Number(qtyEl.value) || 0) : 0,
      normal: normal,
      reason: normal ? '' : reason,
      abMins: normal ? null : abMins,
      remark: remark
    };
    if (driverEl) {
      if (!driverEl.getValue()) { showToast(row.slot + ' 请选择司机', 'err'); return; }
      patch.driver = driverEl.getValue();
    }
    if (patch.qty < 0) { showToast('作业量不能为负', 'err'); return; }
    var res = S.updateRow(getDate(), getShift(), activeUnitId, slot, patch);
    if (!res.ok) { showToast(res.msg, 'err'); return; }
    document.getElementById('unitTotal').textContent = S.unitTotal(S.findUnit(S.getSheet(getDate(), getShift()), activeUnitId)).toFixed(2);
    document.getElementById('sheetTotal').textContent = S.sheetTotal(S.getSheet(getDate(), getShift())).toFixed(2);
    var next = res.row;
    if (wasSent && next && !next.wecomSent) {
      showToast('已修改，须再推送该时段', 'warn');
      renderTable(S.findUnit(S.getSheet(getDate(), getShift()), activeUnitId));
    }
  };

  window.toggleRowEditAbnormal = function () {
    var no = document.getElementById('editNormal').value === 'no';
    var block = document.getElementById('rowEditAbnormalBlock');
    if (block) block.classList.toggle('hidden', !no);
    document.getElementById('editReason').disabled = !no;
    document.getElementById('editAbMins').disabled = !no;
    if (!no) {
      document.getElementById('editReason').value = '';
      document.getElementById('editAbMins').value = '';
    }
  };

  window.onInlineNormalChange = function (slot) {
    var tr = document.querySelector('#matrixBody tr[data-slot="' + slot + '"]');
    if (!tr) return;
    var no = tr.querySelector('[data-field="normal"]').value === 'no';
    var reasonEl = tr.querySelector('[data-field="reason"]');
    var minsEl = tr.querySelector('[data-field="abMins"]');
    if (reasonEl) {
      reasonEl.disabled = !no;
      if (!no) reasonEl.value = '';
    }
    if (minsEl) {
      minsEl.disabled = !no;
      if (!no) minsEl.value = '';
    }
    saveInlineRow(slot);
  };

  window.clearRowVesselOverride = function () {
    if (rowEditVesselCtl) rowEditVesselCtl.clear();
  };

  window.closeRowEdit = function () { document.getElementById('rowEditModal').classList.remove('open'); };

  window.openRowEdit = function (slot) {
    if (readonly) { showToast('当前班次状态不可编辑', 'err'); return; }
    var unit = S.findUnit(S.getSheet(getDate(), getShift()), activeUnitId);
    if (!unit) return;
    var row = null;
    for (var i = 0; i < (unit.rows || []).length; i++) {
      if (unit.rows[i].slot === slot) { row = unit.rows[i]; break; }
    }
    if (!row) return;
    document.getElementById('editSlot').value = slot;
    document.getElementById('editSlotDisplay').textContent = slot;
    document.getElementById('rowEditSub').textContent = getDate() + ' · ' + getShift();
    document.getElementById('editBerth').textContent = unit.berth || '—';
    document.getElementById('editMachine').textContent = unit.machine || '—';
    document.getElementById('rowEditUnitVessel').textContent = unit.vesselName || '—';
    if (editDriverCtl) {
      editDriverCtl.setOptions(driverSelectOptions(row.driver || unit.driver), true);
      editDriverCtl.setValue(row.driver || unit.driver);
    }
    editCargoCtl.setValue(row.cargoL1 || unit.cargoL1 || '', row.cargoL2 || unit.cargoL2 || '');
    if (S.rowHasVesselOverride(row)) rowEditVesselCtl.setValue(row.vesselId, row.vesselName);
    else rowEditVesselCtl.clear();
    document.getElementById('editQty').value = Number(row.qty) || 0;
    document.getElementById('editNormal').value = row.normal === false ? 'no' : 'yes';
    document.getElementById('editNormal').disabled = false;
    document.getElementById('editReason').value = row.reason || '';
    document.getElementById('editAbMins').value = row.abMins != null ? row.abMins : '';
    document.getElementById('editRemark').value = row.remark || '';
    toggleRowEditAbnormal();
    if (row.normal === false) {
      document.getElementById('editReason').value = row.reason || '';
      document.getElementById('editAbMins').value = row.abMins != null ? row.abMins : '';
    }
    document.getElementById('rowEditModal').classList.add('open');
  };

  window.saveRowEdit = function () {
    var slot = document.getElementById('editSlot').value;
    var cargo = editCargoCtl.getValue();
    if (!editDriverCtl || !editDriverCtl.getValue()) { showToast('请选择司机', 'err'); return; }
    if (!cargo.l1 || !cargo.l2) { showToast('请选择货种', 'err'); return; }
    var prevRow = null;
    var unitForPrev = S.findUnit(S.getSheet(getDate(), getShift()), activeUnitId);
    for (var pi = 0; pi < ((unitForPrev && unitForPrev.rows) || []).length; pi++) {
      if (unitForPrev.rows[pi].slot === slot) { prevRow = unitForPrev.rows[pi]; break; }
    }
    var normal = document.getElementById('editNormal').value !== 'no';
    var reason = String(document.getElementById('editReason').value || '').trim();
    var abMinsRaw = String(document.getElementById('editAbMins').value || '').trim();
    var abMins = abMinsRaw === '' ? null : Number(abMinsRaw);
    var remark = String(document.getElementById('editRemark').value || '').trim();
    if (!normal) {
      if (!reason) { showToast('非正常须选择原因', 'err'); return; }
      if (abMins == null || isNaN(abMins) || abMins <= 0) { showToast('请填写非正常时长', 'err'); return; }
      if (abMins > 60) { showToast('非正常时长不能超过 60 分钟', 'err'); return; }
      if (reason === '其他' && !remark) { showToast('选「其他」须填备注', 'err'); return; }
    }
    var vessel = rowEditVesselCtl.getValue();
    var patch = {
      driver: editDriverCtl ? editDriverCtl.getValue() : '',
      cargoL1: cargo.l1, cargoL2: cargo.l2,
      qty: Number(document.getElementById('editQty').value) || 0,
      normal: normal,
      reason: normal ? '' : reason,
      abMins: normal ? null : abMins,
      remark: remark,
      vesselId: vessel.vesselId || '',
      vesselName: vessel.vesselName || ''
    };
    var wasSent = !!(prevRow && prevRow.wecomSent);
    var res = S.updateRow(getDate(), getShift(), activeUnitId, slot, patch);
    if (!res.ok) { showToast(res.msg, 'err'); return; }
    closeRowEdit();
    showToast(wasSent && res.row && !res.row.wecomSent ? '已保存，须再推送该时段' : '已保存时段行');
    render();
  };

  window.sendRow = function (slot) {
    saveInlineRow(slot, false);
    var unit = S.findUnit(S.getSheet(getDate(), getShift()), activeUnitId);
    if (!unit) return;
    var row = null;
    for (var i = 0; i < (unit.rows || []).length; i++) {
      if (unit.rows[i].slot === slot) { row = unit.rows[i]; break; }
    }
    if (!row) return;
    var errs = validateRows([row]);
    if (errs.length) { showToast(errs[0], 'err'); return; }
    var again = !!row.wecomSent;
    var tip = again
      ? '确认再次推送此时段到企微？\n' + slot
      : '确认将此时段数据推送到企微？\n' + slot + '\n推送后仍可修改，改后须再推送。';
    if (!confirm(tip)) return;
    var res = S.sendRowWecom(getDate(), getShift(), activeUnitId, slot);
    if (!res.ok) { showToast(res.msg, 'err'); return; }
    row = res.row || row;
    var vessel = S.resolveVessel(unit, row);
    if (typeof WecomPush !== 'undefined' && WecomPush.notifyAfterSave) {
      WecomPush.notifyAfterSave({
        slot: slot,
        berth: unit.berth,
        machine: unit.machine,
        driver: row.driver || unit.driver,
        vesselName: vessel.name,
        qty: row.qty
      }, again ? 'update' : 'push');
    }
    showToast(res.msg || '已推送企微并保存');
    render();
  };

  function renderHeaderOnly() {
    var sheet = S.getSheet(getDate(), getShift()) || S.ensureSheet(getDate(), getShift());
    var st = sheet.status || '草稿';
    var stEl = document.getElementById('sheetStatus');
    stEl.textContent = st;
    stEl.className = 'badge ' + statusClass(st);
    document.getElementById('sheetTotal').textContent = S.sheetTotal(sheet).toFixed(2);
    readonly = st === '审批中' || st === '已通过';
    document.getElementById('btnSubmit').classList.toggle('hidden', readonly);
    var createBtn = document.getElementById('btnShowCreate');
    if (createBtn) createBtn.classList.toggle('opacity-50', readonly);
  }

  function render() {
    applyDateRange();
    var sheet = S.getSheet(getDate(), getShift()) || S.ensureSheet(getDate(), getShift());
    renderHeaderOnly();
    var tabs = document.getElementById('unitTabs');
    var empty = document.getElementById('unitEmpty');
    if (!sheet.units.length) {
      tabs.innerHTML = '';
      empty.classList.remove('hidden');
      document.getElementById('tableCard').classList.add('hidden');
      return;
    }
    empty.classList.add('hidden');
    if (!activeUnitId || !S.findUnit(sheet, activeUnitId)) activeUnitId = sheet.units[0].id;
    tabs.innerHTML = sheet.units.map(function (u) {
      var active = u.id === activeUnitId ? ' active' : '';
      var hasSent = S.unitHasSentRows(u);
      var ops = !readonly ? '<div class="unit-tab-actions">' +
        '<button type="button" class="op-link op-del" onclick="event.stopPropagation();deleteUnitConfirm(\'' + u.id + '\')"' +
        (hasSent ? ' disabled' : '') + '>删除</button></div>' : '';
      return '<div class="unit-tab' + active + '" onclick="selectUnit(\'' + u.id + '\')">' +
        '<div class="font-medium">' + esc(u.vesselName || '—') + '</div>' +
        '<div class="text-xs opacity-80 mt-0.5">' + esc(u.berth) + ' · ' + esc(u.machine) + '</div>' +
        '<div class="text-xs opacity-80 mt-0.5">' + esc(u.driver || '—') + '</div>' +
        (u.customerName ? '<div class="text-[11px] opacity-70 mt-0.5">' + esc(u.customerName) + (u.contractName ? ' · ' + esc(u.contractName) : '') + '</div>' : '') +
        ops + '</div>';
    }).join('');
    var unit = S.findUnit(sheet, activeUnitId);
    activeUnitId = unit.id;
    S.setActive({ date: getDate(), shift: getShift(), unitId: activeUnitId });
    renderTable(unit);
  }

  function renderTable(unit) {
    document.getElementById('tableCard').classList.remove('hidden');
    document.getElementById('unitTotal').textContent = S.unitTotal(unit).toFixed(2);
    rowDriverCtls = {};
    document.getElementById('matrixBody').innerHTML = (unit.rows || []).map(function (r) {
      var sent = !!r.wecomSent;
      var locked = readonly;
      var rv = S.resolveVessel(unit, r);
      var vesselLabel = rv.name || '—';
      if (S.rowHasVesselOverride(r)) vesselLabel += ' *';
      var driver = r.driver || unit.driver || '—';
      var cargo = r.cargoL2 || unit.cargoL2 || '—';
      var isAbnormal = r.normal === false;
      var slotJs = String(r.slot).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
      var ops = '';
      if (!locked) {
        ops += '<button type="button" class="op-link" onclick="openRowEdit(\'' + slotJs + '\')">编辑</button>';
        ops += '<button type="button" class="op-link danger" onclick="sendRow(\'' + slotJs + '\')">' + (sent ? '再推送' : '发送') + '</button>';
      }

      var driverCell = locked
        ? '<td>' + esc(driver) + '</td>'
        : '<td><div data-driver-slot="' + esc(r.slot) + '"></div></td>';
      var qtyCell = locked
        ? '<td class="text-slate-600">' + (Number(r.qty) || 0).toFixed(2) + '</td>'
        : '<td><input data-field="qty" type="number" step="0.01" min="0" value="' + (Number(r.qty) || 0).toFixed(2) + '" onchange="saveInlineRow(\'' + slotJs + '\')" /></td>';
      var normalCell = locked
        ? '<td class="text-slate-600">' +
          (isAbnormal
            ? '<span class="text-amber-700 text-xs font-medium">非正常</span>'
            : '<span class="text-slate-500 text-xs">正常</span>') + '</td>'
        : '<td><select data-field="normal" onchange="onInlineNormalChange(\'' + slotJs + '\')">' +
          '<option value="yes"' + (isAbnormal ? '' : ' selected') + '>正常</option>' +
          '<option value="no"' + (isAbnormal ? ' selected' : '') + '>非正常</option></select></td>';
      var reasonCell = locked
        ? '<td class="text-slate-600">' + esc(isAbnormal ? (r.reason || '—') : '—') + '</td>'
        : '<td><select data-field="reason" onchange="saveInlineRow(\'' + slotJs + '\')"' +
          (isAbnormal ? '' : ' disabled') + '>' + reasonOptionsHtml(isAbnormal ? r.reason : '') + '</select></td>';
      var minsCell = locked
        ? '<td class="text-slate-600">' + esc(isAbnormal && r.abMins != null ? (r.abMins + ' 分钟') : '—') + '</td>'
        : '<td><input data-field="abMins" type="number" min="1" max="60" placeholder="分钟" value="' +
          (isAbnormal && r.abMins != null ? r.abMins : '') + '" onchange="saveInlineRow(\'' + slotJs + '\')"' +
          (isAbnormal ? '' : ' disabled') + ' /></td>';
      var remarkCell = locked
        ? '<td class="text-slate-600">' + esc(r.remark || '—') + '</td>'
        : '<td><input data-field="remark" type="text" value="' + esc(r.remark || '') + '" onchange="saveInlineRow(\'' + slotJs + '\')" /></td>';

      return '<tr data-slot="' + esc(r.slot) + '">' +
        '<td class="sticky-col font-medium">' + esc(r.slot) + '</td>' +
        '<td class="text-slate-500">' + esc(unit.machine) + '</td>' +
        '<td class="text-teal-800 text-xs">' + esc(vesselLabel) + '</td>' +
        driverCell + '<td>' + esc(cargo) + '</td>' +
        qtyCell + normalCell + reasonCell + minsCell + remarkCell +
        '<td>' + (sent ? '<span class="badge badge-sent">已推送</span>' : '<span class="text-slate-400 text-xs">未推送</span>') + '</td>' +
        '<td class="whitespace-nowrap">' + ops + '</td></tr>';
    }).join('');
    if (!readonly) {
      (unit.rows || []).forEach(function (r) {
        var wrap = document.querySelector('#matrixBody [data-driver-slot="' + r.slot + '"]');
        if (!wrap) return;
        var current = r.driver || unit.driver || '';
        rowDriverCtls[r.slot] = SearchSelect.mount(wrap, {
          options: driverSelectOptions(current),
          value: current,
          placeholder: '搜索在职司机',
          fixedPanel: true,
          onChange: function () { saveInlineRow(r.slot); }
        });
      });
    }
  }

  initFields();
  bootContext();
  render();
  window.addEventListener('storage', function (e) {
    if (e.key === 'tosWorkStatSheets_v200' || e.key === 'tos_ship_dispatch_v200') render();
  });
})();
