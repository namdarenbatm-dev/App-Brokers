import { browserDemo, inviteUrl, request } from './api.js';
import { mapPoint, provinceCities, provinceList } from './geography.js';

const paths = {
  home:'M3 10 12 3l9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 21v-7h6v7',
  dashboard:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  store:'M3 9l2-5h14l2 5v2a3 3 0 0 1-5 2 3 3 0 0 1-4 0 3 3 0 0 1-4 0 3 3 0 0 1-5-2z M5 14v7h14v-7 M10 21v-5h4v5',
  wallet:'M20 8V5a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V6 M21 12h-5a2 2 0 0 0 0 4h5 M16 14h.1',
  card:'M3 5.5h18v13H3z M3 10h18 M6 15h4',
  users:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75',
  trophy:'M8 21h8 M12 17v4 M7 4h10v7a5 5 0 0 1-10 0z M7 6H3v2a4 4 0 0 0 4 4 M17 6h4v2a4 4 0 0 1-4 4',
  link:'M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2 M14 11a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2',
  chart:'M3 3v18h18 M8 16v-3 M13 16V9 M18 16V5',
  receipt:'M5 3l2 1.5L9 3l3 1.5L15 3l2 1.5L19 3v18l-2-1.5L15 21l-3-1.5L9 21l-2-1.5L5 21z M8 9h8 M8 13h8 M8 17h4',
  bell:'M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9 M10 21h4',
  ticket:'M4 5h16a1 1 0 0 1 1 1v3a3 3 0 0 0 0 6v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a3 3 0 0 0 0-6V6a1 1 0 0 1 1-1z M15 8v1m0 3v1m0 3v1',
  help:'M3 13v-2a9 9 0 0 1 18 0v5a4 4 0 0 1-4 4h-3 M3 12h4v6H6a3 3 0 0 1-3-3z M17 12h4v3a3 3 0 0 1-3 3h-1z',
  left:'m15 6-6 6 6 6', down:'m6 9 6 6 6-6', arrow:'M20 12H4 M10 6l-6 6 6 6',
  calendar:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z M16 3v4 M8 3v4 M3 10h18',
  spark:'m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z M19 2v4 M17 4h4',
  bag:'M5 8h14l2 13H3z M8 9V7a4 4 0 0 1 8 0v2',
  trend:'m3 17 6-6 4 4 7-8 M15 7h5v5', lock:'M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3 M12 14v3',
  document:'M5 3h9l5 5v13H5z M14 3v6h5 M8 13h8 M8 17h8',
  pen:'m4 16 11-11a3 3 0 0 1 4 4L8 20l-5 1z M13 7l4 4',
  package:'m3 7 9-4 9 4v10l-9 4-9-4z M3 7l9 4 9-4 M12 11v10 M7.5 5l9 4',
  pos:'M7 2h10a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3z M7 6h10v6H7z M8 16h1m3 0h1m3 0h1m-9 3h1m3 0h1m3 0h1',
  close:'m6 6 12 12 M18 6 6 18', menu:'M4 6h16 M4 12h16 M4 18h16', plus:'M12 5v14 M5 12h14',
  copy:'M9 9h11v11H9z M15 9V4H4v11h5', check:'m4 12 5 5L20 6',
  transfer:'M3 7h17m-4-4 4 4-4 4 M21 17H4m4-4-4 4 4 4',
  pin:'M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0z M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
  search:'M15.5 15.5 21 21 M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15z',
  download:'M12 3v12 M8 11l4 4 4-4 M4 17v4h16v-4',
};
const icon = (id) => '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + paths[id] + '"/></svg>';
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const numbers = new Intl.NumberFormat('fa-IR');
const dates = new Intl.DateTimeFormat('fa-IR', { dateStyle:'medium' });
const today = new Intl.DateTimeFormat('fa-IR', { dateStyle:'full' });
const monthNames = ['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];
const num = (v) => numbers.format(v || 0);
const date = (v) => v ? dates.format(new Date(v)) : '—';
const money = (v) => num(v) + ' تومان';
const name = (s) => [s.profile.first,s.profile.last].filter(Boolean).join(' ') || 'نماینده';
const methodName = { cash:'نقدی', credit:'اعتباری', wallet:'کیف پول' };
const stageName = { profile:'تکمیل مشخصات', documents:'ارسال مدارک', contract:'در انتظار قرارداد', active:'فعال' };
const nav = [
  ['میز کار', [['dashboard','dashboard','داشبورد'], ['store','store','ویترین فروش'], ['grants','users','اعطای اعتبار و فروش'], ['credit','card','کیف پول اعتباری'], ['reports','chart','مرکز گزارش‌ها']]],
  ['نمایندگی', [['wallet','wallet','کیف پول پاداش'], ['referrals','link','تولید کد معرفی'], ['club','trophy','باشگاه نمایندگان'], ['invoices','receipt','فاکتورها و پیش‌فاکتورها']]],
];
const mobileLinks = [
  ['dashboard','dashboard','خانه',['dashboard']], ['store','store','ویترین',['store','invoices']],
  ['grants','users','شبکه',['grants','referrals','club','profile']], ['credit','card','مالی',['credit','wallet']],
  ['reports','chart','گزارش‌ها',['reports']],
];
const titles = Object.fromEntries([...nav.flatMap(([,items]) => items.map(([route,,title]) => [route,title])),
  ['notifications','اعلان‌ها'], ['tickets','تیکت پشتیبانی'], ['onboarding','عضویت در شبکه نمایندگان'], ['profile','پروفایل نمایندگی'],
  ['splash','ورود به شبکه نمایندگان'], ['welcome','ورود به شبکه نمایندگان'], ['operations','پنل تیم فروش'], ['allocated','اعتبار تخصیص‌یافته']]);
const app = document.querySelector('#app');
const dialog = document.querySelector('#modal');
let state;
let mobileMenu = false;
let chartRange = '6';
let reportTab = 'overview';
let reportPeriod = 0;
let invoiceTab = 'final';
let query = '';
let category = '';
let toastTimer;
let splashTimer;
const mapSelections = {};
const mapEntries = {};
const saleMethod = { cash:'نقدی آزمایشی', wallet:'کیف پول پاداش' };
const route = () => {
  const page = location.hash.slice(1).split('?')[0];
  return !page || page === 'welcome' ? 'splash' : Object.hasOwn(titles, page) ? page : 'dashboard';
};
const tile = (key, tone = '') => '<span class="tile-icon ' + (tone ? 'tone-' + tone : '') + '">' + icon(key) + '</span>';
const link = (to, label, cls = 'secondary', key = '') => '<a class="' + cls + '" href="#' + to + '">' + (key ? icon(key) : '') + label + '</a>';
const button = (action, label, cls = 'secondary', key = '', value = '') => '<button type="button" class="' + cls + '" data-action="' + action + '" data-value="' + esc(value) + '">' + (key ? icon(key) : '') + label + '</button>';
const panelHead = (title, sub = '', end = '') => '<div class="panel-head"><div><h2>' + title + '</h2>' + (sub ? '<p>' + sub + '</p>' : '') + '</div>' + end + '</div>';
const intro = (title, sub, end = '') => '<header class="intro"><div><h1>' + title + '</h1><p>' + sub + '</p></div>' + end + '</header>';
const pill = (text, tone = '') => '<span class="pill ' + tone + '">' + text + '</span>';
const info = (text) => '<div class="info">' + text + '</div>';
const empty = (text, key = 'document') => '<div class="empty">' + icon(key) + esc(text) + '</div>';
const field = (label, key, attrs = '', val = '') => '<label class="field">' + label + '<input name="' + key + '" ' + attrs + ' value="' + esc(val) + '"></label>';
const selectField = (label, key, options) => '<label class="field">' + label + '<select required name="' + key + '">' + options + '</select></label>';
const option = (value, label, selected = false) => '<option value="' + esc(value) + '"' + (selected ? ' selected' : '') + '>' + esc(label) + '</option>';
const submit = (text) => '<div class="form-actions"><button class="primary" type="submit">' + text + '</button><span class="error" role="alert"></span></div>';
const form = (action, body, text) => '<form data-form="' + action + '">' + body + submit(text) + '</form>';
const table = (heads, rows, blank) => rows.length ? '<div class="table-scroll"><table><thead><tr>' + heads.map(h => '<th scope="col">' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(row => '<tr>' + row.map(cell => '<td>' + cell + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>' : empty(blank);
const tagId = (id) => '<span class="ltr">' + esc(id) + '</span>';
const ssum = (list) => list.reduce((sum,item) => sum + item.total, 0);
const nonread = () => state.notifications.filter(n => !n.read).length;

function locationFields(province = '', city = '', listId = 'cities-list') {
  return '<label class="field">استان<select required name="province" aria-label="استان">' + option('','انتخاب استان') +
    provinceList.map(p => option(p,p,p === province)).join('') + '</select></label>' +
    '<label class="field">شهر<input name="city" required maxlength="100" list="' + listId + '" value="' + esc(city) + '" placeholder="نام شهر"></label>' +
    '<datalist id="' + listId + '">' + provinceCities(province).map(c => option(c,c)).join('') + '</datalist>';
}
const placeText = item => [item.city,item.province].filter((value,i,all) => value && all.indexOf(value) === i).join('، ') || 'موقعیت ثبت نشده';
const demoLocations = {
  profile: [
    { id:'sample-r1', name:'الکترونیک سپاهان', province:'اصفهان', city:'اصفهان', kind:'referral', count:12, total:76500000, sample:true },
    { id:'sample-r2', name:'پرداخت گستر خراسان', province:'خراسان رضوی', city:'مشهد', kind:'referral', count:8, total:43200000, sample:true },
    { id:'sample-r3', name:'آذر تراکنش', province:'آذربایجان شرقی', city:'تبریز', kind:'referral', count:5, total:28500000, sample:true },
    { id:'sample-r4', name:'تجارت الکترونیک پارسه', province:'فارس', city:'شیراز', kind:'referral', count:3, total:17400000, sample:true },
  ],
  grants: [
    { id:'sample-g1', name:'بازاریاب نمونه شیراز', province:'فارس', city:'شیراز', kind:'marketer', count:5, total:32250000, sample:true },
    { id:'sample-g2', name:'بازاریاب نمونه رشت', province:'گیلان', city:'رشت', kind:'marketer', count:7, total:68950000, sample:true },
    { id:'sample-g3', name:'پذیرنده نمونه کرمان', province:'کرمان', city:'کرمان', kind:'recipient', count:2, total:19700000, sample:true },
  ],
};
const placeTypes = { own:'موقعیت شما', referral:'نماینده معرفی‌شده', marketer:'بازاریاب', recipient:'پذیرنده' };
function mapDetail(p) {
  if (!p) return '<p class="hint">موقعیتی برای نمایش ثبت نشده است.</p>';
  const type = placeTypes[p.kind] + (p.sample ? ' · نمونه' : '');
  const quantity = p.kind === 'referral' || p.kind === 'own' ? 'تعداد خرید' : 'کالای واگذارشده';
  return '<div class="map-detail-head"><strong>' + esc(p.name) + '</strong>' + pill(type,p.kind === 'own' ? 'green' : '') + '</div>' +
    '<p class="hint">' + esc(placeText(p)) + (p.point && !p.point.exact ? ' · نشانگر در مرکز استان' : '') + '</p>' +
    '<dl class="map-facts"><div><dt>' + quantity + '</dt><dd>' + num(p.count) + '</dd></div><div><dt>مبلغ کل</dt><dd>' + money(p.total) + '</dd></div>' +
    (p.mobile ? '<div><dt>موبایل</dt><dd>' + tagId(p.mobile) + '</dd></div>' : '') + '</dl>';
}
function networkMap(scope, title, source) {
  const overlap = new Map();
  const list = source.map(p => {
    const point = mapPoint(p.province,p.city);
    if (!point) return { ...p, point:null };
    const key = Math.round(point.x / 3) + ',' + Math.round(point.y / 3);
    const layer = overlap.get(key) || 0;
    overlap.set(key, layer + 1);
    if (!layer) return { ...p, point };
    const direction = layer * 2.4;
    const spread = 4.1 + Math.floor(layer / 5) * 2;
    return { ...p, point:{ ...point, x:point.x + spread * Math.cos(direction), y:point.y + spread * Math.sin(direction) } };
  });
  const selected = list.find(p => p.id === mapSelections[scope]) || list[0];
  mapSelections[scope] = selected?.id;
  mapEntries[scope] = list;
  const markers = list.filter(p => p.point).map(p =>
    '<button type="button" class="map-pin place-' + p.kind + '" style="left:' + p.point.x + '%;top:' + p.point.y + '%" data-action="map-point" data-value="' + esc(p.id) +
    '" aria-pressed="' + (p === selected) + '" aria-label="' + esc(p.name + '، ' + placeText(p) + '، ' + num(p.count)) + '"><span>' + (p.kind === 'own' ? icon('pin') : num(p.count)) + '</span></button>').join('');
  const entries = list.map(p =>
    '<button type="button" class="map-row" data-action="map-point" data-value="' + esc(p.id) + '" aria-pressed="' + (p === selected) + '">' +
    '<span class="map-swatch place-' + p.kind + '"></span><span class="map-row-text"><b>' + esc(p.name) + '</b><small>' + esc(placeText(p)) + (p.sample ? ' · نمونه' : '') + '</small></span><strong>' + num(p.count) + '</strong></button>').join('');
  const kinds = [...new Set(list.map(p => p.kind))];
  return '<section class="panel map-panel" data-map="' + scope + '">' + panelHead(title,'برای مشاهده جزئیات، یک نشانگر یا نام را انتخاب کنید.',tile('pin','green')) +
    '<div class="map-grid"><div class="map-figure"><div class="map-scene"><img src="./assets/iran-provinces.svg" alt="نقشه استان‌های ایران" width="600" height="500">' +
    '<span class="water-label water-north">دریای خزر</span><span class="water-label water-south">خلیج فارس</span>' + markers + '</div><div class="map-legend">' +
    kinds.map(k => '<span><i class="map-swatch place-' + k + '"></i>' + placeTypes[k] + '</span>').join('') +
    '</div></div><div class="map-side"><div class="map-detail" aria-live="polite">' + mapDetail(selected) + '</div><div class="map-list">' +
    (entries || empty('موقعیت نماینده یا ذی‌نفع پس از ثبت اطلاعات نمایش داده می‌شود.','pin')) + '</div></div></div>' +
    '<p class="map-source hint">موقعیت‌ها در سطح شهر یا مرکز استان‌اند. داده مرزها از <a href="https://www.geoboundaries.org/" target="_blank" rel="noopener">geoBoundaries</a> و <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> با <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener">ODbL 1.0</a>.</p></section>';
}
function referralPoints() {
  const own = state.profile.city ? [{ id:'own', name:state.profile.company || name(state), kind:'own', count:state.orders.length, total:ssum(state.orders), ...state.profile }] : [];
  const records = state.referrals.map(r => ({ ...r, kind:'referral', count:r.orders }));
  return [...own,...(state.demo && !records.length ? demoLocations.profile : records)];
}
function grantPoints() {
  const people = new Map();
  for (const grant of state.grants) {
    const key = grant.mobile + '|' + grant.type;
    const first = people.get(key);
    if (first) { first.count += grant.qty; first.total += grant.total; }
    else people.set(key,{ ...grant, kind:grant.type === 'بازاریاب' ? 'marketer' : 'recipient', count:grant.qty });
  }
  return state.demo && !people.size ? demoLocations.grants : [...people.values()];
}

function shell(page, html) {
  const badge = nonread();
  const fullName = name(state);
  const initials = (state.profile.first?.[0] || 'ن') + (state.profile.last?.[0] || '');
  const navHtml = nav.map(([group, items]) => '<div class="nav-label">' + group + '</div>' + items.map(([key,glyph,title]) =>
    '<a href="#' + key + '" class="nav-link ' + (key === page ? 'active' : '') + '"' + (key === page ? ' aria-current="page"' : '') + '>' + icon(glyph) + '<span>' + title + '</span></a>'
  ).join('')).join('');
  const mobile = mobileLinks.map(([to,glyph,title,pages]) =>
    '<a href="#' + to + '"' + (pages.includes(page) ? ' aria-current="true"' : '') + '>' + icon(glyph) + title + '</a>'
  ).join('');
  return '<aside class="sidebar ' + (mobileMenu ? 'open' : '') + '"><a href="#dashboard" class="brand"><img src="./assets/tosan-logo.svg" alt="" width="43" height="43"><span><b>توسن تکنو</b><small>شبکه نمایندگان فروش</small></span></a>' +
    '<nav class="navigation" aria-label="منوی نمایندگی">' + navHtml + '</nav><div class="side-foot"><a class="side-help" href="#tickets"><span>' + icon('help') + '</span><span><b>پشتیبانی فروش</b><small>ثبت و پیگیری تیکت</small></span>' + icon('left') + '</a></div></aside>' +
    '<button type="button" aria-label="بستن منو" class="shade ' + (mobileMenu ? 'open' : '') + '" data-action="menu"></button>' +
    '<header class="topbar"><div class="breadcrumb"><button type="button" class="icon-btn menu-toggle" data-action="menu" aria-label="باز کردن منو" aria-expanded="' + mobileMenu + '">' + icon('menu') + '</button>' + icon('home') + '<span>پنل نمایندگان</span>' + icon('left') + '<strong>' + titles[page] + '</strong></div>' +
    '<div class="top-actions"><span class="demo-label"><i></i> محیط آزمایشی</span><a class="icon-btn" href="#notifications" aria-label="اعلان‌ها' + (badge ? '، ' + num(badge) + ' خوانده‌نشده' : '') + '">' + icon('bell') + (badge ? '<i class="dot"></i>' : '') + '</a>' +
    '<a href="#profile" aria-label="پروفایل نمایندگی" class="profile-button"><span class="avatar">' + esc(initials) + '</span><span class="profile-copy"><b>' + esc(fullName) + '</b><small>' + (state.stage === 'active' ? 'نماینده فروش' : 'در حال عضویت') + '</small></span>' + icon('down') + '</a></div></header>' +
    '<main class="main" id="main">' + html + '</main><nav class="mobile-links" aria-label="ناوبری اصلی">' + mobile + '</nav>';
}
function metric(title, value, unit, key, tone, foot, footIcon, url) {
  return '<a href="#' + url + '" class="metric"><div class="metric-top">' + tile(key, tone) + '<span>' + title + '</span></div><strong>' + num(value) + '<small>' + unit + '</small></strong><div class="metric-foot">' + (footIcon ? icon(footIcon) : '') + foot + '</div></a>';
}
const levels = [
  { title:'برنزی', points:0, tone:'rose' }, { title:'نقره‌ای', points:1000, tone:'blue' },
  { title:'طلایی', points:2000, tone:'gold' }, { title:'پلاتینیوم', points:4000, tone:'' },
];
const levelIndex = () => levels.findLastIndex(l => state.points >= l.points);
function recentOrders(orders = state.orders) {
  return table(['شماره سفارش','محصول','تاریخ ثبت','مبلغ','روش پرداخت'], orders.map(o => [
    button('order-detail',tagId(o.id),'text-button','',o.id), esc(o.name), date(o.date), money(o.total), pill(methodName[o.method], o.method === 'cash' ? 'green' : ''),
  ]), 'هنوز سفارشی ثبت نشده است.');
}
function chartData(range, orders) {
  const count = Number(range);
  const calendar = new Intl.DateTimeFormat('en-u-ca-persian', { year:'numeric', month:'numeric' });
  const calendarParts = d => {
    const parts = calendar.formatToParts(d);
    return ['year','month'].map(type => Number(parts.find(p => p.type === type).value));
  };
  const [year,month] = calendarParts(new Date());
  const slots = Array.from({ length:count }, (_,i) => {
    const absolute = (year * 12 + month - 1) - count + i + 1;
    const slot = absolute % 12;
    return { label:monthNames[slot], key:Math.floor(absolute / 12) + '/' + (slot + 1), value:0 };
  });
  for (const order of orders) {
    const key = calendarParts(new Date(order.date)).join('/');
    const slot = slots.find(s => s.key === key);
    if (slot) slot.value += order.total / 1000000;
  }
  return slots;
}
function chartPanel(orders = state.orders) {
  const points = chartData(chartRange,orders);
  const max = Math.max(20, Math.ceil(Math.max(...points.map(p => p.value)) / 20) * 20);
  const x = (i) => 55 + i * (496 / (points.length - 1));
  const y = (v) => 145 - v / max * 126;
  let curve = 'M ' + x(0) + ' ' + y(points[0].value);
  for (let i = 1; i < points.length; i++) {
    const mid = (x(i) + x(i - 1)) / 2;
    curve += ' C ' + mid + ' ' + y(points[i - 1].value) + ' ' + mid + ' ' + y(points[i].value) + ' ' + x(i) + ' ' + y(points[i].value);
  }
  const lines = Array.from({ length:5 }, (_,i) => {
    const py = y(max * i / 4);
    return '<line x1="48" x2="564" y1="' + py + '" y2="' + py + '" stroke="#e7edf0" stroke-dasharray="4 4"/><text x="34" y="' + (py + 4) + '" text-anchor="end">' + num(max * i / 4) + '</text>';
  }).join('');
  const marks = points.map((p,i) => '<circle cx="' + x(i) + '" cy="' + y(p.value) + '" r="4" fill="white" stroke="#168b9b" stroke-width="2"><title>' + p.label + '، ' + money(Math.round(p.value * 1000000)) + '</title></circle><text x="' + x(i) + '" y="169" text-anchor="middle">' + p.label + '</text>').join('');
  const select = '<select id="chart-range" aria-label="بازه نمودار">' + option('6','۶ ماه اخیر',chartRange === '6') + option('3','۳ ماه اخیر',chartRange === '3') + '</select>';
  return '<section class="panel">' + panelHead('روند خرید نمایندگی','مجموع خرید ماهانه به میلیون تومان', select) +
    '<div class="chart"><svg viewBox="0 0 573 177" role="img" aria-label="نمودار خرید ماهانه" dir="ltr"><defs><linearGradient id="chart-fill" x2="0" y2="1"><stop stop-color="#71c9cc" stop-opacity=".29"/><stop offset="1" stop-color="#8bcfd2" stop-opacity=".025"/></linearGradient></defs>' + lines +
    '<path d="' + curve + ' L ' + x(points.length - 1) + ' 145 H ' + x(0) + ' Z" fill="url(#chart-fill)"/><path d="' + curve + '" fill="none" stroke="#168b9b" stroke-width="3"/>' + marks + '</svg></div><div class="chart-legend"><i></i> مبلغ خرید</div></section>';
}
const signupLink = browserDemo ? '?demo=signup#onboarding' : '#onboarding';
const demoHomeLink = browserDemo ? './#dashboard' : '#dashboard';
function dashboard() {
  const active = state.stage === 'active';
  const next = state.stage === 'contract' ? 'allocated' : 'onboarding';
  const title = active ? 'سلام، ' + esc(name(state)) : 'به شبکه نمایندگان خوش آمدید';
  const subtitle = active ? esc(state.profile.company || 'حساب نمایندگی') : 'وضعیت درخواست عضویت و مرحله بعدی شما';
  const datePill = '<div class="home-meta">' + (state.demo ? '<span class="demo-label"><i></i> حساب نمونه</span>' : '') +
    '<span class="date-pill">' + icon('calendar') + today.format(new Date()) + '</span></div>';
  const featured = state.products.find(p => p.model === 'TECHNO P3');
  const focus = active ? (state.spent ? ['credit','card','تسویه اعتبار',money(state.spent) + ' مانده بدهی'] :
    ['store','bag','ثبت سفارش','مشاهده کارت‌خوان‌ها']) : [next,'document',state.stage === 'contract' ? 'دریافت و امضای قرارداد' : 'تکمیل عضویت',stageName[state.stage]];
  const actions = [
    focus,
    ['grants','users','ثبت فروش و واگذاری','اعتبار بازاریاب‌ها و پذیرندگان'],
    ['referrals','link','تولید کد معرفی',state.code ? 'مشاهده و اشتراک لینک دعوت' : 'ساخت لینک دعوت نمایندگان'],
  ];
  return '<div class="dashboard-home">' + intro(title,subtitle,datePill) +
    '<section class="hero dealer-hero"><div class="hero-visual" aria-hidden="true"><div class="hero-device"><img src="' + featured.image +
    '" alt="" width="600" height="600"></div><span class="hero-model" dir="ltr">' + esc(featured.model) + '</span></div><div class="hero-content">' +
    '<h2>' + (active ? 'خرید کارت‌خوان<br>برای نمایندگی' : 'عضویت در شبکه<br>فروش توسن تکنو') + '</h2><p>' +
    (active ? 'خرید نقدی و اعتباری از ویترین توسن تکنو' : 'مرحله بعدی درخواست نمایندگی را تکمیل کنید.') + '</p>' +
    link(active ? 'store' : next,active ? 'مشاهده ویترین فروش' : 'ادامه عضویت','hero-button','arrow') +
    (state.demo ? '<a href="' + signupLink + '" class="hero-join">آزمایش ثبت‌نام</a>' : '') + '</div></section>' +
    '<div class="metrics home-metrics">' +
    metric('اعتبار قابل خرید', active ? Math.max(0,state.credit - state.spent) : 0, 'تومان','card','', 'سقف اعتبار ' + money(state.credit),'','credit') +
    metric('کیف پول پاداش',state.wallet,'تومان','wallet','green','سطح ' + levels[levelIndex()].title + ' باشگاه','','wallet') +
    metric('سفارش‌های ثبت‌شده',state.orders.length,'سفارش','bag','blue', 'مجموع خرید ' + money(ssum(state.orders)),'','reports') + '</div>' +
    '<div class="dashboard-grid home-grid">' + chartPanel() + '<section class="panel home-actions">' + panelHead('کارهای نمایندگی') + '<div class="quick-list">' +
    actions.map(([to,key,label,detail]) => '<a href="#' + to + '" class="quick">' + tile(key) + '<span><b>' + label + '</b><small>' + detail + '</small></span>' + icon('left') + '</a>').join('') +
    '</div></section></div><section class="panel home-orders">' + panelHead('سفارش‌های اخیر','',button('report-tab','همه سفارش‌ها','text-button','arrow','purchases')) +
    recentOrders(state.orders.slice(0,4)) + '</section></div>';
}
const productCategories = [['','همه مدل‌ها'],['اندرویدی','اندرویدی'],['سیار','سیار']];
const searchText = value => String(value).toLocaleLowerCase().replace(/[۰-۹٠-٩]/g,c => String(c.charCodeAt(0) & 15)).replace(/[\s‌-]+/g,'');
function filteredProducts() {
  const term = searchText(query);
  return state.products.filter(p => (!category || p.category === category) && searchText(p.name + ' ' + p.category + ' ' + p.detail).includes(term));
}
function categoryControls() {
  return productCategories.map(([id,label]) => '<button type="button" class="category-tab" aria-pressed="' + (category === id) + '" data-action="store-category" data-value="' + id + '">' + label + '</button>').join('');
}
function storeView() {
  return '<div class="store-page">' + intro('ویترین کارت‌خوان','مدل‌های منتخب از فروشگاه رسمی توسن تکنو',link('credit','کیف پول اعتباری','secondary','card')) +
    (state.stage === 'active' ? '' : '<div class="toolbar">' + info('برای ثبت سفارش، فرایند عضویت و قرارداد را تکمیل کنید.') + '</div>') +
    '<div class="store-toolbar"><nav class="category-controls" aria-label="نوع کارت‌خوان">' + categoryControls() +
    '</nav><label class="store-search">' + icon('search') + '<input id="product-query" type="search" aria-label="جست‌وجوی محصولات" placeholder="جست‌وجوی مدل…" value="' + esc(query) + '"></label></div>' +
    '<div class="store-caption"><p id="store-count" aria-live="polite">' + num(filteredProducts().length) + ' مدل</p><p>قیمت‌ها و موجودی آزمایشی‌اند</p></div>' +
    '<div class="product-grid" id="product-grid">' + storeItems(filteredProducts()) + '</div></div>';
}
function storeItems(items) {
  return items.length ? items.map(p => '<article class="panel product-card"><div class="product-art"><img src="' + p.image + '" width="600" height="600" alt="' + esc(p.name) +
    '"></div><div class="product-content"><p class="product-category">کارت‌خوان ' + esc(p.category) + '</p><h2 dir="ltr">' + esc(p.model) + '</h2>' +
    '<p class="product-detail">' + esc(p.detail) + '</p><div class="product-bottom"><div class="product-price">' + money(p.price) + '</div>' +
    button('product','جزئیات و خرید','secondary','arrow',p.id) + '</div></div></article>').join('') :
    empty('محصولی با این مشخصات پیدا نشد.','bag');
}
function profileView() {
  return intro('پروفایل نمایندگی','اطلاعات حساب و پراکندگی شبکه معرفی‌شده شما در ایران.') +
    '<div class="profile-summary"><div class="profile-identity"><span class="avatar">' + esc((state.profile.first?.[0] || 'ن') + (state.profile.last?.[0] || '')) +
    '</span><div><h2>' + esc(name(state)) + '</h2><p>' + esc(state.profile.company || 'حساب نمایندگی') + ' · ' + esc(placeText(state.profile)) + '</p></div></div>' +
    '<div class="form-actions">' + pill(stageName[state.stage],state.stage === 'active' ? 'green' : 'gold') +
    link(state.stage === 'active' ? 'dashboard' : 'onboarding',state.stage === 'active' ? 'ورود به داشبورد' : 'تکمیل عضویت','primary','arrow') + '</div></div>' +
    (state.stage === 'active' && !state.demo && !state.orders.length ?
      '<section class="panel activation-panel">' + tile('check','green') + '<div><h2>نمایندگی فعال شد</h2><p>می‌توانید اولین سفارش خود را ثبت کنید.</p></div>' +
        link('store','ثبت اولین سفارش','primary','arrow') + '</section>' : '') +
    networkMap('profile','نقشه ایران و نمایندگان معرفی‌شده',referralPoints()) +
    '<div class="grid2 profile-lower"><section class="panel">' + panelHead('مشخصات نماینده') +
    table(['عنوان','مشخصات'], [['نماینده',esc(name(state))],['شرکت',esc(state.profile.company || '—')],['استان و شهر',esc(placeText(state.profile))],['آدرس',esc(state.profile.address || '—')],['تلفن ثابت',esc(state.profile.phone || '—')],['موبایل',esc(state.profile.mobile || '—')]],'') +
    '</section><section class="panel stack">' + panelHead('عضویت در شبکه') +
    (state.demo ? '<p>این حساب برای مشاهده امکانات فعال است. می‌توانید ثبت‌نام یک نمایندگی را هم از ابتدا آزمایش کنید.</p>' + '<a href="' + signupLink + '" class="secondary">' + icon('arrow') + 'آزمایش ثبت‌نام</a>' :
      '<p>وضعیت فعلی حساب شما «' + stageName[state.stage] + '» است.</p>' + link(state.stage === 'active' || state.stage === 'contract' ? 'credit' : 'onboarding','مشاهده اعتبار و قرارداد','secondary','arrow')) + '</section></div>';
}
const membershipSteps = [
  ['مشخصات نماینده','نام، شرکت، تماس و کد معرف'],
  ['اعتبارسنجی و مدارک','ارسال مدارک نمونه'],
  ['اعتبار تخصیص‌یافته','مشاهده سقف خرید اعتباری'],
  ['قرارداد و امضا','بررسی و ثبت امضای قرارداد'],
  ['فعال‌سازی نمایندگی','پروفایل و اولین خرید'],
];
function stepper(current) {
  return '<aside class="membership-progress"><div class="membership-progress-title"><strong>مراحل عضویت</strong><small>مرحله ' +
    num(current + 1) + ' از ' + num(membershipSteps.length) + '</small></div><ol class="step-list" aria-label="مراحل عضویت">' +
    membershipSteps.map(([stage,detail],i) =>
      '<li class="' + (i === current ? 'current' : i < current ? 'done' : '') + '"' + (i === current ? ' aria-current="step"' : '') +
      '><span class="step-number">' + (i < current ? icon('check') : num(i + 1)) + '</span><div><b>' + stage +
      '</b><small>' + detail + '</small></div></li>').join('') + '</ol></aside>';
}
const fieldGroup = (legend, contents) => '<fieldset class="flow-fields"><legend>' + legend + '</legend><div class="field-grid">' + contents + '</div></fieldset>';
function documentField(label,key) {
  return '<label class="field document-field"><span class="document-icon">' + icon('document') + '</span><span class="document-body"><b>' + label +
    '</b><input name="' + key + '" type="file" required accept="application/pdf,image/png,image/jpeg"></span></label>';
}
function onboarding() {
  if (state.stage === 'contract') return creditView();
  if (!state.demo && state.stage === 'active') return profileView();
  if (state.stage === 'documents') return intro('اعتبارسنجی و مدارک','مدارک نمایندگی را برای تخصیص اعتبار بارگذاری کنید.') +
    '<section class="panel flow-panel">' + panelHead('مدارک موردنیاز','PDF، PNG یا JPG، حداکثر ۳ مگابایت برای هر فایل') +
    form('documents','<div class="document-fields">' + documentField('مدرک هویتی','identity') + documentField('جواز یا آگهی ثبت شرکت','license') +
      '</div><p class="hint">در نسخه آزمایشی، لطفاً فایل نمونه انتخاب کنید.</p>','ارسال مدارک و مشاهده اعتبار') + '</section>';
  const referral = new URLSearchParams(location.hash.split('?')[1] || '').get('ref') || '';
  const incoming = state.demo && state.code;
  return intro('اطلاعات و کد معرف','مشخصات نماینده و شرکت را برای اعتبارسنجی وارد کنید.') +
    '<section class="panel flow-panel">' +
    info(incoming ? 'برای حفظ حساب فعلی، ثبت‌نام را در یک نشست دیگر آغاز کنید.' : 'در این نسخه از مشخصات و مدارک نمونه استفاده کنید.') +
    form('signup',
      fieldGroup('نماینده و شرکت',
        field('نام','first','required autocomplete="given-name"') + field('نام خانوادگی','last','required autocomplete="family-name"') +
        field('نام شرکت','company','required autocomplete="organization"') +
        field('کد معرف (اختیاری)','referral','dir="ltr" placeholder="TT-XXXXXX"',referral)) +
      fieldGroup('تماس و نشانی',locationFields() +
        field('شماره تماس ثابت','phone','type="tel" dir="ltr" required placeholder="02112345678"') +
        field('شماره موبایل','mobile','type="tel" dir="ltr" required autocomplete="tel" placeholder="09121234567"') +
        '<label class="field span-2">آدرس<textarea name="address" required autocomplete="street-address"></textarea></label>'),
      'اعتبارسنجی و ادامه') + '</section>';
}
function allocatedView() {
  if (state.stage !== 'contract') return state.stage === 'active' ? creditView() : onboarding();
  return intro('اعتبار تخصیص‌یافته','اعتبارسنجی آزمایشی کامل شد و سقف اعتبار خرید شما مشخص است.') +
    '<section class="panel flow-panel allocated-card">' + tile('card') + '<h2>سقف اعتبار خرید محصولات توسن تکنو</h2><div class="allocated-number">' +
    money(state.credit) + '</div>' + pill('فعال‌سازی پس از امضای قرارداد','gold') +
    link('credit','دریافت قرارداد و ثبت امضا','primary','arrow') + '</section>';
}
function settlementsTable(rows = state.settlements) {
  return table(['شماره رسید','تاریخ','روش تسویه','مبلغ تسویه','مانده پس از تسویه','رسید'],rows.map(r => [tagId(r.id),date(r.date),
    saleMethod[r.method],money(r.total),money(r.balance),button('settlement-download','دریافت رسید','text-button','download',r.id)]),'هنوز تسویه‌ای ثبت نشده است.');
}
function contractPanel(contract) {
  return '<section class="panel flow-panel stack">' + panelHead('قرارداد نمایندگی فروش','قرارداد الکترونیکی آزمایشی',button('contract-download','دریافت قرارداد','secondary','download')) +
    '<div class="contract-paper"><b>طرف قرارداد</b><p>' + esc(name(state)) + ' · ' + esc(state.profile.company) + '</p><ol><li>اعتبار تخصیص‌یافته فقط در ویترین توسن تکنو و برای محصولات واجد شرایط مصرف می‌شود.</li><li>شرایط و مبالغ هر طرح فروش پیش از تأیید سفارش نمایش داده می‌شود.</li><li>امتیاز و پاداش طبق شرایط هر طرح محاسبه و در پنل ثبت می‌شود.</li></ol></div>' +
    (state.documents.length ? '<div class="form-actions contract-docs"><span class="hint">مدارک ثبت‌شده</span>' + state.documents.map(d => pill(esc(d.label) + ' · ' + esc(d.name),'gray')).join('') + '</div>' : '') +
    (contract.signed ? '<p class="hint">امضاکننده ' + esc(contract.signer) + ' · ' + date(contract.signed) + '</p>' :
      form('sign',field('نام و نام خانوادگی امضاکننده','name','required',name(state)) + '<label class="check confirm-check"><input type="checkbox" name="accept" required>شرایط قرارداد آزمایشی را می‌پذیرم.</label>','ثبت امضای الکترونیکی و ورود به پروفایل')) + '</section>';
}
function creditView() {
  const { contract } = state;
  if (state.stage !== 'active') {
    if (!contract) return onboarding();
    return intro('دریافت و امضای قرارداد','متن قرارداد را بررسی کنید و برای فعال شدن اعتبار، امضا را ثبت کنید.') +
      '<div class="contract-meta"><div><span>شماره قرارداد</span><strong>' + tagId(contract.id) + '</strong></div><div><span>سقف اعتبار خرید</span><strong>' +
      money(state.credit) + '</strong></div>' + pill('در انتظار امضا','gold') + '</div>' + contractPanel(contract);
  }
  return intro('کیف پول اعتباری','سقف خرید، مانده بدهی و سوابق تسویه نمایندگی.') +
    '<div class="grid2"><section class="panel stack">' + panelHead('اعتبار خرید محصولات', 'ویژه خرید محصولات واجد شرایط توسن تکنو',pill('فعال','green')) +
    '<div class="credit-values"><div><span>اعتبار تخصیص‌یافته</span><strong>' + money(state.credit) + '</strong></div><div><span>مانده بدهی اعتباری</span><strong>' + money(state.spent) +
    '</strong></div><div><span>اعتبار قابل استفاده</span><strong class="positive">' + money(state.credit - state.spent) + '</strong></div></div>' +
    '<div class="progress-track"><span style="width:' + (state.credit ? Math.min(100,state.spent / state.credit * 100) : 0) + '%"></span></div>' +
    '<div class="form-actions"><button type="button" class="primary" data-action="settle-dialog"' + (state.spent ? '' : ' disabled') + '>' + icon('card') +
    'تسویه اعتبار</button>' + link('store','خرید از ویترین','secondary','bag') + '</div>' + (state.spent ? '' : '<p class="hint">مانده بدهی قابل تسویه صفر است.</p>') + '</section>' +
    '<section class="panel stack">' + panelHead('وضعیت قرارداد') +
    (contract ? '<p>شماره قرارداد ' + tagId(contract.id) + '</p><p class="hint">تاریخ تولید ' + date(contract.date) + '</p>' + pill('امضا ثبت شده','green') : '') + '</section></div>' +
    '<section class="panel credit-history">' + panelHead('سوابق تسویه اعتبار','مبالغ پرداخت‌شده و مانده بعد از هر تسویه') + settlementsTable() + '</section>' +
    (contract ? contractPanel(contract) : '');
}
function walletView() {
  let draft;
  try { draft = JSON.parse(localStorage.getItem('tosan-transfer-draft')); } catch { /* Optional draft */ }
  return intro('کیف پول پاداش','موجودی پاداش‌ها، خرید از محل کیف پول و انتقال درون شبکه.') +
    '<div class="grid2"><section class="panel stack">' + panelHead('موجودی قابل استفاده','',tile('wallet','green')) + '<div class="big-number">' + money(state.wallet) + '</div>' +
    '<div class="form-actions">' + link('store','خرید با کیف پول','primary','bag') + button('transfer-dialog','انتقال به نماینده','secondary','transfer') + '</div></section>' +
    '<section class="panel stack">' + panelHead('انتقال در شبکه','با کد معرف نماینده مقصد انتقال را ثبت کنید.') +
    info('پیش‌نویس انتقال روی همین دستگاه ذخیره می‌شود. برای نهایی کردن انتقال، آن را در حالت آنلاین تأیید کنید.') +
    (draft ? button('transfer-dialog','باز کردن پیش‌نویس','secondary','pen') : '') + '</section></div>' +
    '<section class="panel">' + panelHead('گردش کیف پول') + walletTable() + '</section>';
}
function grantsView() {
  const available = state.availableForGrant;
  return intro('اعطای اعتبار به ذی‌نفعان','از محل کالاهای خریداری‌شده به بازاریاب یا پذیرنده فروش اعتباری ثبت کنید.', available.length ? button('grant-form','اعطای اعتبار جدید','primary','plus') : '') +
    networkMap('grants','نقشه بازاریاب‌ها و پذیرندگان',grantPoints()) +
    '<div class="grid2 grants-lower"><section class="panel stack">' + panelHead('اعطای اعتبار جدید') +
    (available.length ? form('grant','<div class="field-grid">' + selectField('نوع ذی‌نفع','type',option('بازاریاب','بازاریاب') + option('پذیرنده','پذیرنده')) +
      field('نام ذی‌نفع','name','required') + field('شماره موبایل','mobile','type="tel" dir="ltr" required placeholder="09121234567"') + field('تعداد','qty','type="number" min="1" required','1') + locationFields() +
      '</div>' + selectField('محصول','product',available.map(p => option(p.id,p.name + ' · ' + num(p.available) + ' واحد موجود')).join('')),'ثبت اعطای اعتبار') :
      empty('برای اعطای اعتبار ابتدا از ویترین محصول تهیه کنید.','bag') + link('store','رفتن به ویترین','primary','arrow')) + '</section>' +
    '<section class="panel">' + panelHead('موجودی قابل تخصیص','تعداد کالاهای خریداری‌شده‌ای که هنوز واگذار نشده‌اند') +
    table(['محصول','تعداد باقی‌مانده'],available.map(p => [esc(p.name),num(p.available)]),'موجودی قابل تخصیص وجود ندارد.') + '</section></div>' +
    '<section class="panel">' + panelHead('واگذاری‌های ثبت‌شده') + grantsTable() + '</section>';
}
function grantsTable(rows = state.grants, edit = true) {
  const heads = ['شناسه','نوع ذی‌نفع','نام ذی‌نفع','شهر و استان','محصول','تعداد','مبلغ','تاریخ'];
  if (edit) heads.push('موقعیت');
  return table(heads,rows.map(g => [
    tagId(g.id),esc(g.type),esc(g.name),esc(placeText(g)),esc(g.item),num(g.qty),money(g.total),date(g.date),
    ...(edit ? [button('grant-location-dialog',g.province ? 'ویرایش موقعیت' : 'ثبت موقعیت','text-button','pin',g.id)] : []),
  ]),'هنوز واگذاری اعتباری ثبت نشده است.');
}
function clubView() {
  const idx = levelIndex();
  const level = levels[idx];
  const next = levels[idx + 1];
  const progress = next ? Math.round((state.points - level.points) / (next.points - level.points) * 100) : 100;
  return intro('باشگاه نمایندگان','با هر خرید امتیاز بگیرید و پیشرفت خود را تا سطح بعدی دنبال کنید.') +
    '<section class="panel stack">' + panelHead('مسیر پاداش شما','به ازای خرید هر واحد محصول ۵۰ امتیاز دریافت می‌کنید.',pill('سطح ' + level.title,'gold')) +
    '<div class="big-number">' + num(state.points) + ' امتیاز</div><div class="progress-track" role="progressbar" aria-label="پیشرفت تا سطح بعد" aria-valuenow="' + progress + '"><span style="width:' + progress + '%"></span></div>' +
    '<p class="hint">' + (next ? num(next.points - state.points) + ' امتیاز تا سطح ' + next.title + ' · ' + num(progress) + '٪ پیشرفت' : 'به بالاترین سطح باشگاه رسیده‌اید.') + '</p>' +
    '<div class="levels">' + levels.map((l,i) => '<div class="level ' + (idx === i ? 'current' : '') + '">' + tile(i < idx ? 'check' : 'trophy',l.tone) + '<b>' + l.title + '</b><small>' + num(l.points) + ' امتیاز</small></div>').join('') + '</div></section>';
}
function referralsTable(rows = state.referrals) {
  return table(['شرکت','شهر و استان','وضعیت عضویت','تعداد خرید','مجموع خرید','پاداش شما'],rows.map(r => [esc(r.name),esc(placeText(r)),pill(stageName[r.stage],r.stage === 'active' ? 'green' : 'gold'),num(r.orders),money(r.total),money(r.reward)]),'هنوز نماینده‌ای با کد شما ثبت‌نام نکرده است.');
}
function referralsView() {
  return intro('تولید کد معرفی','با معرفی نمایندگان جدید، از خریدهای ثبت‌شده آن‌ها پاداش دریافت کنید.') +
    (browserDemo ? '<div class="toolbar">' + info('برای آزمایش معرفی، لینک ساخته‌شده را در یک تب دیگر از همین مرورگر باز کنید.') + '</div>' : '') +
    '<div class="grid2"><section class="panel stack">' + panelHead('کد دعوت شما','کد در فرم ثبت‌نام وارد می‌شود.',tile('link','rose')) +
    (state.code ? '<div class="big-number">' + tagId(state.code) + '</div><div class="form-actions">' + button('copy-code','کپی کد','primary','copy') + button('copy-link','کپی لینک ثبت‌نام','secondary','link') + '</div>' :
    button('generate','تولید کد معرفی','primary','plus')) + '</section><section class="panel stack">' + panelHead('پاداش معرفی','۰٫۵٪ از مبلغ خرید نمایندگان معرفی‌شده') +
    '<div class="big-number">' + money(state.referrals.reduce((s,r) => s + r.reward,0)) + '</div><p class="hint">پاداش معرفی در کیف پول پاداش ثبت می‌شود.</p></section></div>' +
    '<section class="panel">' + panelHead('نمایندگان معرفی‌شده','',link('profile','نقشه نمایندگان','secondary','pin')) + referralsTable() + '</section>';
}
function invoiceTable() {
  const orders = invoiceTab === 'final' ? state.orders : state.invoices;
  return table(['شماره سند','محصول','تاریخ صدور','مبلغ','خروجی'],orders.map(o => [
    tagId(o.id),esc(o.name),date(o.date),money(o.total),button('invoice-download','دریافت سند','text-button','download',o.id),
  ]),invoiceTab === 'final' ? 'هنوز فاکتوری صادر نشده است.' : 'هنوز پیش‌فاکتوری صادر نشده است.');
}
function invoicesView() {
  return intro('فاکتورها و پیش‌فاکتورها','اسناد خرید را ببینید و نسخه قابل چاپ آن‌ها را دریافت کنید.') +
    '<div class="tabs">' + button('invoice-tab','فاکتورها','secondary ' + (invoiceTab === 'final' ? 'active' : ''),'receipt','final') +
    button('invoice-tab','پیش‌فاکتورها','secondary ' + (invoiceTab === 'quote' ? 'active' : ''),'document','quote') + '</div><section class="panel">' +
    panelHead(invoiceTab === 'final' ? 'فهرست فاکتورها' : 'فهرست پیش‌فاکتورها') + invoiceTable() + '</section>';
}
function reportData() {
  const from = Date.now() - reportPeriod * 86400000;
  const period = list => reportPeriod ? list.filter(item => new Date(item.date).getTime() >= from) : list;
  const referrals = reportPeriod ? state.referrals.map(r => {
    const orders = period(r.purchases || []);
    return { ...r, orders:orders.length, total:ssum(orders), reward:orders.reduce((sum,o) => sum + Math.floor(o.total * 0.005),0) };
  }) : state.referrals;
  const purchases = period(state.orders);
  const quotes = period(state.invoices);
  const docs = [...purchases,...quotes].sort((a,b) => b.date.localeCompare(a.date));
  return { purchases, sales:period(state.grants), settlements:period(state.settlements), wallet:period(state.transactions), referrals, docs, quotes };
}
function walletTable(rows = state.transactions) {
  return table(['شناسه','شرح','تاریخ','مبلغ'],rows.map(t => [tagId(t.id),esc(t.type),date(t.date),'<span class="' + (t.value >= 0 ? 'positive' : '') + '">' +
    (t.value >= 0 ? '+' : '−') + ' ' + money(Math.abs(t.value)) + '</span>']),'گردشی در این بازه ثبت نشده است.');
}
function reportDocuments(rows) {
  return table(['شماره سند','نوع سند','محصول','تاریخ صدور','مبلغ','خروجی'],rows.map(o => [
    tagId(o.id),pill(o.id.startsWith('PF-') ? 'پیش‌فاکتور' : 'فاکتور'),esc(o.name),date(o.date),money(o.total),
    button('invoice-download','دریافت سند','text-button','download',o.id),
  ]),'سندی در این بازه صادر نشده است.');
}
const reportTabs = {
  overview:'نمای کلی', purchases:'خریدها', sales:'فروش و واگذاری', credit:'اعتبار و تسویه', wallet:'کیف پول پاداش', referrals:'شبکه معرفی‌شدگان', invoices:'فاکتورها و پیش‌فاکتورها',
};
function reportsView() {
  const data = reportData();
  const total = ssum(data.purchases);
  const methods = Object.entries(methodName).map(([m,label]) => ({label,total:ssum(data.purchases.filter(o => o.method === m))}));
  const exportButton = id => button('report-download','خروجی CSV','secondary','download',id);
  const reportPanel = (title, sub, id, body) => '<section class="panel">' + panelHead(title,sub,exportButton(id)) + body + '</section>';
  const breakdown = (label, rows, groupBy) => {
    const groups = new Map();
    for (const item of rows) {
      const key = groupBy(item);
      groups.set(key,(groups.get(key) || 0) + item.total);
    }
    const total = ssum(rows);
    return '<section class="panel stack">' + panelHead(label) + (groups.size ?
      [...groups].sort((a,b) => b[1] - a[1]).map(([label,value]) => '<div><b>' + esc(label) + '</b> · ' + money(value) + '<div class="progress-track"><span style="width:' +
         (total ? value / total * 100 : 0) + '%"></span></div></div>').join('') : empty('داده‌ای در این بازه وجود ندارد.','chart')) + '</section>';
  };
  const details = {
    overview: () => '<div class="report-cards">' + metric('مجموع مبلغ خرید',total,'تومان','bag','','','','reports') +
      metric('فروش اعتباری ثبت‌شده',ssum(data.sales),'تومان','users','green','','','grants') +
      metric('مبلغ تسویه در بازه',ssum(data.settlements),'تومان','card','blue','','','credit') +
      metric('فاکتور و پیش‌فاکتور',data.docs.length,'سند','receipt','','','','invoices') +
      metric('پاداش خرید معرفی‌شدگان',data.referrals.reduce((s,r) => s + r.reward,0),'تومان','link','rose','','','referrals') +
      metric('مانده فعلی بدهی اعتباری',state.spent,'تومان','card','gold','','','credit') +
      '</div><div class="dashboard-grid">' + chartPanel(data.purchases) +
      '<section class="panel stack">' + panelHead('ترکیب روش‌های پرداخت','سهم هر روش از مبلغ خرید در بازه گزارش') + methods.map(m => {
        const share = total ? Math.round(m.total / total * 100) : 0;
        return '<div><b>' + m.label + '</b> · ' + num(share) + '٪<div class="progress-track"><span style="width:' + share + '%"></span></div></div>';
      }).join('') + '</section></div>' + reportPanel('آخرین خریدها','', 'purchases',recentOrders(data.purchases.slice(0,4))),
    purchases: () => reportPanel('خریدهای نمایندگی',num(data.purchases.length) + ' سفارش · ' + money(total),'purchases',recentOrders(data.purchases)),
    sales: () => breakdown('فروش اعتباری بر اساس نوع ذی‌نفع',data.sales,s => s.type) +
      reportPanel('فروش اعتباری به ذی‌نفعان','مجموع ' + money(ssum(data.sales)),'sales',grantsTable(data.sales,false)),
    credit: () => reportPanel('تسویه‌های اعتبار','مجموع ' + money(ssum(data.settlements)) + ' · مانده فعلی بدهی ' + money(state.spent),'credit',settlementsTable(data.settlements)),
    wallet: () => reportPanel('گردش کیف پول پاداش','موجودی فعلی ' + money(state.wallet),'wallet',walletTable(data.wallet)),
    referrals: () => reportPanel('گزارش معرفی‌شدگان','تعداد و مبلغ خرید به‌همراه پاداش در بازه انتخابی','referrals',referralsTable(data.referrals)),
    invoices: () => reportPanel('اسناد خرید',num(data.purchases.length) + ' فاکتور · ' + num(data.quotes.length) + ' پیش‌فاکتور','invoices',reportDocuments(data.docs)),
  };
  const range = '<label class="period-control">بازه گزارش <select id="report-period">' +
    [[0,'همه دوره‌ها'],[30,'۳۰ روز اخیر'],[90,'۹۰ روز اخیر'],[365,'یک سال اخیر']].map(([value,label]) => option(value,label,value === reportPeriod)).join('') + '</select></label>';
  return intro('مرکز گزارش‌ها','خرید، فروش، کیف پول اعتباری، پاداش و عملکرد شبکه را یک‌جا ببینید.',range) +
    '<nav class="tabs report-tabs" aria-label="بخش‌های گزارش">' + Object.entries(reportTabs).map(([id,title]) =>
     '<button type="button" class="secondary ' + (reportTab === id ? 'active' : '') + '" data-action="report-tab" data-value="' + id + '" aria-pressed="' + (reportTab === id) + '">' + title + '</button>').join('') +
    '</nav><div class="report-content">' + details[reportTab]() + '</div>';
}
function notificationsView() {
  return intro('اعلان‌ها','اطلاعیه‌های توسن تکنو و رویدادهای حساب نمایندگی.',button('read-all','خواندن همه','secondary','check')) +
    '<section class="panel">' + panelHead('صندوق پیام','',pill(num(nonread()) + ' خوانده‌نشده')) +
    (state.notifications.length ? state.notifications.map(n => '<article class="notice"><div class="notice-line"><b>' + esc(n.title) + '</b>' + (!n.read ? pill('جدید') : '') +
    '</div><p>' + esc(n.body) + '</p><div class="form-actions"><small>' + date(n.date) + '</small>' + (!n.read ? button('read','علامت‌گذاری به‌عنوان خوانده‌شده','text-button','check',n.id) : '') +
    '</div></article>').join('') : empty('هنوز اعلانی دریافت نکرده‌اید.','bell')) + '</section>';
}
function ticketsView() {
  return intro('تیکت پشتیبانی','درخواست‌های خود را برای تیم فروش ثبت و پیگیری کنید.','<div class="form-actions">' + button('ticket-dialog','تیکت جدید','primary','plus') + (browserDemo ? link('operations','پنل آزمایشی تیم فروش','secondary','help') : '') + '</div>') +
    '<section class="panel">' + panelHead('گفت‌وگوهای پشتیبانی') +
    (state.tickets.length ? state.tickets.map(t => '<details class="thread"><summary><b>' + esc(t.subject) + '</b> · ' + tagId(t.id) + ' · ' + date(t.date) + ' ' + pill('باز') +
    '</summary><div class="stack">' + t.messages.map(m => '<div class="thread-box"><b>' + esc(m.author) + '</b> <small>' + date(m.date) + '</small><p>' + esc(m.text) + '</p></div>').join('') +
    button('reply-dialog','ارسال پیام پیگیری','secondary','pen',t.id) + '</div></details>').join('') : empty('هنوز تیکتی ثبت نشده است.','ticket')) + '</section>';
}
function initialRoute() {
  const referral = new URLSearchParams(location.hash.split('?')[1] || '').get('ref');
  if (state?.stage === 'contract') return 'allocated';
  if (state?.stage === 'active' && (!referral || !state.demo)) return 'dashboard';
  return 'onboarding' + (referral ? '?ref=' + encodeURIComponent(referral) : '');
}
function splashView() {
  const target = initialRoute();
  const demoLanding = state?.demo && target === 'dashboard';
  return '<main class="splash"><div class="splash-content"><div class="splash-logo"><img class="splash-icon" src="./assets/tosan-logo.svg" width="64" height="47" alt="توسن تکنو"></div>' +
    '<h1>شبکه گسترده نمایندگان فروش<br>محصولات توسن تکنو</h1>' +
    (demoLanding ? '<p class="splash-caption">دموی تعاملی با داده‌های نمونه</p>' : '') +
    '<div class="splash-actions">' + link(target,demoLanding ? 'مشاهده داشبورد آزمایشی' : 'ادامه ورود','splash-continue','arrow') +
    (demoLanding ? '<a href="' + signupLink + '" class="splash-preview">آزمایش ثبت‌نام نمایندگی</a>' : '') +
    '</div><div class="splash-progress" aria-hidden="true"><span></span></div></div></main>';
}
function onboardingShell(page) {
  const current = state.stage === 'active' && !state.demo ? 4 : state.stage === 'contract' ? (page === 'allocated' ? 2 : 3) : state.stage === 'documents' ? 1 : 0;
  return '<main class="membership"><header class="membership-brand"><img src="./assets/tosan-logo.svg" width="47" height="35" alt=""><b>شبکه نمایندگان توسن تکنو</b>' +
    (state.demo || browserDemo ? '<a href="' + demoHomeLink + '" class="secondary">' + icon('dashboard') + 'داشبورد آزمایشی</a>' : '') + '</header><div class="membership-layout">' +
    stepper(current) + '<div class="membership-main">' + views[page]() + '</div></div></main>';
}
let operationsSequence = 0;
async function operationsRequest(path, body) {
  const { status, data } = await request('operations' + path,body);
  return { code:status, ...data };
}
async function operationsView() {
  const sequence = ++operationsSequence;
  try {
    const data = await operationsRequest('');
    if (sequence !== operationsSequence || route() !== 'operations') return;
    if (data.code === 401) {
      app.innerHTML = '<main class="ops"><section class="panel ops-login">' + panelHead('ورود تیم فروش') +
        '<form id="ops-login">' + field('کلید ورود','key','type="password" dir="ltr" autocomplete="current-password" required') + submit('ورود به پنل') +
        '</form><div class="toolbar">' + link('dashboard','بازگشت به پنل نمایندگی','text-button','arrow') + '</div></section></main>';
      return;
    }
    if (!data.accounts) throw new Error(data.error);
    app.innerHTML = '<main class="ops">' + intro('پنل تیم فروش',browserDemo ? 'تیکت‌ها و اعلان‌های آزمایشی ذخیره‌شده در همین مرورگر.' : 'پاسخ به تیکت‌ها و ارسال اطلاعیه به نمایندگان.',browserDemo ? link('tickets','بازگشت به تیکت‌ها') : button('ops-logout','خروج')) +
      '<div class="page-stack">' + (data.accounts.length ? data.accounts.map(a =>
        '<section class="panel ops-account">' + panelHead(esc(a.company),stageName[a.stage]) +
        '<details class="thread"><summary>ارسال اعلان</summary><form data-ops="notice" data-account="' + esc(a.id) + '">' +
        field('عنوان اعلان','title','required') + '<label class="field">متن اعلان<textarea name="message" required></textarea></label>' + submit('ارسال اعلان') + '</form></details>' +
        a.tickets.map(t => '<details class="thread"><summary>' + esc(t.subject) + ' · ' + tagId(t.id) +
          '</summary><div class="stack">' + t.messages.map(m => '<div class="thread-box"><b>' + esc(m.author) + '</b><p>' + esc(m.text) + '</p></div>').join('') +
          '<form data-ops="reply" data-account="' + esc(a.id) + '" data-ticket="' + esc(t.id) + '"><label class="field">پاسخ تیم فروش<textarea name="message" required></textarea></label>' +
          submit('ارسال پاسخ') + '</form></div></details>').join('') + '</section>').join('') :
        '<section class="panel">' + empty('نماینده‌ای برای پیگیری وجود ندارد.','users') + '</section>') + '</div></main>';
  } catch (error) {
    if (route() === 'operations') app.innerHTML = '<main class="ops"><section class="panel ops-login stack">' +
      panelHead('پنل تیم فروش') + info(esc(error.message || 'ارتباط با سامانه برقرار نشد.')) + link('dashboard','بازگشت به داشبورد','secondary','arrow') + '</section></main>';
  }
}
const views = { dashboard,store:storeView,profile:profileView,onboarding,allocated:allocatedView,credit:creditView,wallet:walletView,grants:grantsView,club:clubView,referrals:referralsView,reports:reportsView,invoices:invoicesView,notifications:notificationsView,tickets:ticketsView };
function render() {
  const page = route();
  document.title = titles[page] + ' | توسن تکنو';
  clearTimeout(splashTimer);
  if (page === 'splash') {
    app.innerHTML = splashView();
    if (state) splashTimer = setTimeout(() => {
      if (route() !== 'splash') return;
      history.replaceState(null,'','#' + initialRoute());
      render();
    },2400);
  } else if (page === 'operations') {
    app.innerHTML = '<div class="loading">در حال بارگذاری پنل تیم فروش…</div>';
    operationsView();
  } else if (page === 'onboarding' || page === 'allocated' || page === 'credit' && state.stage !== 'active') {
    app.innerHTML = onboardingShell(page);
  } else {
    app.innerHTML = shell(page,views[page]());
  }
}
function toast(message) {
  const el = document.querySelector('#toast');
  el.textContent = message;
  el.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('visible'),3800);
}
function modal(title, content) {
  if (dialog.open) dialog.close();
  dialog.innerHTML = '<header class="dialog-top"><h2 id="dialog-title">' + title + '</h2><button class="icon-btn" type="button" aria-label="بستن" data-action="close">' + icon('close') + '</button></header>' + content;
  dialog.showModal();
}
async function run(action, data = {}) {
  const { status, data:result } = await request('action',{action,data});
  if (status !== 200) throw new Error(result.error || 'عملیات انجام نشد.');
  state = result;
}
function download(filename, contents, type) {
  const object = URL.createObjectURL(new Blob([contents],{type}));
  const anchor = Object.assign(document.createElement('a'),{href:object,download:filename});
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(object),1000);
}
function documentDownload(id,title,rows,extra = '') {
  download(id + '.html','<!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8"><title>' + title + '</title><style>body{font:15px Tahoma,sans-serif;line-height:2;max-width:780px;margin:40px auto;padding:20px}table{width:100%;border-collapse:collapse}th,td{text-align:right;border:1px solid #ddd;padding:8px}h1{color:#5f36b2}</style><h1>' + title + '</h1><p>توسن تکنو · شبکه نمایندگان · نسخه آزمایشی</p>' + table(['شرح','مقدار'],rows,'') + extra + '</html>','text/html;charset=utf-8');
}
function reportDownload(type) {
  const data = reportData();
  const maps = {
    purchases: [['شناسه','محصول','تاریخ','مبلغ','روش'], ...data.purchases.map(o => [o.id,o.name,date(o.date),o.total,methodName[o.method]])],
    sales: [['شناسه','ذی‌نفع','نوع','استان','شهر','محصول','تعداد','مبلغ','تاریخ'], ...data.sales.map(g => [g.id,g.name,g.type,g.province || '',g.city || '',g.item,g.qty,g.total,date(g.date)])],
    referrals: [['شرکت','استان','شهر','وضعیت','تعداد خرید','مجموع','پاداش'], ...data.referrals.map(r => [r.name,r.province || '',r.city || '',stageName[r.stage],r.orders,r.total,r.reward])],
    credit: [['رسید','تاریخ','روش','مبلغ','مانده پس از تسویه'], ...data.settlements.map(r => [r.id,date(r.date),saleMethod[r.method],r.total,r.balance])],
    wallet: [['شناسه','شرح','تاریخ','مبلغ'], ...data.wallet.map(t => [t.id,t.type,date(t.date),t.value])],
    invoices: [['شماره سند','نوع','محصول','تاریخ','مبلغ'], ...data.docs.map(o => [o.id,o.id.startsWith('PF-') ? 'پیش‌فاکتور' : 'فاکتور',o.name,date(o.date),o.total])],
  };
  const csv = maps[type].map(line => line.map(value => {
    const text = String(value).replace(/^[\t\r\n ]*[=+\-@]/, match => "'" + match);
    return '"' + text.replaceAll('"','""') + '"';
  }).join(',')).join('\r\n');
  download(type + '.csv','\uFEFF' + csv,'text/csv;charset=utf-8');
}
function paymentChoices(legend, choices) {
  return '<fieldset class="payment-choices"><legend>' + legend + '</legend>' + choices.map(([method,key,label,detail],i) =>
    '<label class="payment-choice"><input type="radio" name="method" value="' + method + '"' + (i === 0 ? ' checked' : '') +
    '><span class="payment-icon">' + icon(key) + '</span><span><b>' + label + '</b><small>' + detail + '</small></span></label>').join('') + '</fieldset>';
}
function reviewForm(action, firstLabel, contents, confirmText, secondary = '') {
  return '<form data-form="' + action + '" data-phase="details" class="review-form"><ol class="review-steps" aria-label="مراحل ' +
    (action === 'purchase' ? 'خرید' : 'تسویه') + '"><li aria-current="step"><span>۱</span>' + firstLabel +
    '</li><li><span>۲</span>بازبینی و تأیید</li></ol><div class="checkout-step stack" data-step="details">' + contents +
    '<div class="flow-footer"><button type="submit" class="primary">ادامه و بازبینی' + icon('arrow') + '</button></div></div>' +
    '<section class="checkout-step stack" data-step="review" hidden><h3 tabindex="-1">بازبینی و تأیید</h3><dl class="review-values"></dl>' +
    '<div class="info">این عملیات آزمایشی است.</div><div class="flow-footer"><button type="submit" class="primary" value="' + action + '">' +
    confirmText + '</button>' + secondary + button('checkout-back','ویرایش','text-button') + '</div></section><p class="error" role="alert"></p></form>';
}
function setReviewPhase(formElement, phase, rows = []) {
  const reviewing = phase === 'review';
  formElement.dataset.phase = phase;
  for (const section of formElement.querySelectorAll('[data-step]')) {
    section.hidden = section.dataset.step !== phase;
    section.querySelectorAll('button[type="submit"]').forEach(button => { button.disabled = section.hidden; });
  }
  const steps = formElement.querySelectorAll('.review-steps li');
  steps.forEach((step,i) => {
    if (i === Number(reviewing)) step.setAttribute('aria-current','step');
    else step.removeAttribute('aria-current');
    step.classList.toggle('done',reviewing && i === 0);
  });
  formElement.querySelector('.error').textContent = '';
  if (reviewing) {
    formElement.querySelector('.review-values').innerHTML = rows.map(([label,value]) => '<div><dt>' + label +
      '</dt><dd>' + value + '</dd></div>').join('');
    formElement.querySelector('h3').focus();
  } else {
    formElement.querySelector('[data-step="details"] input:not([type="hidden"])')?.focus();
  }
}
function reviewRows(action,data) {
  if (action === 'purchase') {
    const item = state.products.find(p => p.id === data.product);
    return [['محصول',esc(item.name)],['تعداد',num(Number(data.qty))],['روش پرداخت',methodName[data.method]],['جمع سفارش',money(item.price * Number(data.qty))]];
  }
  const normalized = String(data.value).trim().replace(/[۰-۹٠-٩]/g,c => String(c.charCodeAt(0) & 15));
  const value = Number(normalized.replace(/[٬,]/g,''));
  if (!/^(?:\d+|\d{1,3}(?:[٬,]\d{3})+)$/.test(normalized) || !Number.isSafeInteger(value) || value <= 0 || value > state.spent) {
    throw new Error('مبلغ را به تومان، بین یک و مانده بدهی وارد کنید.');
  }
  if (data.method === 'wallet' && value > state.wallet) throw new Error('موجودی کیف پول پاداش برای این مبلغ کافی نیست.');
  return [['روش تسویه',saleMethod[data.method]],['مبلغ تسویه',money(value)],['مانده بدهی پس از تسویه',money(state.spent - value)]];
}
function productDialog(id, previousQty = 1) {
  const item = state.products.find(p => p.id === id);
  if (!item) return;
  const qty = Math.min(previousQty,item.stock);
  modal(esc(item.name),'<div class="stack"><div class="product-summary"><img src="' + item.image + '" width="80" height="80" alt=""><div><strong>' +
    esc(item.detail) + '</strong><p>قیمت آزمایشی هر واحد ' + money(item.price) + '</p><a href="' + item.source +
    '" target="_blank" rel="noopener noreferrer">مشخصات در فروشگاه رسمی</a></div></div>' +
    (state.stage !== 'active' ? link('credit','تکمیل قرارداد و فعال‌سازی خرید','primary','arrow') :
      reviewForm('purchase','تعداد و پرداخت',
        '<input type="hidden" name="product" value="' + item.id + '">' + field('تعداد','qty','type="number" min="1" max="' + item.stock + '" required',qty) +
        paymentChoices('روش پرداخت', [
          ['cash','card','نقدی آزمایشی','ثبت سفارش بدون تراکنش واقعی'],
          ['credit','receipt','اعتبار خرید','مانده قابل استفاده ' + money(state.credit - state.spent)],
          ['wallet','wallet','کیف پول پاداش','موجودی ' + money(state.wallet)],
        ]) + '<p class="checkout-total" id="purchase-total" aria-live="polite">جمع سفارش ' + money(item.price * qty) + '</p>',
        'ثبت سفارش','<button type="submit" class="secondary" value="quote">صدور پیش‌فاکتور</button>')) + '</div>');
}
function orderDialog(id) {
  const order = state.orders.find(o => o.id === id);
  if (!order) return;
  modal('سفارش ' + tagId(order.id),'<div class="stack">' + table(['شرح','مقدار'],[
    ['محصول',esc(order.name)],['تعداد',num(order.qty)],['تاریخ ثبت',date(order.date)],['پرداخت',methodName[order.method]],['مبلغ کل',money(order.total)],
  ],'') + '<div class="form-actions">' + button('invoice-download','دریافت فاکتور','secondary','download',id) +
  (state.products.some(p => p.id === order.product) ? button('reorder','خرید مجدد','primary','bag',id) : '') + '</div></div>');
}
async function copy(value) {
  try {
    await navigator.clipboard.writeText(value);
    toast('در کلیپ‌بورد کپی شد.');
  } catch {
    modal('کپی کد یا لینک',field('متن قابل کپی','copy','readonly dir="ltr"',value));
    const input = dialog.querySelector('input');
    input.focus();
    input.select();
  }
}
function transferDialog() {
  let draft = {};
  try { draft = JSON.parse(localStorage.getItem('tosan-transfer-draft')) || {}; } catch { /* Optional draft */ }
  modal('انتقال پاداش',form('transfer',info('موجودی قابل انتقال ' + money(state.wallet)) +
    field('کد نماینده مقصد','code','required dir="ltr" placeholder="TT-XXXXXX"',draft.code) + field('مبلغ به تومان','value','required type="number" min="1"',draft.value) +
    button('save-draft','ذخیره پیش‌نویس روی دستگاه','secondary','pen'),'تأیید انتقال'));
}
function settlementDialog() {
  if (state.stage !== 'active' || !state.spent) return;
  modal('تسویه اعتبار',reviewForm('settle','مبلغ و روش تسویه',
    info('مانده بدهی ' + money(state.spent)) + '<input type="hidden" name="requestId" value="' + crypto.randomUUID() + '">' +
    '<div class="settle-entry">' + field('مبلغ تسویه به تومان','value','required inputmode="numeric" dir="ltr" maxlength="24"',num(state.spent)) +
    button('settle-full','انتخاب کل بدهی','text-button','check') + '</div>' +
    paymentChoices('روش تسویه',[
      ['cash','card','پرداخت نقدی آزمایشی','به اندازه مبلغ تسویه، اعتبار آزاد می‌شود.'],
      ['wallet','wallet','برداشت از کیف پول پاداش','موجودی ' + money(state.wallet)],
    ]),'ثبت تسویه'));
}
function selectMapPoint(target, id) {
  const panel = target.closest('[data-map]');
  if (!panel) return;
  const scope = panel.dataset.map;
  const data = mapEntries[scope].find(p => p.id === id);
  if (!data) return;
  mapSelections[scope] = id;
  panel.querySelectorAll('[data-action="map-point"]').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.value === id)));
  panel.querySelector('.map-detail').innerHTML = mapDetail(data);
}
const successes = {
  signup:'اعتبارسنجی اولیه موفق بود. مدارک نمونه را بارگذاری کنید.',documents:'مدارک ثبت و قرارداد تولید شد.',sign:'قرارداد ثبت شد و حساب نمایندگی فعال شد.',
  purchase:'سفارش ثبت شد و پاداش به کیف پول اضافه شد.',quote:'پیش‌فاکتور صادر شد.',grant:'اعطای اعتبار ثبت شد.',transfer:'انتقال پاداش انجام شد.',
  settle:'تسویه ثبت شد و اعتبار قابل‌استفاده به‌روز شد.', 'grant-location':'موقعیت ذی‌نفع ثبت شد.',
  ticket:'تیکت ثبت شد.',reply:'پیام شما ثبت شد.',
};
document.addEventListener('click',async (event) => {
  const target = event.target.closest('[data-action]');
  if (!target) {
    if (event.target.closest('a[href^="#"]') && dialog.open) dialog.close();
    const sideLink = event.target.closest('.sidebar a');
    if (sideLink && mobileMenu) {
      mobileMenu = false;
      if (sideLink.getAttribute('href') === '#' + route()) render();
    }
    return;
  }
  const action = target.dataset.action;
  const value = target.dataset.value;
  try {
    switch (action) {
      case 'ops-logout': await operationsRequest('/logout',{}); render(); break;
      case 'menu': mobileMenu = !mobileMenu; render(); if (mobileMenu) app.querySelector('.nav-link.active')?.focus(); break;
      case 'close': dialog.close(); break;
      case 'checkout-back': setReviewPhase(target.closest('form'),'details'); break;
      case 'map-point': selectMapPoint(target,value); break;
      case 'grant-form': document.querySelector('[data-form="grant"] input[name="name"]')?.focus(); break;
      case 'settle-dialog': settlementDialog(); break;
      case 'settle-full': target.closest('form').elements.value.value = num(state.spent); break;
      case 'grant-location-dialog': {
        const grant = state.grants.find(g => g.id === value);
        if (!grant) break;
        modal('موقعیت ' + esc(grant.name),form('grant-location','<input type="hidden" name="id" value="' + esc(grant.id) + '">' +
          '<div class="field-grid">' + locationFields(grant.province,grant.city,'edit-cities-list') + '</div>','ثبت موقعیت'));
        break;
      }
      case 'settlement-download': {
        const receipt = state.settlements.find(s => s.id === value);
        if (!receipt) break;
        documentDownload(receipt.id,'رسید تسویه اعتباری',[
          ['شماره رسید',tagId(receipt.id)],['نمایندگی',esc(state.profile.company)],['مبلغ تسویه',money(receipt.total)],
          ['مانده پس از تسویه',money(receipt.balance)],['روش تسویه',saleMethod[receipt.method]],['تاریخ',date(receipt.date)],
        ]); break;
      }
      case 'product': productDialog(value); break;
      case 'order-detail': orderDialog(value); break;
      case 'reorder': {
        const order = state.orders.find(o => o.id === value);
        if (order) productDialog(order.product,order.qty);
        break;
      }
      case 'store-category': {
        category = value;
        target.parentElement.querySelectorAll('.category-tab').forEach(tab => tab.setAttribute('aria-pressed',String(tab === target)));
        updateStoreItems();
        break;
      }
      case 'invoice-tab': invoiceTab = value; render(); break;
      case 'report-tab': reportTab = value; if (route() !== 'reports') location.hash = 'reports'; else render(); break;
      case 'generate': target.disabled = true; await run('generate'); render(); toast('کد معرف فعال شد.'); break;
      case 'copy-code': await copy(state.code); break;
      case 'copy-link': await copy(inviteUrl(state.code)); break;
      case 'read': case 'read-all': target.disabled = true; await run('read',{id:value}); render(); break;
      case 'transfer-dialog': transferDialog(); break;
      case 'save-draft': {
        const from = target.closest('form');
        if (!from.reportValidity()) break;
        localStorage.setItem('tosan-transfer-draft',JSON.stringify(Object.fromEntries(new FormData(from))));
        dialog.close(); render(); toast('پیش‌نویس روی دستگاه ذخیره شد.'); break;
      }
      case 'ticket-dialog': modal('تیکت جدید',form('ticket',field('موضوع تیکت','subject','required') + '<label class="field">شرح درخواست<textarea name="message" required></textarea></label>','ارسال تیکت')); break;
      case 'reply-dialog': modal('پیام پیگیری',form('reply','<input type="hidden" name="id" value="' + esc(value) + '"><label class="field">متن پیام<textarea name="message" required></textarea></label>','ارسال پیام')); break;
      case 'invoice-download': {
        const order = [...state.orders,...state.invoices].find(o => o.id === value);
        if (!order) break;
        documentDownload(order.id,order.id.startsWith('PF-') ? 'پیش‌فاکتور فروش' : 'فاکتور فروش',[
          ['شماره سند',tagId(order.id)],['خریدار',esc(state.profile.company)],['محصول',esc(order.name)],['تعداد',num(order.qty)],['روش پرداخت',methodName[order.method]],['تاریخ',date(order.date)],['مبلغ کل',money(order.total)],
        ]); break;
      }
      case 'contract-download': {
        const c = state.contract;
        documentDownload(c.id,'قرارداد نمایندگی فروش',[['شناسه',tagId(c.id)],['نمایندگی',esc(state.profile.company)],['وضعیت',c.signed ? 'امضا ثبت شده' : 'در انتظار امضا'],['امضاکننده',esc(c.signer || '—')],['تاریخ ثبت امضا',date(c.signed)]],
          document.querySelector('.contract-paper').outerHTML + (c.fingerprint ? '<p>شناسه ثبت امضا <bdi>' + esc(c.fingerprint) + '</bdi></p>' : '')); break;
      }
      case 'report-download': reportDownload(value); break;
    }
  } catch (error) {
    target.disabled = false;
    toast(error.message);
  }
});
function updateStoreItems() {
  const items = filteredProducts();
  document.querySelector('#product-grid').innerHTML = storeItems(items);
  document.querySelector('#store-count').textContent = num(items.length) + ' مدل';
}
document.addEventListener('input', (event) => {
  if (event.target.id === 'product-query') {
    query = event.target.value.trim();
    updateStoreItems();
  }
  const formEl = event.target.closest('[data-form="purchase"]');
  if (formEl && event.target.name === 'qty') {
    const item = state.products.find(p => p.id === formEl.elements.product.value);
    formEl.querySelector('#purchase-total').textContent = 'جمع سفارش ' + money(item.price * (event.target.valueAsNumber || 0));
  }
});
document.addEventListener('change', (event) => {
  if (event.target.name === 'province') {
    const cities = event.target.form?.querySelector('datalist');
    if (cities) cities.innerHTML = provinceCities(event.target.value).map(c => option(c,c)).join('');
  }
  if (event.target.id === 'report-period') { reportPeriod = Number(event.target.value); render(); document.querySelector('#report-period').focus(); }
  if (event.target.id === 'chart-range') { chartRange = event.target.value; render(); document.querySelector('#chart-range').focus(); }
});
function readFile(file) {
  if (!file || !file.name || file.size > 3145728) throw new Error('هر مدرک باید حداکثر ۳ مگابایت باشد.');
  return new Promise((resolve,reject) => {
    const reader = new FileReader();
    reader.addEventListener('load',() => resolve({ name:file.name,mime:file.type,bytes:reader.result.split(',')[1] }));
    reader.addEventListener('error',() => reject(new Error('فایل خوانده نشد.')));
    reader.readAsDataURL(file);
  });
}
document.addEventListener('submit',async (event) => {
  const el = event.target;
  if (!el.matches('[data-form]')) return;
  event.preventDefault();
  const errorEl = el.querySelector('.error');
  errorEl.textContent = '';
  if (el.dataset.phase === 'details') {
    try { setReviewPhase(el,'review',reviewRows(el.dataset.form,Object.fromEntries(new FormData(el)))); }
    catch (error) { errorEl.textContent = error.message; }
    return;
  }
  const tabs = [...el.querySelectorAll('button[type="submit"]:not(:disabled)')];
  tabs.forEach(b => { b.disabled = true; });
  try {
    let action = el.dataset.form;
    const data = Object.fromEntries(new FormData(el));
    if (action === 'purchase' && event.submitter?.value === 'quote') action = 'quote';
    if (action === 'documents') {
      [data.identity,data.license] = await Promise.all([readFile(data.identity),readFile(data.license)]);
    }
    if ('qty' in data) data.qty = Number(data.qty);
    if ('value' in data && action !== 'settle') data.value = Number(data.value);
    if ('accept' in data) data.accept = data.accept === 'on';
    await run(action,data);
    if (action === 'transfer') localStorage.removeItem('tosan-transfer-draft');
    if (dialog.open) dialog.close();
    if (action === 'sign') location.hash = 'profile';
    else if (action === 'documents') location.hash = 'allocated';
    else if (action === 'quote') { invoiceTab = 'quote'; location.hash = 'invoices'; if (route() === 'invoices') render(); }
    else render();
    toast(successes[action] || 'عملیات انجام شد.');
    if (action === 'reply') document.querySelectorAll('details.thread').forEach(t => { if (t.textContent.includes(data.id)) t.open = true; });
  } catch (error) {
    errorEl.textContent = error.message || 'ارتباط با سامانه برقرار نشد.';
  } finally {
    tabs.forEach(b => { b.disabled = false; });
  }
});
document.addEventListener('submit',async event => {
  const el = event.target;
  if (!el.matches('#ops-login, [data-ops]')) return;
  event.preventDefault();
  const data = Object.fromEntries(new FormData(el));
  const errorEl = el.querySelector('.error');
  const submitter = event.submitter;
  errorEl.textContent = '';
  if (submitter) submitter.disabled = true;
  try {
    const signIn = el.id === 'ops-login';
    const result = await operationsRequest(signIn ? '/login' : '',signIn ? data : { ...data, action:el.dataset.ops, account:el.dataset.account, ticket:el.dataset.ticket });
    if (result.code !== 200) throw new Error(result.error);
    if (!signIn) toast('پیام ارسال شد.');
    render();
  } catch (error) {
    errorEl.textContent = error.message || 'خطا در اتصال.';
  } finally {
    if (submitter) submitter.disabled = false;
  }
});
window.addEventListener('hashchange',async () => {
  if (!state) return;
  if (dialog.open) dialog.close();
  mobileMenu = false;
  render();
  window.scrollTo(0,0);
  const page = route();
  if (['referrals','profile','reports','notifications','tickets','wallet','credit'].includes(page)) {
    const before = state;
    try {
      const { status, data:latest } = await request('state');
      if (status === 200 && state === before && route() === page && !dialog.open && JSON.stringify(latest) !== JSON.stringify(before)) {
        state = latest;
        render();
      }
    } catch { /* The currently loaded account remains visible. */ }
  }
});
async function start() {
  if (route() === 'splash') render();
  try {
    const { status, data:latest } = await request('state');
    if (status !== 200) throw new Error(latest.error);
    state = latest;
    render();
  } catch {
    app.innerHTML = '<div class="loading">ارتباط با سامانه برقرار نشد. <a class="secondary" href="./">بارگذاری دوباره</a></div>';
  }
}
start();
