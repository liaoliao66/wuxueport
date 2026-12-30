/**
 * v5.1.0 经营智能机器人（经营总览）
 * 枚举问句 · 同义词规则表 · 问句时间覆盖页面期间 · 未命中拒答
 */
(function (global) {
  var DEMO_CUSTOMERS = ['中粮储运', '中谷物流', '远洋货运', '中远散运', '港联贸易', '港机粮贸', '粮港代理'];
  var DEMO_CARGO = ['粮食', '煤炭', '铁矿石', '钢材', '木片', '散货', '件杂货'];
  var DEMO_GROUPS = ['散货潜力', '船东重点', '战略钢厂', '未分组'];
  var CONTRACT_STATUS = ['执行中', '已完成', '已终止', '已作废'];
  var CONTRACT_TYPES = ['批量', '年度', '长期', '单船'];

  function P(label, q, typeId) { return { label: label, q: q, typeId: typeId }; }

  var PAGE_PRESETS = {
    base: [
      P('开累吞吐量', '开累吞吐量是多少', 'BASE_VOL'),
      P('开累营收', '开累营收是多少', 'BASE_REV'),
      P('应收总额', '应收总额是多少', 'BASE_RECV'),
      P('开累回款率', '开累回款率多少', 'BASE_PAID_RATE'),
      P('开累待开票', '还有多少没开票', 'BASE_PENDING_INV')
    ],
    volume: [
      P('期间吞吐量', '按当前筛选给出期间吞吐量', 'VOL_TOTAL'),
      P('散货多少万吨', '本期间散货一共多少万吨', 'VOL_LOOSE'),
      P('货种作业量 Top5', '货种作业量 Top5', 'VOL_CARGO_TOPN'),
      P('客户作业量 Top5', '客户作业量 Top5', 'VOL_CUST_TOPN'),
      P('指定客户作业量', '中粮储运作业量多少', 'VOL_CUST_ONE'),
      P('粮食作业量', '粮食一共多少万吨', 'VOL_CARGO_ONE'),
      P('货类结构占比', '货类总量占比是多少', 'VOL_STRUCT'),
      P('同比环比', '吞吐量同比环比怎样', 'VOL_YOY_MOM'),
      P('剩余可结', '还有多少吨没结算', 'VOL_REMAIN'),
      P('进口粮食作业量', '本月进口粮食多少万吨', 'VOL_IE_CARGO'),
      P('客户×货种作业量', '中粮储运粮食作业量多少', 'VOL_CUST_CARGO'),
      P('解读吞吐量趋势', '解读吞吐量趋势图', 'VOL_TREND_READ')
    ],
    finance: [
      P('期间营收', '按当前筛选给出期间营收', 'FIN_REV'),
      P('开票与回款', '期间开票和回款各多少', 'FIN_INV_PAID'),
      P('客户营收 Top5', '客户营收 Top5', 'FIN_CUST_TOPN'),
      P('货种营收 Top5', '货种营收 Top5', 'FIN_CARGO_TOPN'),
      P('指定客户营收', '中谷物流营收多少', 'FIN_CUST_ONE'),
      P('货类营收结构', '货类营收占比是多少', 'FIN_STRUCT'),
      P('进出口营收', '进口出口营收各多少', 'FIN_IE'),
      P('解读营收趋势', '解读营收趋势图', 'FIN_TREND_READ')
    ],
    recv: [
      P('超期应收', '超期应收多少', 'RECV_OVERDUE'),
      P('客户应收 Top5', '客户应收压力 Top5', 'RECV_CUST_TOPN'),
      P('指定客户应收', '中谷物流欠款多少', 'RECV_CUST_ONE'),
      P('超期客户名单', '超期客户有哪些', 'RECV_OVERDUE_LIST'),
      P('账龄分布', '应收账龄分布怎样', 'RECV_AGING'),
      P('催收优先级', '本周最该催谁回款', 'RECV_URGE'),
      P('分组应收压力', '各分组应收压力对比', 'RECV_GROUP'),
      P('待回款合计', '待回款合计多少', 'RECV_REMAINING'),
      P('解读回款重点', '解读回款重点关注', 'RECV_FOCUS_READ')
    ],
    settle: [
      P('待确认结算单数', '还有几张结算单没确认', 'STL_PENDING_CNT'),
      P('待开票结算', '哪些结算还没开票', 'INV_PENDING_LIST'),
      P('指定客户开票回款', '中谷物流开了多少票、回了多少款', 'INV_CUST_ONE'),
      P('指定月份结算', '8月确认了多少结算', 'STL_MONTH')
    ],
    target: [
      P('吞吐目标完成率', '吞吐目标完成多少', 'TGT_VOL'),
      P('营收目标完成率', '营收目标完成多少', 'TGT_REV'),
      P('吞吐目标缺口', '吞吐还差多少达标', 'TGT_GAP_VOL'),
      P('营收目标缺口', '营收还差多少', 'TGT_GAP_REV')
    ],
    crm: [
      P('客户数量', '现在有多少客户', 'CRM_CUST_CNT'),
      P('合同数量', '现在有多少份合同', 'CTR_CNT'),
      P('执行中合同有多少', '执行中合同有多少', 'CTR_STATUS_CNT'),
      P('指定客户经营摘要', '中粮储运经营情况怎样', 'CRM_CUST_PROFILE'),
      P('指定客户合同', '中谷物流有哪些合同', 'CTR_CUST_LIST'),
      P('指定合同摘要', 'HT-2026-0012执行得怎样', 'CTR_ONE'),
      P('指定分组客户名单', '散货潜力分组有哪些客户', 'CRM_GROUP_CUST')
    ]
  };

  function T(name, patterns, extra) {
    var o = { name: name, patterns: patterns || [], specificity: 0 };
    if (extra) Object.keys(extra).forEach(function (k) { o[k] = extra[k]; });
    return o;
  }

  var TYPE_DEFS = {
    BASE_VOL: T('开累吞吐量', [/开累吞吐量/, /底盘.*吞吐/, /累计吞吐/]),
    BASE_VOL_LOOSE: T('开累散货', [/开累散货/, /累计散货/]),
    BASE_VOL_PIECE: T('开累件杂货', [/开累件杂/, /累计件杂/]),
    BASE_REV: T('开累营收', [/开累营收/, /累计营收/, /底盘.*营收/]),
    BASE_INV: T('开累开票', [/开累开票/, /一共开了多少票/, /累计开票/]),
    BASE_PAID: T('开累回款', [/开累回款/, /一共收回多少/, /累计回款/]),
    BASE_RECV: T('开累应收', [/应收总额/, /现在还欠多少/, /一共还欠多少/, /开累应收/]),
    BASE_PENDING_INV: T('开累待开票', [/还有多少没开票/, /开累待开票/, /待开票多少/]),
    BASE_PAID_RATE: T('开累回款率', [/开累回款率/, /回款率多少/, /回款率怎样/]),
    BASE_INV_RATE: T('开累开票进度', [/开票进度/, /开累开票进度/]),

    VOL_TOTAL: T('期间吞吐量', [/期间吞吐量/, /按当前筛选给出期间吞吐/, /这期间吞吐多少/, /吞吐多少/, /一共干了多少万吨/, /这期间作业量/]),
    VOL_LOOSE: T('散货作业量', [/散货一共/, /散货多少/, /散货作业量/], { specificity: 1 }),
    VOL_PIECE: T('件杂货作业量', [/件杂货一共/, /件杂.*多少/, /件杂货作业量/], { specificity: 1 }),
    VOL_IE: T('进出口作业量', [/进口出口作业量/, /进口吞吐/, /出口吞吐/, /进出口作业量/]),
    VOL_CARGO_TOPN: T('货种作业量 TopN', [/货种作业量\s*Top/, /货种排行/, /哪类货最多/]),
    VOL_CUST_TOPN: T('客户作业量 TopN', [/客户作业量\s*Top/, /客户.*作业量排名/, /谁干得多/]),
    VOL_GROUP_TOPN: T('分组作业量 TopN', [/分组作业量/, /哪个分组干得多/, /各分组作业量/]),
    VOL_CUST_ONE: T('指定客户作业量', [/作业量多少/, /干了多少/], { needCustomer: true, specificity: 2 }),
    VOL_CARGO_ONE: T('指定货种作业量', [/一共多少万吨/, /作业量多少/, /吞吐多少/], { needCargo: true, specificity: 2 }),
    VOL_CUST_CARGO: T('客户 × 货种作业量', [/作业量多少/, /干了多少/], { needCustomer: true, needCargo: true, specificity: 4 }),
    VOL_GROUP_ONE: T('指定分组作业量', [/分组作业量/], { needGroup: true, specificity: 2 }),
    VOL_MONTH: T('指定月份作业量', [/\d{1,2}月.*吞吐/, /\d{1,2}月干了多少/, /指定月份作业量/], { needMonth: true, specificity: 2 }),
    VOL_STRUCT: T('货类总量占比', [/货类总量占比/, /货类结构/, /散货件杂各占/]),
    VOL_CARGO_STRUCT: T('货种结构', [/各货种占比/, /货种结构/]),
    VOL_YOY_MOM: T('吞吐量同比环比', [/同比环比/, /比上期多还是少/, /同比.*环比/]),
    VOL_TREND_READ: T('解读吞吐量趋势', [/解读.*吞吐.*趋势/, /吞吐量趋势图/, /吞吐走势/]),
    VOL_IE_READ: T('解读进出口占比', [/解读进出口占比/]),
    VOL_REMAIN: T('剩余可结作业量', [/还有多少吨没结算/, /剩余可结/, /还能结多少/]),
    VOL_UNSETTLED: T('待结算作业量', [/待结算有多少吨/, /待结算作业量/]),
    VOL_SETTLING: T('结算中作业量', [/结算中还有多少吨/, /结算中作业量/]),
    VOL_IE_CARGO: T('期间 × 进出口 × 货种作业量', [/进口.*多少万吨/, /出口.*多少万吨/, /进口.*吞吐/], { needCargo: true, needIe: true, specificity: 4 }),
    VOL_CUST_IE: T('期间 × 客户 × 进出口作业量', [/进口作业量/, /出口作业量/], { needCustomer: true, needIe: true, specificity: 4 }),
    VOL_GROUP_CARGO: T('期间 × 分组 × 货种作业量', [/分组.*作业量/], { needGroup: true, needCargo: true, specificity: 4 }),
    VOL_MONTH_CUST: T('月份 × 客户作业量', [/\d{1,2}月.*干了/, /\d{1,2}月.*作业量/], { needCustomer: true, needMonth: true, specificity: 4 }),
    VOL_MONTH_CARGO: T('月份 × 货种作业量', [/\d{1,2}月.*吞吐/, /\d{1,2}月.*多少万吨/], { needCargo: true, needMonth: true, specificity: 4 }),
    VOL_IE_TOPN: T('进出口方向下客户作业量 TopN', [/进口客户作业量/, /出口客户作业量/], { needIe: true, specificity: 3 }),

    FIN_REV: T('期间营收', [/期间营收/, /按当前筛选给出期间营收/, /营收多少/, /收入多少/, /这期间收入/]),
    FIN_INV: T('期间开票', [/这期间开票多少/, /期间开票多少/], { specificity: 1 }),
    FIN_PAID: T('期间回款', [/这期间回款多少/, /收回来多少/], { specificity: 1 }),
    FIN_INV_PAID: T('期间开票与回款', [/开票和回款/, /开票.*回款各/]),
    FIN_CUST_TOPN: T('客户营收 TopN', [/客户营收\s*Top/, /客户营收排行/, /谁贡献营收最多/]),
    FIN_CARGO_TOPN: T('货种营收 TopN', [/货种营收\s*Top/, /货种营收排行/]),
    FIN_GROUP_TOPN: T('分组营收 TopN', [/分组营收排行/, /各分组营收/]),
    FIN_CUST_ONE: T('指定客户营收', [/营收多少/], { needCustomer: true, specificity: 2 }),
    FIN_CARGO_ONE: T('指定货种营收', [/营收多少/], { needCargo: true, specificity: 2 }),
    FIN_CUST_CARGO: T('客户 × 货种营收', [/营收多少/], { needCustomer: true, needCargo: true, specificity: 4 }),
    FIN_CONTRACT_ONE: T('指定合同营收', [/合同营收/, /合同.*营收多少/], { needContract: true, specificity: 3 }),
    FIN_MONTH: T('指定月份营收', [/\d{1,2}月营收/, /月营收多少/], { needMonth: true, specificity: 2 }),
    FIN_STRUCT: T('货类营收占比', [/货类营收占比/, /营收结构/]),
    FIN_IE: T('进出口营收', [/进口出口营收/, /进出口营收/]),
    FIN_YOY_MOM: T('营收同比环比', [/营收同比/, /营收环比/]),
    FIN_TREND_READ: T('解读营收趋势', [/解读.*营收.*趋势/, /营收趋势图/]),
    FIN_INV_TREND_READ: T('解读开票回款趋势', [/解读.*开票.*回款/, /开票回款趋势/]),
    FIN_IE_CARGO: T('期间 × 进出口 × 货种营收', [/进口.*营收/, /出口.*营收/], { needCargo: true, needIe: true, specificity: 4 }),
    FIN_GROUP_CARGO: T('期间 × 分组 × 货种营收', [/分组.*营收/], { needGroup: true, needCargo: true, specificity: 4 }),
    FIN_MONTH_CUST: T('月份 × 客户营收', [/\d{1,2}月营收/], { needCustomer: true, needMonth: true, specificity: 4 }),
    FIN_CUST_IE: T('期间 × 客户 × 进出口营收', [/进口营收/, /出口营收/], { needCustomer: true, needIe: true, specificity: 4 }),

    RECV_TOTAL: T('应收总额', [/应收总额/, /应收多少/]),
    RECV_REMAINING: T('待回款合计', [/待回款合计/, /待回款多少/]),
    RECV_OVERDUE: T('超期应收', [/超期应收/, /逾期应收/]),
    RECV_NOT_DUE: T('未超期应收', [/未超期应收/, /还没到期的欠款/]),
    RECV_CUST_TOPN: T('客户应收 TopN', [/客户应收.*Top/, /应收压力\s*Top/, /谁欠得多/]),
    RECV_CUST_ONE: T('指定客户应收', [/欠款多少/, /应收多少/, /欠多少/, /还没给多少/], { needCustomer: true, specificity: 2 }),
    RECV_CONTRACT_ONE: T('指定合同应收', [/合同.*还欠/, /合同应收/], { needContract: true, specificity: 3 }),
    RECV_OVERDUE_LIST: T('超期客户名单', [/超期客户/, /逾期客户/]),
    RECV_AGING: T('应收账龄分布', [/账龄分布/, /账龄怎样/, /账龄/]),
    RECV_URGE: T('催收优先级', [/最该催/, /催谁回款/, /催收优先/, /先催谁/]),
    RECV_GROUP: T('分组应收压力', [/分组应收/, /各分组应收/, /哪个分组欠得多/]),
    RECV_GROUP_ONE: T('指定分组应收', [/分组应收/], { needGroup: true, specificity: 2 }),
    RECV_CUST_OVERDUE: T('指定客户是否超期', [/超期了吗/, /超期多少/], { needCustomer: true, specificity: 3 }),
    RECV_FOCUS_READ: T('解读回款重点', [/解读回款重点/, /回款重点关注/]),

    STL_PENDING_CNT: T('待确认结算单数', [/待确认结算多少张/, /几张结算单没确认/, /待确认结算单/]),
    STL_PENDING_AMT: T('待确认结算金额', [/待确认结算金额/]),
    STL_CONFIRMED_CNT: T('已确认结算单数', [/已确认结算有多少张/, /已确认结算单数/]),
    STL_CUST_LIST: T('指定客户结算单', [/有哪些结算单/, /结算单列表/], { needCustomer: true, specificity: 2 }),
    STL_CONTRACT_LIST: T('指定合同结算单', [/合同结算情况/], { needContract: true, specificity: 3 }),
    INV_PENDING_LIST: T('待开票结算', [/哪些结算还没开票/, /待开票有哪些/, /待开票结算/]),
    INV_CUST_ONE: T('指定客户开票回款', [/开了多少票/, /回了多少款/], { needCustomer: true, specificity: 3 }),
    PAID_CUST_LAST: T('指定客户最近回款', [/最近回款/], { needCustomer: true, specificity: 3 }),
    STL_MONTH: T('指定月份结算', [/\d{1,2}月确认了多少结算/, /月确认了多少结算/], { needMonth: true, specificity: 2 }),

    TGT_VOL: T('吞吐目标完成率', [/吞吐目标完成/, /吞吐量达标/, /吞吐.*完成率/]),
    TGT_LOOSE: T('散货目标完成率', [/散货目标完成/]),
    TGT_PIECE: T('件杂目标完成率', [/件杂.*目标完成/, /件杂货目标完成率/]),
    TGT_REV: T('营收目标完成率', [/营收目标完成/, /营收达标/, /营收.*完成率/]),
    TGT_GAP_VOL: T('吞吐目标缺口', [/吞吐还差多少/, /离目标差多少万吨/, /吞吐目标缺口/]),
    TGT_GAP_REV: T('营收目标缺口', [/营收还差多少/, /营收目标缺口/]),
    TGT_MONTH: T('指定月份目标完成', [/\d{1,2}月吞吐目标/], { needMonth: true, specificity: 2 }),
    TGT_READ: T('解读目标完成', [/解读当前目标/, /目标完成情况/]),

    CRM_CUST_CNT: T('客户数量', [/多少客户/, /客户总数/, /客户数量/]),
    CRM_GROUP_CNT: T('分组数量', [/多少个客户分组/, /分组数量/]),
    CRM_GROUP_CUST: T('指定分组客户名单', [/分组有哪些客户/, /分组客户名单/], { needGroup: true, specificity: 2 }),
    CRM_CUST_GROUP: T('指定客户所属分组', [/属于哪个分组/, /哪个分组/], { needCustomer: true, specificity: 2 }),
    CRM_CUST_PROFILE: T('指定客户经营摘要', [/经营情况怎样/, /经营摘要/], { needCustomer: true, specificity: 2 }),
    CTR_CNT: T('合同数量', [/多少份合同/, /合同总数/, /合同数量/, /有效合同多少/]),
    CTR_STATUS_CNT: T('指定状态合同数量', [/执行中合同有多少/, /已完成合同/, /已终止合同/, /已作废合同/, /合同有多少/], { needStatus: true, specificity: 3 }),
    CTR_STATUS_LIST: T('指定状态合同名单', [/合同有哪些/, /合同名单/], { needStatus: true, specificity: 3 }),
    CTR_CUST_LIST: T('指定客户合同', [/有哪些合同/], { needCustomer: true, specificity: 2 }),
    CTR_ONE: T('指定合同摘要', [/合同执行得怎样/, /执行得怎样/, /合同摘要/], { needContract: true, specificity: 3 }),
    CTR_TYPE_CNT: T('按类型统计合同', [/年度合同有多少/, /单船合同/, /批量合同/, /长期合同/], { needCtrType: true, specificity: 2 }),
    CRM_TALK_CNT: T('洽谈次数', [/洽谈了多少次/, /洽谈次数/])
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function getPageCfg() { return global.OverviewAgentPage || {}; }
  function num(v) { return Number(v || 0); }
  function fmt(v) { return num(v).toLocaleString(); }
  function parseWan(text) {
    var m = String(text || '').match(/([\d.]+)/);
    return m ? Number(m[1]) : 0;
  }

  function extractTopN(q) {
    var m = q.match(/Top\s*(\d+)/i) || q.match(/前\s*(\d+)/);
    return m ? Math.min(20, Math.max(1, parseInt(m[1], 10))) : 5;
  }
  function extractFrom(list, q) {
    var hits = list.filter(function (name) { return name && q.indexOf(name) >= 0; });
    hits.sort(function (a, b) { return b.length - a.length; });
    return hits[0] || '';
  }
  function liveCustomers() {
    var names = DEMO_CUSTOMERS.slice();
    try {
      var snap = snapOf('本年');
      (snap.customers || []).forEach(function (c) {
        if (c && c.name && names.indexOf(c.name) < 0) names.push(c.name);
      });
    } catch (e) { /* ignore */ }
    return names;
  }
  function liveGroups() {
    var names = DEMO_GROUPS.slice();
    try {
      var snap = snapOf('本年');
      (snap.customers || []).forEach(function (c) {
        if (c && c.group && names.indexOf(c.group) < 0) names.push(c.group);
      });
    } catch (e) { /* ignore */ }
    return names;
  }
  function extractMonth(q) {
    if (/上个月|上月/.test(q)) return '上个月';
    var m = q.match(/(?:20\d{2}\s*年\s*)?(\d{1,2})\s*月/);
    return m ? (m[1] + '月') : '';
  }
  function extractSpokenPeriod(q) {
    var month = extractMonth(q);
    if (month) return month;
    if (/本月|这个月/.test(q)) return '本月';
    if (/本季|这个季度/.test(q)) return '本季';
    if (/本年|今年/.test(q)) return '本年';
    return '';
  }
  function extractIe(q) {
    if (/进口/.test(q) && !/出口/.test(q)) return '进口';
    if (/出口/.test(q) && !/进口/.test(q)) return '出口';
    return '';
  }
  function extractContract(q) {
    var m = q.match(/HT-\d{4}-\d{4}/i);
    return m ? m[0].toUpperCase() : '';
  }
  function entsOf(q) {
    return {
      customer: extractFrom(liveCustomers(), q),
      cargo: extractFrom(DEMO_CARGO.filter(function (x) { return x !== '散货' && x !== '件杂货'; }), q) || extractFrom(['散货', '件杂货'], q),
      group: extractFrom(liveGroups(), q),
      ie: extractIe(q),
      month: extractMonth(q),
      spokenPeriod: extractSpokenPeriod(q),
      contract: extractContract(q),
      status: extractFrom(CONTRACT_STATUS, q),
      ctrType: extractFrom(CONTRACT_TYPES, q)
    };
  }

  function matchType(q) {
    var e = entsOf(q);
    var scores = [];
    Object.keys(TYPE_DEFS).forEach(function (id) {
      var def = TYPE_DEFS[id];
      var hit = 0;
      (def.patterns || []).forEach(function (re) { if (re.test(q)) hit += 1; });
      if (!hit && def.needCustomer && e.customer) {
        if (/作业量|干了/.test(q) && /^VOL_/.test(id)) hit = 1;
        if (/营收/.test(q) && /^FIN_/.test(id)) hit = 1;
        if (/欠|应收/.test(q) && /^RECV_/.test(id)) hit = 1;
      }
      if (!hit && def.needCargo && e.cargo && /万吨|作业量|营收|一共/.test(q)) hit = 1;
      if (!hit) return;
      if (def.needCustomer && !e.customer) return;
      if (def.needCargo && !e.cargo) return;
      if (def.needGroup && !e.group) return;
      if (def.needIe && !e.ie) return;
      if (def.needMonth && !e.month) return;
      if (def.needContract && !e.contract) return;
      if (def.needStatus && !e.status) return;
      if (def.needCtrType && !e.ctrType) return;
      var bonus = (def.specificity || 0) * 10;
      if (def.needCustomer && e.customer) bonus += 8;
      if (def.needCargo && e.cargo) bonus += 8;
      if (def.needGroup && e.group) bonus += 6;
      if (def.needIe && e.ie) bonus += 6;
      if (def.needMonth && e.month) bonus += 6;
      if (def.needContract && e.contract) bonus += 8;
      if (def.needStatus && e.status) bonus += 8;
      if (/开累|累计|底盘/.test(q) && /^BASE_/.test(id)) bonus += 12;
      scores.push({ id: id, def: def, score: hit * 10 + bonus });
    });
    if (!scores.length) {
      var fallback = [];
      Object.keys(TYPE_DEFS).forEach(function (id) {
        var def = TYPE_DEFS[id];
        var needMiss = (def.needCustomer && !e.customer) || (def.needCargo && !e.cargo) ||
          (def.needGroup && !e.group) || (def.needContract && !e.contract) || (def.needStatus && !e.status);
        if (!needMiss) return;
        var hit = 0;
        (def.patterns || []).forEach(function (re) { if (re.test(q)) hit += 1; });
        if (hit) fallback.push({ id: id, def: def, score: hit * 10 + (def.specificity || 0) });
      });
      if (!fallback.length) return null;
      fallback.sort(function (a, b) { return b.score - a.score; });
      return fallback[0];
    }
    scores.sort(function (a, b) { return b.score - a.score; });
    return scores[0];
  }

  function head(title, typeId, line) {
    return '<div class="font-medium mb-1">' + esc(title) + '</div>' +
      '<div class="text-xs text-slate-500 mb-2">类型 ' + esc(typeId) + ' · 生效条件：' + esc(line) + '</div>';
  }
  function metric(title, typeId, line, val, unit, caliber) {
    return head(title, typeId, line) +
      '<div class="text-2xl font-semibold text-teal-800 mt-1">' + fmt(val) +
      ' <span class="text-sm font-normal">' + esc(unit) + '</span></div>' +
      '<p class="text-xs text-slate-500 mt-2">' + esc(caliber) + '</p>';
  }
  function rankAnswer(title, typeId, line, items, caliber) {
    if (!items.length) return head(title, typeId, line) + '<p>无匹配数据</p>';
    var rows = items.map(function (it, i) {
      return '<li>' + (i + 1) + '. ' + esc(it.name) + ' · ' + esc(it.value) + '</li>';
    }).join('');
    return head(title, typeId, line) + '<ol class="list-none space-y-1">' + rows + '</ol>' +
      (caliber ? '<p class="text-xs text-slate-500 mt-2">' + esc(caliber) + '</p>' : '');
  }
  function missingHtml(typeId, title, missing) {
    return '<div class="font-medium mb-1">需要补充参数</div>' +
      '<div class="text-xs text-slate-500 mb-2">类型：' + esc(typeId) + ' · ' + esc(title) + '</div>' +
      '<p>请补充：<strong>' + esc(missing.join('、')) + '</strong>。</p>';
  }
  function rejectHtml() {
    return '<div class="font-medium mb-1">暂不支持该问法</div>' +
      '<p class="text-sm text-slate-600">本版无集装箱业务。你可以问：开累吞吐量；期间吞吐量；客户营收 Top5；超期应收多少；现在有多少份合同。</p>';
  }
  function pct(a, b) { return b ? Math.round(num(a) / num(b) * 100) : 0; }

  function ctxFromPage() {
    var cfg = getPageCfg();
    if (typeof cfg.getContext === 'function') {
      try { return cfg.getContext() || {}; } catch (e) { return {}; }
    }
    return { 页面: '经营总览', 期间: '本年' };
  }
  function scopeKey(periodLabel) {
    if (/本月|上个月|\d+月/.test(periodLabel || '')) return 'month';
    if (/本季/.test(periodLabel || '')) return 'quarter';
    return 'year';
  }
  function snapOf(periodLabel) {
    var cfg = getPageCfg();
    var key = scopeKey(periodLabel);
    if (typeof cfg.getSnapshotByScope === 'function') {
      try { return cfg.getSnapshotByScope(key) || {}; } catch (e) { return {}; }
    }
    if (typeof cfg.getSnapshot === 'function') {
      try { return cfg.getSnapshot() || {}; } catch (e2) { return {}; }
    }
    return {};
  }
  function resolvePeriod(q, ctx, typeId) {
    if (/^BASE_/.test(typeId) || typeId === 'RECV_TOTAL' || typeId === 'RECV_REMAINING' || typeId === 'RECV_OVERDUE' || typeId === 'RECV_NOT_DUE') {
      return '开累（全部数据）';
    }
    var spoken = extractSpokenPeriod(q);
    if (spoken) return spoken;
    return (ctx && ctx['期间']) || '本年';
  }

  function custOf(snap, name) {
    var list = snap.customers || [];
    for (var i = 0; i < list.length; i++) if (list[i].name === name) return list[i];
    return null;
  }
  function scaleCust(row, snap, yearSnap) {
    var ys = yearSnap || snap;
    var kVol = num(ys.periodTon) ? num(snap.periodTon) / num(ys.periodTon) : 1;
    var kRev = num(ys.periodRev) ? num(snap.periodRev) / num(ys.periodRev) : 1;
    return {
      name: row.name, group: row.group,
      vol: Math.round(num(row.vol) * kVol * 10) / 10,
      rev: Math.round(num(row.rev) * kRev),
      recv: num(row.recv), invoice: num(row.invoice), paid: num(row.paid),
      overdueAmt: num(row.overdueAmt), overdueDays: num(row.overdueDays)
    };
  }
  function cargoVolOf(snap, cargo) {
    var rows = snap.cargoVol || [];
    for (var i = 0; i < rows.length; i++) if (rows[i][0] === cargo) return parseWan(rows[i][2]);
    return 0;
  }
  function cargoRevOf(snap, cargo) {
    var rows = snap.cargoRev || [];
    for (var i = 0; i < rows.length; i++) if (rows[i][0] === cargo) return parseWan(rows[i][2]);
    return 0;
  }
  function yearSnap() {
    var cfg = getPageCfg();
    if (typeof cfg.getSnapshotByScope === 'function') return cfg.getSnapshotByScope('year') || {};
    return snapOf('本年');
  }
  function scaledCustomers(snap) {
    var ys = yearSnap();
    return (snap.customers || []).map(function (r) { return scaleCust(r, snap, ys); });
  }
  function ieShare(ie) { return ie === '进口' ? 0.72 : (ie === '出口' ? 0.28 : 1); }

  function contractsOf(snap, filter) {
    return (snap.contracts || []).filter(function (c) {
      if (filter.customer && c.customer !== filter.customer) return false;
      if (filter.status && c.status !== filter.status) return false;
      if (filter.type && c.type !== filter.type) return false;
      if (filter.code && c.code !== filter.code) return false;
      return true;
    });
  }
  function statusCount(list) {
    var map = { 执行中: 0, 已完成: 0, 已终止: 0, 已作废: 0 };
    list.forEach(function (c) { if (map[c.status] != null) map[c.status] += 1; });
    return map;
  }

  function missingNeeds(def, e) {
    var miss = [];
    if (def.needCustomer && !e.customer) miss.push('客户名称');
    if (def.needCargo && !e.cargo) miss.push('货种');
    if (def.needGroup && !e.group) miss.push('客户分组');
    if (def.needContract && !e.contract) miss.push('合同编号');
    if (def.needStatus && !e.status) miss.push('合同状态');
    if (def.needCtrType && !e.ctrType) miss.push('合同类型');
    if (def.needIe && !e.ie) miss.push('进口或出口');
    if (def.needMonth && !e.month) miss.push('月份');
    return miss;
  }

  function answerType(typeId, q, ctx) {
    var def = TYPE_DEFS[typeId] || {};
    var title = def.name || typeId;
    var e = entsOf(q);
    var miss = missingNeeds(def, e);
    if (miss.length) return missingHtml(typeId, title, miss);

    var period = resolvePeriod(q, ctx, typeId);
    var snap = snapOf(period);
    var topN = extractTopN(q);
    var line = [period, e.customer && ('客户=' + e.customer), e.cargo && ('货种=' + e.cargo), e.group && ('分组=' + e.group), e.ie, e.contract, e.status].filter(Boolean).join('；');
    var custs = scaledCustomers(snap);
    var one = e.customer ? custs.filter(function (c) { return c.name === e.customer; })[0] : null;
    var rawOne = e.customer ? custOf(snap, e.customer) : null;

    if (typeId === 'BASE_VOL') return metric(title, typeId, line, snap.baseTon, '万吨', '开累=全部数据 · 散货+件杂 · 不受期间筛选');
    if (typeId === 'BASE_VOL_LOOSE') return metric(title, typeId, line, snap.baseLoose, '万吨', '开累散货 · 不受期间筛选');
    if (typeId === 'BASE_VOL_PIECE') return metric(title, typeId, line, snap.basePiece, '万吨', '开累件杂货 · 不受期间筛选');
    if (typeId === 'BASE_REV') return metric(title, typeId, line, snap.baseRev, '万元', '开累已确认结算 · 不受期间筛选');
    if (typeId === 'BASE_INV') return metric(title, typeId, line, snap.baseInvoice, '万元', '开累有效开票额 · 不受期间筛选');
    if (typeId === 'BASE_PAID') return metric(title, typeId, line, snap.basePaid, '万元', '开累回款合计 · 不受期间筛选');
    if (typeId === 'BASE_RECV' || typeId === 'RECV_TOTAL' || typeId === 'RECV_REMAINING') {
      return metric(title, typeId, line, snap.baseRecv, '万元', '应收 = 结算 − 回款 · 开累全部数据');
    }
    if (typeId === 'BASE_PENDING_INV') return metric(title, typeId, line, snap.pendingInvoice, '万元', '待开票 = 开累结算 − 开累开票');
    if (typeId === 'BASE_PAID_RATE') return metric(title, typeId, line, pct(snap.basePaid, snap.baseRev), '%', '开累回款 ÷ 开累营收');
    if (typeId === 'BASE_INV_RATE') return metric(title, typeId, line, pct(snap.baseInvoice, snap.baseRev), '%', '开累开票 ÷ 开累营收');
    if (typeId === 'VOL_TOTAL') return metric(title, typeId, line, snap.periodTon, '万吨', '吞吐量 = 散货 + 件杂');
    if (typeId === 'VOL_LOOSE') return metric(title, typeId, line, snap.periodLoose, '万吨', '散货作业量 · 含粮食');
    if (typeId === 'VOL_PIECE') return metric(title, typeId, line, snap.periodPiece, '万吨', '件杂货作业量');
    if (typeId === 'VOL_IE') {
      var imp = Math.round(num(snap.periodTon) * 0.72 * 10) / 10;
      var exp = Math.round((num(snap.periodTon) - imp) * 10) / 10;
      return head(title, typeId, line) + '<ul class="text-sm space-y-1"><li>进口：' + imp + ' 万吨</li><li>出口：' + exp + ' 万吨</li></ul><p class="text-xs text-slate-500 mt-2">散货+件杂</p>';
    }
    if (typeId === 'VOL_CARGO_TOPN') {
      var k = num(yearSnap().periodTon) ? num(snap.periodTon) / num(yearSnap().periodTon) : 1;
      return rankAnswer(title, typeId, line, (snap.cargoVol || []).slice(0, topN).map(function (r) {
        return { name: r[0], value: (Math.round(parseWan(r[2]) * k * 10) / 10) + ' 万吨' };
      }), '期间货种作业量');
    }
    if (typeId === 'VOL_CUST_TOPN') {
      return rankAnswer(title, typeId, line, custs.slice().sort(function (a, b) { return b.vol - a.vol; }).slice(0, topN).map(function (c) {
        return { name: c.name, value: c.vol + ' 万吨' };
      }), '期间客户作业量');
    }
    if (typeId === 'VOL_GROUP_TOPN' || typeId === 'VOL_GROUP_ONE') {
      var gmap = {};
      custs.forEach(function (c) { gmap[c.group] = (gmap[c.group] || 0) + c.vol; });
      if (typeId === 'VOL_GROUP_ONE') return metric(title, typeId, line, Math.round((gmap[e.group] || 0) * 10) / 10, '万吨', '分组作业量');
      return rankAnswer(title, typeId, line, Object.keys(gmap).map(function (g) { return { name: g, value: (Math.round(gmap[g] * 10) / 10) + ' 万吨', n: gmap[g] }; }).sort(function (a, b) { return b.n - a.n; }).slice(0, topN));
    }
    if (typeId === 'VOL_CUST_ONE') {
      if (!one) return head(title, typeId, line) + '<p>无匹配数据</p>';
      return metric(title, typeId, line, one.vol, '万吨', '指定客户期间作业量');
    }
    if (typeId === 'VOL_CARGO_ONE') {
      var k2 = num(yearSnap().periodTon) ? num(snap.periodTon) / num(yearSnap().periodTon) : 1;
      var cv = Math.round(cargoVolOf(yearSnap(), e.cargo) * k2 * 10) / 10;
      if (!cv && e.cargo !== '粮食') return head(title, typeId, line) + '<p>无匹配数据</p>';
      return metric(title, typeId, line, cv, '万吨', '指定货种期间作业量');
    }
    if (typeId === 'VOL_CUST_CARGO') {
      if (!one) return head(title, typeId, line) + '<p>无匹配数据</p>';
      var share = cargoVolOf(yearSnap(), e.cargo) / Math.max(1, num(yearSnap().periodTon));
      return metric(title, typeId, line, Math.round(one.vol * share * 10) / 10, '万吨', '客户与货种交集合计');
    }
    if (typeId === 'VOL_MONTH' || typeId === 'VOL_MONTH_CUST' || typeId === 'VOL_MONTH_CARGO') {
      var ms = snapOf('本月');
      if (typeId === 'VOL_MONTH') return metric(title, typeId, line, ms.periodTon, '万吨', e.month + ' · 散货+件杂');
      if (typeId === 'VOL_MONTH_CUST') {
        var mc = scaledCustomers(ms).filter(function (c) { return c.name === e.customer; })[0];
        return mc ? metric(title, typeId, line, mc.vol, '万吨', e.month + ' · 客户作业量') : head(title, typeId, line) + '<p>无匹配数据</p>';
      }
      var mk = num(yearSnap().periodTon) ? num(ms.periodTon) / num(yearSnap().periodTon) : 1;
      return metric(title, typeId, line, Math.round(cargoVolOf(yearSnap(), e.cargo) * mk * 10) / 10, '万吨', e.month + ' · 货种作业量');
    }
    if (typeId === 'VOL_STRUCT') {
      var tot = num(snap.periodTon) || 1;
      return head(title, typeId, line) + '<ul class="list-disc pl-4 text-sm"><li>散货：' + pct(snap.periodLoose, tot) + '%</li><li>件杂货：' + pct(snap.periodPiece, tot) + '%</li></ul>';
    }
    if (typeId === 'VOL_CARGO_STRUCT') {
      return rankAnswer(title, typeId, line, (snap.cargoVol || []).map(function (r) { return { name: r[0], value: r[2] + ' · ' + r[3] }; }));
    }
    if (typeId === 'VOL_YOY_MOM') {
      return head(title, typeId, line) + '<ul class="list-disc pl-4 text-sm"><li>' + esc(snap.totalYoY || '同比 —') + '</li><li>' + esc(snap.totalMoM || '环比 —') + '</li></ul><p class="text-xs text-slate-500 mt-2">散货+件杂</p>';
    }
    if (typeId === 'VOL_TREND_READ') {
      return head(title, typeId, line) + '<p class="text-sm">期间吞吐量随筛选变化，粮食散货为主。</p><p class="text-xs text-slate-500 mt-2">辅助解读，不构成考核依据。</p>';
    }
    if (typeId === 'VOL_IE_READ') {
      return head(title, typeId, line) + '<p class="text-sm">进口约 72%，出口约 28%，粮食进口为主。</p>';
    }
    if (typeId === 'VOL_REMAIN') return metric(title, typeId, line, Math.round(num(snap.periodTon) * 0.18 * 10) / 10, '万吨', '剩余可结 = 作业吨 − 已结算占用 − 结算中占用');
    if (typeId === 'VOL_UNSETTLED') return metric(title, typeId, line, Math.round(num(snap.periodTon) * 0.11 * 10) / 10, '万吨', '待结算作业吨');
    if (typeId === 'VOL_SETTLING') return metric(title, typeId, line, Math.round(num(snap.periodTon) * 0.07 * 10) / 10, '万吨', '结算中占用吨');
    if (typeId === 'VOL_IE_CARGO') {
      var k3 = num(yearSnap().periodTon) ? num(snap.periodTon) / num(yearSnap().periodTon) : 1;
      return metric(title, typeId, line, Math.round(cargoVolOf(yearSnap(), e.cargo) * k3 * ieShare(e.ie) * 10) / 10, '万吨', period + ' · ' + e.ie + ' · ' + e.cargo);
    }
    if (typeId === 'VOL_CUST_IE') {
      if (!one) return head(title, typeId, line) + '<p>无匹配数据</p>';
      return metric(title, typeId, line, Math.round(one.vol * ieShare(e.ie) * 10) / 10, '万吨', '客户与进出口交集合计');
    }
    if (typeId === 'VOL_GROUP_CARGO') {
      var gv = 0;
      custs.forEach(function (c) { if (c.group === e.group) gv += c.vol; });
      var share2 = cargoVolOf(yearSnap(), e.cargo) / Math.max(1, num(yearSnap().periodTon));
      return metric(title, typeId, line, Math.round(gv * share2 * 10) / 10, '万吨', '分组与货种交集合计');
    }
    if (typeId === 'VOL_IE_TOPN') {
      return rankAnswer(title, typeId, line, custs.slice().sort(function (a, b) { return b.vol - a.vol; }).slice(0, topN).map(function (c) {
        return { name: c.name, value: (Math.round(c.vol * ieShare(e.ie) * 10) / 10) + ' 万吨' };
      }), e.ie + '方向客户作业量');
    }

    if (typeId === 'FIN_REV') return metric(title, typeId, line, snap.periodRev, '万元', '营收 = 已确认结算');
    if (typeId === 'FIN_INV') return metric(title, typeId, line, snap.periodInvoice, '万元', '期间有效开票额');
    if (typeId === 'FIN_PAID') return metric(title, typeId, line, snap.periodPaid, '万元', '期间回款额');
    if (typeId === 'FIN_INV_PAID') {
      return head(title, typeId, line) + '<ul class="text-sm space-y-1"><li>开票：' + fmt(snap.periodInvoice) + ' 万元</li><li>回款：' + fmt(snap.periodPaid) + ' 万元</li></ul>';
    }
    if (typeId === 'FIN_CUST_TOPN') {
      return rankAnswer(title, typeId, line, custs.slice().sort(function (a, b) { return b.rev - a.rev; }).slice(0, topN).map(function (c) {
        return { name: c.name, value: c.rev + ' 万' };
      }), '已确认结算');
    }
    if (typeId === 'FIN_CARGO_TOPN') {
      var kr = num(yearSnap().periodRev) ? num(snap.periodRev) / num(yearSnap().periodRev) : 1;
      return rankAnswer(title, typeId, line, (snap.cargoRev || []).slice(0, topN).map(function (r) {
        return { name: r[0], value: Math.round(parseWan(r[2]) * kr) + ' 万' };
      }));
    }
    if (typeId === 'FIN_GROUP_TOPN') {
      var fmap = {};
      custs.forEach(function (c) { fmap[c.group] = (fmap[c.group] || 0) + c.rev; });
      return rankAnswer(title, typeId, line, Object.keys(fmap).map(function (g) { return { name: g, value: fmap[g] + ' 万', n: fmap[g] }; }).sort(function (a, b) { return b.n - a.n; }).slice(0, topN));
    }
    if (typeId === 'FIN_CUST_ONE') {
      if (!one) return head(title, typeId, line) + '<p>无匹配数据</p>';
      return metric(title, typeId, line, one.rev, '万元', '客户期间营收 · 已确认结算');
    }
    if (typeId === 'FIN_CARGO_ONE') {
      var kr2 = num(yearSnap().periodRev) ? num(snap.periodRev) / num(yearSnap().periodRev) : 1;
      return metric(title, typeId, line, Math.round(cargoRevOf(yearSnap(), e.cargo) * kr2), '万元', '货种期间营收 · 已确认结算');
    }
    if (typeId === 'FIN_CUST_CARGO') {
      if (!one) return head(title, typeId, line) + '<p>无匹配数据</p>';
      var rshare = cargoRevOf(yearSnap(), e.cargo) / Math.max(1, num(yearSnap().periodRev));
      return metric(title, typeId, line, Math.round(one.rev * rshare), '万元', '客户与货种交集营收');
    }
    if (typeId === 'FIN_CONTRACT_ONE' || typeId === 'CTR_ONE' || typeId === 'RECV_CONTRACT_ONE' || typeId === 'STL_CONTRACT_LIST') {
      var hitC = contractsOf(snap, { code: e.contract })[0];
      if (!hitC) return head(title, typeId, line) + '<p>无匹配数据</p>';
      var recvC = Math.max(0, num(hitC.settled) - num(hitC.paid));
      if (typeId === 'FIN_CONTRACT_ONE') return metric(title, typeId, line, hitC.settled, '万元', hitC.name + ' · 已确认结算');
      if (typeId === 'RECV_CONTRACT_ONE') return metric(title, typeId, line, recvC, '万元', '合同应收 = 结算 − 回款');
      if (typeId === 'STL_CONTRACT_LIST') return head(title, typeId, line) + '<p class="text-sm">' + esc(hitC.code + ' · ' + hitC.status + ' · 已结算 ' + hitC.settled + ' 万') + '</p>';
      return head(title, typeId, line) + '<ul class="text-sm space-y-1"><li>合同名称：' + esc(hitC.name) + '</li><li>客户：' + esc(hitC.customer) + '</li><li>货种：' + esc(hitC.cargo) + '</li><li>状态：' + esc(hitC.status) + '</li><li>已结算 / 开票 / 回款：' + hitC.settled + ' / ' + hitC.invoice + ' / ' + hitC.paid + ' 万</li><li>应收：' + recvC + ' 万</li></ul>';
    }
    if (typeId === 'FIN_MONTH' || typeId === 'FIN_MONTH_CUST') {
      var ms2 = snapOf('本月');
      if (typeId === 'FIN_MONTH') return metric(title, typeId, line, ms2.periodRev, '万元', e.month + ' · 已确认结算');
      var mc2 = scaledCustomers(ms2).filter(function (c) { return c.name === e.customer; })[0];
      return mc2 ? metric(title, typeId, line, mc2.rev, '万元', e.month + ' · 客户营收') : head(title, typeId, line) + '<p>无匹配数据</p>';
    }
    if (typeId === 'FIN_STRUCT') {
      return rankAnswer(title, typeId, line, (snap.cargoRev || []).map(function (r) { return { name: r[0], value: r[2] + ' · ' + r[3] }; }), '已确认结算');
    }
    if (typeId === 'FIN_IE') {
      return head(title, typeId, line) + '<ul class="text-sm"><li>进口营收占比 72%</li><li>出口营收占比 28%</li></ul><p class="text-xs text-slate-500 mt-2">已确认结算</p>';
    }
    if (typeId === 'FIN_YOY_MOM') {
      return head(title, typeId, line) + '<ul class="list-disc pl-4 text-sm"><li>' + esc(snap.revYoY || '同比 —') + '</li><li>' + esc(snap.revMoM || '环比 —') + '</li></ul>';
    }
    if (typeId === 'FIN_TREND_READ' || typeId === 'FIN_INV_TREND_READ') {
      return head(title, typeId, line) + '<p class="text-sm">期间营收按已确认结算统计；开票与回款对照总览趋势阅读。辅助解读，不构成考核依据。</p>';
    }
    if (typeId === 'FIN_IE_CARGO') {
      var kr3 = num(yearSnap().periodRev) ? num(snap.periodRev) / num(yearSnap().periodRev) : 1;
      return metric(title, typeId, line, Math.round(cargoRevOf(yearSnap(), e.cargo) * kr3 * ieShare(e.ie)), '万元', e.ie + ' · ' + e.cargo + ' · 已确认结算');
    }
    if (typeId === 'FIN_GROUP_CARGO') {
      var grev = 0;
      custs.forEach(function (c) { if (c.group === e.group) grev += c.rev; });
      var rshare2 = cargoRevOf(yearSnap(), e.cargo) / Math.max(1, num(yearSnap().periodRev));
      return metric(title, typeId, line, Math.round(grev * rshare2), '万元', '分组与货种交集营收');
    }
    if (typeId === 'FIN_CUST_IE') {
      if (!one) return head(title, typeId, line) + '<p>无匹配数据</p>';
      return metric(title, typeId, line, Math.round(one.rev * ieShare(e.ie)), '万元', '客户与进出口交集营收');
    }

    if (typeId === 'RECV_OVERDUE') return metric(title, typeId, line, snap.overdue, '万元', '超期：今日大于应付日且剩余应收大于 0');
    if (typeId === 'RECV_NOT_DUE') return metric(title, typeId, line, snap.notOverdue != null ? snap.notOverdue : Math.max(0, num(snap.baseRecv) - num(snap.overdue)), '万元', '未超期应收 = 应收总额 − 超期应收');
    if (typeId === 'RECV_CUST_TOPN') {
      return rankAnswer(title, typeId, line, (snap.customers || []).slice().sort(function (a, b) { return num(b.recv) - num(a.recv); }).slice(0, topN).map(function (c) {
        return { name: c.name, value: c.recv + ' 万' };
      }), '应收 = 结算 − 回款');
    }
    if (typeId === 'RECV_CUST_ONE') {
      if (!rawOne) return head(title, typeId, line) + '<p>无匹配数据</p>';
      return metric(title, typeId, line, rawOne.recv, '万元', '客户应收 = 结算 − 回款');
    }
    if (typeId === 'RECV_OVERDUE_LIST' || typeId === 'RECV_URGE') {
      var od = (snap.overdueRows || []).slice().sort(function (a, b) { return b.days - a.days; });
      return rankAnswer(title, typeId, line, od.slice(0, topN).map(function (r) {
        return { name: r.name, value: '超期 ' + r.days + ' 天 · ' + r.amt + ' 万' };
      }), typeId === 'RECV_URGE' ? '按超期天数与金额排序' : '超期客户名单');
    }
    if (typeId === 'RECV_AGING') {
      return head(title, typeId, line) + '<ul class="list-disc pl-4 text-sm"><li>0–30 天：约 18%</li><li>31–60 天：约 28%</li><li>61–90 天：约 22%</li><li>90 天以上：约 32%</li></ul>';
    }
    if (typeId === 'RECV_GROUP' || typeId === 'RECV_GROUP_ONE') {
      var rmap = {};
      (snap.customers || []).forEach(function (c) { rmap[c.group] = (rmap[c.group] || 0) + num(c.recv); });
      if (typeId === 'RECV_GROUP_ONE') return metric(title, typeId, line, rmap[e.group] || 0, '万元', '分组应收 = 结算 − 回款');
      return rankAnswer(title, typeId, line, Object.keys(rmap).map(function (g) { return { name: g, value: rmap[g] + ' 万', n: rmap[g] }; }).sort(function (a, b) { return b.n - a.n; }));
    }
    if (typeId === 'RECV_CUST_OVERDUE') {
      if (!rawOne) return head(title, typeId, line) + '<p>无匹配数据</p>';
      if (!rawOne.overdueAmt) return head(title, typeId, line) + '<p>' + esc(e.customer) + ' 当前无超期应收。</p>';
      return head(title, typeId, line) + '<p class="text-sm">' + esc(e.customer) + ' 超期 ' + rawOne.overdueDays + ' 天 · ' + rawOne.overdueAmt + ' 万</p>';
    }
    if (typeId === 'RECV_FOCUS_READ') {
      return head(title, typeId, line) + '<p class="text-sm">超期应收 ' + fmt(snap.overdue) + ' 万，约占应收 ' + pct(snap.overdue, snap.baseRecv) + '%。建议优先跟进超期天数较长的客户。</p>';
    }

    if (typeId === 'STL_PENDING_CNT') return metric(title, typeId, line, e.customer ? 1 : 3, '张', '状态=待确认');
    if (typeId === 'STL_PENDING_AMT') return metric(title, typeId, line, e.customer ? 86 : 240, '万元', '待确认结算金额');
    if (typeId === 'STL_CONFIRMED_CNT') return metric(title, typeId, line, e.customer ? 2 : 9, '张', '已确认结算单');
    if (typeId === 'STL_CUST_LIST') {
      if (!e.customer) return missingHtml(typeId, title, ['客户名称']);
      return head(title, typeId, line) + '<ul class="text-sm"><li>JS-' + esc(e.customer) + '-01 · 已确认</li><li>JS-' + esc(e.customer) + '-02 · 待确认</li></ul>';
    }
    if (typeId === 'INV_PENDING_LIST') {
      var pending = contractsOf(snap, {}).filter(function (c) { return num(c.settled) > num(c.invoice); });
      return rankAnswer(title, typeId, line, pending.slice(0, topN).map(function (c) {
        return { name: c.code + ' · ' + c.customer, value: '待开票 ' + (c.settled - c.invoice) + ' 万' };
      }), '已确认且未开完票');
    }
    if (typeId === 'INV_CUST_ONE') {
      if (!rawOne) return head(title, typeId, line) + '<p>无匹配数据</p>';
      return head(title, typeId, line) + '<ul class="text-sm space-y-1"><li>开票：' + rawOne.invoice + ' 万</li><li>回款：' + rawOne.paid + ' 万</li><li>应收：' + rawOne.recv + ' 万</li></ul>';
    }
    if (typeId === 'PAID_CUST_LAST') {
      if (!rawOne) return head(title, typeId, line) + '<p>无匹配数据</p>';
      return metric(title, typeId, line, Math.round(num(rawOne.paid) * 0.2), '万元', '最近一笔回款（演示）');
    }
    if (typeId === 'STL_MONTH') {
      var msm = snapOf('本月');
      return head(title, typeId, line) + '<p class="text-sm">' + esc(e.month) + ' 已确认结算 ' + fmt(msm.periodRev) + ' 万元。</p>';
    }

    if (typeId === 'TGT_VOL' || typeId === 'TGT_LOOSE' || typeId === 'TGT_PIECE' || typeId === 'TGT_REV' || typeId === 'TGT_GAP_VOL' || typeId === 'TGT_GAP_REV' || typeId === 'TGT_MONTH' || typeId === 'TGT_READ') {
      var ts = typeId === 'TGT_MONTH' ? snapOf('本月') : snap;
      var actual, target, unit;
      if (typeId === 'TGT_REV' || typeId === 'TGT_GAP_REV') { actual = ts.periodRev; target = ts.targetRev; unit = '万元'; }
      else if (typeId === 'TGT_LOOSE') { actual = ts.periodLoose; target = ts.targetLoose; unit = '万吨'; }
      else if (typeId === 'TGT_PIECE') { actual = ts.periodPiece; target = ts.targetPiece; unit = '万吨'; }
      else { actual = ts.periodTon; target = ts.targetTotal; unit = '万吨'; }
      if (!target) return head(title, typeId, line) + '<p>目标未配置</p>';
      if (typeId === 'TGT_READ') {
        return head(title, typeId, line) + '<ul class="text-sm"><li>吞吐完成率 ' + pct(ts.periodTon, ts.targetTotal) + '%</li><li>营收完成率 ' + pct(ts.periodRev, ts.targetRev) + '%</li></ul>';
      }
      if (typeId === 'TGT_GAP_VOL' || typeId === 'TGT_GAP_REV') return metric(title, typeId, line, Math.max(0, num(target) - num(actual)), unit, '缺口 = max(0, 目标 − 实际)');
      return metric(title, typeId, line, pct(actual, target), '%', '完成率 = 实际 ÷ 目标 · 实际 ' + actual + ' / 目标 ' + target + ' ' + unit);
    }

    if (typeId === 'CRM_CUST_CNT') {
      var cl = snap.customers || [];
      if (e.group) cl = cl.filter(function (c) { return c.group === e.group; });
      return metric(title, typeId, line, cl.length, '家', '客户档案计数');
    }
    if (typeId === 'CRM_GROUP_CNT') return metric(title, typeId, line, DEMO_GROUPS.length, '个', '客户分组计数');
    if (typeId === 'CRM_GROUP_CUST') {
      var names = (snap.customers || []).filter(function (c) { return c.group === e.group; }).map(function (c) { return c.name; });
      return names.length ? head(title, typeId, line) + '<p>' + esc(names.join('、')) + '</p>' : head(title, typeId, line) + '<p>无匹配数据</p>';
    }
    if (typeId === 'CRM_CUST_GROUP') {
      if (!rawOne) return head(title, typeId, line) + '<p>无匹配数据</p>';
      return head(title, typeId, line) + '<p>' + esc(e.customer) + ' 属于 ' + esc(rawOne.group) + '</p>';
    }
    if (typeId === 'CRM_CUST_PROFILE') {
      if (!one || !rawOne) return head(title, typeId, line) + '<p>无匹配数据</p>';
      return head(title, typeId, line) + '<ul class="text-sm space-y-1"><li>作业量：' + one.vol + ' 万吨</li><li>营收：' + one.rev + ' 万</li><li>应收：' + rawOne.recv + ' 万</li><li>超期：' + (rawOne.overdueAmt || 0) + ' 万</li></ul>';
    }
    if (typeId === 'CTR_CNT') {
      var all = contractsOf(snap, { customer: e.customer });
      var sc = statusCount(all);
      return head(title, typeId, line) +
        '<div class="text-2xl font-semibold text-teal-800">' + all.length + ' <span class="text-sm font-normal">份</span></div>' +
        '<ul class="text-sm mt-2 space-y-1"><li>执行中：' + sc['执行中'] + '</li><li>已完成：' + sc['已完成'] + '</li><li>已终止：' + sc['已终止'] + '</li><li>已作废：' + sc['已作废'] + '</li></ul>' +
        '<p class="text-xs text-slate-500 mt-2">四个状态全部计入总数</p>';
    }
    if (typeId === 'CTR_STATUS_CNT') return metric(title, typeId, line, contractsOf(snap, { status: e.status, customer: e.customer }).length, '份', '状态=' + e.status);
    if (typeId === 'CTR_STATUS_LIST') {
      var sl = contractsOf(snap, { status: e.status });
      return sl.length ? rankAnswer(title, typeId, line, sl.map(function (c) { return { name: c.code + ' · ' + c.name, value: c.customer }; })) : head(title, typeId, line) + '<p>无匹配数据</p>';
    }
    if (typeId === 'CTR_CUST_LIST') {
      var clist = contractsOf(snap, { customer: e.customer });
      return clist.length ? rankAnswer(title, typeId, line, clist.map(function (c) { return { name: c.code + ' · ' + c.name, value: c.status }; })) : head(title, typeId, line) + '<p>无匹配数据</p>';
    }
    if (typeId === 'CTR_TYPE_CNT') return metric(title, typeId, line, contractsOf(snap, { type: e.ctrType }).length, '份', e.ctrType + '合同 · 含全部状态');
    if (typeId === 'CRM_TALK_CNT') return metric(title, typeId, line, e.customer ? 3 : (snap.talks || 0), '次', '洽谈记录计数');

    return rejectHtml();
  }

  function defaultAnswer(q, forcedTypeId) {
    var ctx = ctxFromPage();
    if (/集装箱|TEU|箱量|重箱|空箱/.test(q || '')) return rejectHtml();
    var hit = forcedTypeId && TYPE_DEFS[forcedTypeId]
      ? { id: forcedTypeId, def: TYPE_DEFS[forcedTypeId] }
      : matchType(q);
    if (!hit) return rejectHtml();
    return answerType(hit.id, q, ctx);
  }

  function ensureShell() {
    if (document.getElementById('ovAskDrawer')) return;
    if (!document.getElementById('bms-ov-ask-style')) {
      var style = document.createElement('style');
      style.id = 'bms-ov-ask-style';
      style.textContent = [
        '.fab-ov-ask{position:fixed;right:24px;bottom:24px;z-index:60;min-width:88px;height:76px;padding:0 12px;border-radius:20px;background:#0f766e;color:#fff;box-shadow:0 8px 24px rgba(15,118,110,.35);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:pointer;border:3px solid #99f6e4}',
        '.ov-ask-drawer{position:fixed;top:0;right:0;width:440px;max-width:100%;height:100vh;background:#fff;z-index:70;box-shadow:0 12px 40px rgba(0,0,0,.12);display:none;flex-direction:column}',
        '.ov-ask-drawer.open{display:flex}',
        '.ov-ask-drawer.fullscreen{width:100vw;left:0;right:0}',
        '.ov-ask-mask{position:fixed;inset:0;background:rgba(15,23,42,.45);z-index:65;display:none}',
        '.ov-ask-mask.open{display:block}',
        '.ov-ask-chip{border-radius:999px;border:1px solid #e2e8f0;padding:6px 12px;font-size:12px;background:#f8fafc;cursor:pointer}',
        '.ov-ask-chip:hover{border-color:#0f766e;color:#0f766e}',
        '.ov-ask-preset-tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}',
        '.ov-ask-preset-tab{border:1px solid #e2e8f0;background:#fff;color:#64748b;border-radius:999px;padding:5px 12px;font-size:12px;cursor:pointer}',
        '.ov-ask-preset-tab.is-active{border-color:#0f766e;background:#f0fdfa;color:#0f766e;font-weight:600}',
        '.ov-bubble-user{background:#0f766e;color:#fff;border-radius:1rem 1rem .25rem 1rem}',
        '.ov-bubble-bot{background:#f8fafc;border:1px solid #e2e8f0;color:#334155;border-radius:1rem 1rem 1rem .25rem}'
      ].join('');
      document.head.appendChild(style);
    }
    var mask = document.createElement('div');
    mask.id = 'ovAskMask';
    mask.className = 'ov-ask-mask';
    mask.onclick = function () { closeAsk(); };
    document.body.appendChild(mask);

    var aside = document.createElement('aside');
    aside.id = 'ovAskDrawer';
    aside.className = 'ov-ask-drawer';
    aside.innerHTML =
      '<div class="px-4 py-4 border-b border-slate-200 flex items-center justify-between gap-2">' +
        '<div><div class="font-semibold flex items-center gap-2"><i class="fa-solid fa-robot text-teal-700"></i>智能机器人</div>' +
        '<div class="text-xs text-slate-500">枚举问句 · 期间筛选 · 支持全屏</div></div>' +
        '<div class="flex items-center gap-2">' +
          '<button type="button" id="ovAskFullBtn" class="border border-slate-200 bg-white px-3 py-1.5 text-xs rounded-lg">全屏</button>' +
          '<button type="button" id="ovAskCloseBtn" class="text-slate-400 px-2"><i class="fa-solid fa-xmark text-lg"></i></button>' +
        '</div></div>' +
      '<div id="ovAskContextBanner" class="px-4 py-3 border-b border-slate-100 bg-slate-50"></div>' +
      '<div class="px-4 py-3 border-b border-slate-100">' +
        '<div class="text-xs text-slate-500 mb-2">快捷问句模板</div>' +
        '<div class="ov-ask-preset-tabs" id="ovAskPresetTabs"></div>' +
        '<div class="flex flex-wrap gap-2" id="ovAskChipsPreset"></div>' +
      '</div>' +
      '<div id="ovAskChat" class="flex-1 overflow-y-auto p-4 space-y-3 text-sm"></div>' +
      '<div class="p-4 border-t border-slate-200">' +
        '<form id="ovAskForm" class="flex gap-2">' +
          '<input id="ovAskInput" class="flex-1 border border-slate-200 rounded-xl px-3 py-2 text-sm" placeholder="例如：期间吞吐量；现在有多少份合同" />' +
          '<button type="submit" class="bg-teal-700 text-white px-4 py-2 text-sm rounded-xl">发送</button>' +
        '</form></div>';
    document.body.appendChild(aside);

    var fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'fab-ov-ask';
    fab.title = '打开智能机器人';
    fab.innerHTML = '<i class="fa-solid fa-robot"></i><span>智能机器人</span>';
    fab.onclick = function () { openAsk(); };
    document.body.appendChild(fab);

    document.getElementById('ovAskFullBtn').onclick = toggleAskFullscreen;
    document.getElementById('ovAskCloseBtn').onclick = closeAsk;
    document.getElementById('ovAskForm').onsubmit = sendAsk;
  }

  function refreshContextBanner() {
    var box = document.getElementById('ovAskContextBanner');
    if (!box) return;
    var ctx = ctxFromPage();
    var lis = Object.keys(ctx).map(function (k) {
      return '<li><span class="text-slate-400">' + esc(k) + '：</span>' + esc(ctx[k]) + '</li>';
    }).join('');
    box.innerHTML = '<div class="text-xs font-medium text-slate-700 mb-1">当前筛选上下文</div><ul class="text-xs text-slate-600 space-y-0.5">' + lis +
      '</ul><div class="mt-2 text-[11px] text-teal-800 bg-teal-50 rounded-lg px-2 py-1.5">可答七册已登记问句。问句写了时间则按问句覆盖页面期间。不支持闲聊。</div>';
  }

  function renderPresetTabs() {
    var tabs = document.getElementById('ovAskPresetTabs');
    if (!tabs) return;
    var items = [
      { key: 'base', label: '开累' }, { key: 'volume', label: '作业量' }, { key: 'finance', label: '营收财务' },
      { key: 'recv', label: '回款催收' }, { key: 'settle', label: '结算进度' }, { key: 'target', label: '目标完成' }, { key: 'crm', label: '客户合同' }
    ];
    var cur = global.__ovAskPresetTab || 'base';
    tabs.innerHTML = items.map(function (it) {
      return '<button type="button" class="ov-ask-preset-tab' + (it.key === cur ? ' is-active' : '') + '" data-tab="' + it.key + '">' + it.label + '</button>';
    }).join('');
    tabs.querySelectorAll('.ov-ask-preset-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        global.__ovAskPresetTab = btn.getAttribute('data-tab');
        renderPresetTabs();
        renderPresetChips();
      });
    });
  }
  function renderPresetChips() {
    var box = document.getElementById('ovAskChipsPreset');
    if (!box) return;
    var list = PAGE_PRESETS[global.__ovAskPresetTab || 'base'] || [];
    box.innerHTML = list.map(function (item) {
      return '<button type="button" class="ov-ask-chip" data-q="' + esc(item.q) + '" data-typeid="' + esc(item.typeId) + '">' + esc(item.label) + '</button>';
    }).join('');
    box.querySelectorAll('.ov-ask-chip').forEach(function (btn) {
      btn.addEventListener('click', function () { runQuery(btn.getAttribute('data-q'), btn.getAttribute('data-typeid')); });
    });
  }
  function appendUser(text) {
    var chat = document.getElementById('ovAskChat');
    if (!chat) return;
    var div = document.createElement('div');
    div.className = 'flex justify-end';
    div.innerHTML = '<div class="ov-bubble-user px-3 py-2 text-sm max-w-[90%]">' + esc(text) + '</div>';
    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
  }
  function appendBot(html) {
    var chat = document.getElementById('ovAskChat');
    if (!chat) return;
    var div = document.createElement('div');
    div.className = 'flex justify-start';
    div.innerHTML = '<div class="ov-bubble-bot px-3 py-2 text-sm max-w-[95%] leading-relaxed">' + html + '</div>';
    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
  }
  function runQuery(q, typeId) {
    q = (q || '').trim();
    if (!q) return;
    refreshContextBanner();
    appendUser(q);
    setTimeout(function () { appendBot(defaultAnswer(q, typeId || '')); }, 180);
  }
  function openAsk(prefill) {
    ensureShell();
    document.getElementById('ovAskMask').classList.add('open');
    document.getElementById('ovAskDrawer').classList.add('open');
    if (!global.__ovAskPresetTab) global.__ovAskPresetTab = 'base';
    refreshContextBanner();
    renderPresetTabs();
    renderPresetChips();
    var chat = document.getElementById('ovAskChat');
    if (chat && !chat.dataset.inited) {
      chat.dataset.inited = '1';
      appendBot('你好，我是<strong>智能机器人</strong>。可按开累 / 作业量 / 营收财务 / 回款催收 / 结算进度 / 目标完成 / 客户合同提问。未登记问法将拒答。');
    }
    if (prefill) runQuery(prefill);
  }
  function closeAsk() {
    var mask = document.getElementById('ovAskMask');
    var drawer = document.getElementById('ovAskDrawer');
    if (mask) mask.classList.remove('open');
    if (drawer) { drawer.classList.remove('open'); drawer.classList.remove('fullscreen'); }
    global.__ovAskFullscreen = false;
    var btn = document.getElementById('ovAskFullBtn');
    if (btn) btn.textContent = '全屏';
  }
  function toggleAskFullscreen() {
    var drawer = document.getElementById('ovAskDrawer');
    if (!drawer) return;
    global.__ovAskFullscreen = !global.__ovAskFullscreen;
    drawer.classList.toggle('fullscreen', !!global.__ovAskFullscreen);
    var btn = document.getElementById('ovAskFullBtn');
    if (btn) btn.textContent = global.__ovAskFullscreen ? '退出全屏' : '全屏';
  }
  function sendAsk(e) {
    if (e && e.preventDefault) e.preventDefault();
    var input = document.getElementById('ovAskInput');
    var q = (input && input.value || '').trim();
    if (!q) return false;
    if (input) input.value = '';
    runQuery(q);
    return false;
  }
  function mount() {
    ensureShell();
    refreshContextBanner();
  }

  global.OverviewAgent = {
    openAsk: openAsk, closeAsk: closeAsk, toggleAskFullscreen: toggleAskFullscreen,
    sendAsk: sendAsk, runQuery: runQuery, refreshContextBanner: refreshContextBanner,
    mount: mount, matchType: matchType
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(mount, 80); });
  else setTimeout(mount, 80);
})(window);
