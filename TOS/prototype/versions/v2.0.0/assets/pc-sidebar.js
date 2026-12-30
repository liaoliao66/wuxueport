/**
 * PC 侧栏菜单（v2.0.0）
 */
(function () {
  function link(href, icon, label, active) {
    var state = active
      ? 'bg-slate-700 text-white'
      : 'text-slate-300 hover:bg-slate-700 hover:text-white';
    return '<a href="' + href + '" class="mt-1 flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm ' + state + '">' +
      '<i class="' + icon + ' w-5 text-center text-xs"></i><span>' + label + '</span></a>';
  }

  function render(active) {
    var html = '<div class="px-4 pt-3 pb-1 text-xs tracking-wide text-slate-500">作业管理</div>';
    html += link('ship-forecast-pc.html', 'fa-solid fa-calendar-days', '船舶预报', active === 'forecast');
    html += link('ship-dispatch-pc.html', 'fa-solid fa-ship', '船舶调度', active === 'dispatch');
    html += link('work-stat-edit-pc.html', 'fa-solid fa-table', '工班作业', active === 'fill-shift');
    html += link('work-stat-records-pc.html', 'fa-solid fa-clipboard-check', '司机作业记录', active === 'fill-records');
    html += link('ship-work-record-pc.html', 'fa-solid fa-clipboard-list', '船舶作业记录', active === 'ship-records');
    html += '<div class="px-4 pt-4 pb-1 text-xs tracking-wide text-slate-500">主数据</div>';
    html += link('port-mgmt-pc.html', 'fa-solid fa-anchor', '港口管理', active === 'port');
    return html;
  }

  function mount() {
    var el = document.getElementById('pcSidebarNav');
    if (!el) return;
    el.innerHTML = render(el.getAttribute('data-active') || '');
  }

  window.renderPcSidebar = mount;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
