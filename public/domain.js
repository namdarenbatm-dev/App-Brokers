import { provinceName } from './geography.js';

export const products = [
  ['d300', 'D300', 'اندرویدی', 'صفحه لمسی و صفحه‌کلید فیزیکی', 14950000, 55],
  ['p3', 'P3', 'اندرویدی', 'نمایشگر لمسی و اتصال 4G', 11900000, 75],
  ['a920-pro', 'A920 Pro', 'اندرویدی', 'نمایشگر لمسی رنگی ۵٫۵ اینچی', 16400000, 48],
  ['s915', 'S915', 'سیار', 'کارت‌خوان سیار با صفحه‌کلید فیزیکی', 9350000, 60],
  ['p10', 'P10', 'اندرویدی', 'کارت‌خوان لمسی چندمنظوره', 13400000, 55],
  ['q80', 'Q80', 'سیار', 'صفحه لمسی ۴ اینچی و صفحه‌کلید فیزیکی', 12450000, 40],
].map(([slug, model, category, detail, price, stock]) => ({
  id: 'techno-' + slug, model: 'TECHNO ' + model, name: 'کارت‌خوان TECHNO ' + model, category, detail, price, stock,
  image: './assets/pos/' + slug + '.webp', source: 'https://shop.tosantechno.com/product/techno-' + slug + '/',
}));
const historicalProducts = [
  { id: 'p1', name: 'پایانه فروش سیار مدل PAX A920', price: 9850000 },
  { id: 'p2', name: 'پایانه فروش ثابت مدل PAX S80', price: 6450000 },
  { id: 'p3', name: 'پایانه اندرویدی مدل Newland N950', price: 13900000 },
  { id: 'p4', name: 'بسته رول حرارتی پایانه فروش', price: 480000 },
];
const grantCatalog = [...products, ...historicalProducts];
function remainingForGrant(state, id) {
  const purchased = state.orders.filter(o => o.product === id).reduce((sum, o) => sum + o.qty, 0);
  const granted = state.grants.filter(g => g.product === id).reduce((sum, g) => sum + g.qty, 0);
  return purchased - granted;
}
export const now = () => new Date().toISOString();
const token = (size = 18) => Array.from(crypto.getRandomValues(new Uint8Array(size)), byte => byte.toString(16).padStart(2,'0')).join('');
const iso = (daysAgo) => new Date(Date.now() - daysAgo * 86400000).toISOString();
export const fail = (message) => { throw new Error(message); };
const amount = (value, limit = 1000000000) => {
  if (!Number.isSafeInteger(value) || value <= 0 || value > limit) fail('مبلغ یا تعداد واردشده معتبر نیست.');
  return value;
};
export const bounded = (value, max = 120) => typeof value === 'string' ? value.trim().slice(0, max) : '';
const ascii = (value) => String(value ?? '').replace(/[۰-۹٠-٩]/g, c => String(c.charCodeAt(0) & 15));
const normalizeCode = (value) => ascii(bounded(value, 16)).toUpperCase();
function location(data) {
  const province = provinceName(data.province);
  const city = bounded(data.city, 100);
  if (!province || city.length < 2) fail('استان و شهر را مشخص کنید.');
  return { province, city };
}
export const notice = (title, body, date = now()) => ({ id: token(5), title, body, date, read: false });
function sampleOrder(id, product, qty, method, daysAgo) {
  const item = products.find(p => p.id === product);
  return { id, product, name:item.name, qty, total:qty * item.price, method, date:iso(daysAgo) };
}
function sampleGrant(id, product, qty, type, name, city, province, daysAgo, mobile) {
  const item = products.find(p => p.id === product);
  return { id, product, item:item.name, qty, total:qty * item.price, type, name, city, province, mobile, date:iso(daysAgo) };
}
function sampleActivity() {
  const orders = [
    sampleOrder('TT-1048','techno-d300',2,'credit',2),
    sampleOrder('TT-1036','techno-s915',3,'cash',13),
    sampleOrder('TT-1022','techno-a920-pro',2,'credit',38),
    sampleOrder('TT-1018','techno-p3',5,'cash',62),
    sampleOrder('TT-1011','techno-s915',2,'credit',88),
    sampleOrder('TT-1006','techno-p10',4,'cash',119),
    sampleOrder('TT-1003','techno-q80',1,'credit',151),
  ];
  const settleDate = iso(17);
  const settleTotal = 10000000;
  const creditOrders = orders.filter(o => o.method === 'credit');
  const creditAmount = list => list.reduce((sum,o) => sum + o.total,0);
  return {
    orders,
    spent:creditAmount(creditOrders) - settleTotal,
    settlements:[{ id:'ST-1024', date:settleDate, method:'cash', total:settleTotal, balance:creditAmount(creditOrders.filter(o => o.date < settleDate)) - settleTotal }],
    invoices:[sampleOrder('PF-1050','techno-p3',4,'credit',1)],
    grants:[
      sampleGrant('G-1051','techno-d300',1,'بازاریاب','همکار فروش نمونه شمال','رشت','گیلان',1,'09120000001'),
      sampleGrant('G-1050','techno-p3',2,'پذیرنده','فروشگاه نمونه شیراز','شیراز','فارس',5,'09120000002'),
    ],
    tickets:[{
      id:'TK-1001', subject:'پیگیری ارسال نمونه', date:iso(2), messages:[
        { author:'شما', text:'وضعیت ارسال سفارش نمونه را لطفاً بررسی کنید.', date:iso(2) },
        { author:'تیم فروش آزمایشی', text:'سفارش نمونه در حال آماده‌سازی است.', date:iso(1) },
      ],
    }],
    transactions:[
      { id:'W-102', type:'پاداش خرید', value:6000000, date:iso(3) },
      { id:'W-101', type:'پاداش معرفی', value:2750000, date:iso(10) },
    ],
  };
}
export function fresh(demo = false) {
  return {
    demo, stage: demo ? 'active' : 'profile', profile: demo ? { first: 'محمد', last: 'احمدی', company: 'نمایندگی نمونه پارس', city: 'تهران', province: 'تهران' } : {},
    credit: demo ? 250000000 : 0, spent:0, wallet: demo ? 8750000 : 0, points: demo ? 2450 : 0,
    orders:[], settlements:[], grants:[], transactions:[], tickets:[], invoices:[],
    ...(demo ? sampleActivity() : {}),
    code:'', referrer:null, documents:[], contract: demo ? { id:'CT-2471', date:iso(175), signed:iso(174), signer:'محمد احمدی' } : null,
    notifications: demo ? [
      notice('طرح فروش جدید توسن تکنو','شرایط طرح جدید خرید اعتباری در ویترین فروش در دسترس است.',iso(1)),
      notice('پاداش خرید به کیف پول شما واریز شد','موجودی جدید در کیف پول پاداش قابل مشاهده است.',iso(3)),
    ] : [notice('به شبکه نمایندگان خوش آمدید','آخرین اطلاعیه‌های توسن تکنو را از این بخش دنبال کنید.')],
  };
}
function transaction(state, type, value) {
  state.wallet += value;
  state.transactions.unshift({ id: 'W-' + token(3).toUpperCase(), type, value, date: now() });
}
export function apply(id, state, action, data, accounts) {
  switch (action) {
    case 'signup': {
      if (!state.demo && state.stage !== 'profile') fail('ثبت‌نام پیش‌تر شروع شده است.');
      if (state.code) fail('برای حفظ حساب دارای کد معرف، ثبت‌نام را در یک نشست جداگانه آغاز کنید.');
      const next = fresh();
      const names = ['first', 'last', 'company', 'province', 'city', 'address'];
      const profile = Object.fromEntries(names.map(k => [k, bounded(data[k], k === 'address' ? 350 : 100)]));
      Object.assign(profile, location(data));
      profile.mobile = ascii(data.mobile).replace(/[\s-]/g, '');
      profile.phone = ascii(data.phone).replace(/[\s-]/g, '');
      if (names.some(k => profile[k].length < 2) || !/^09\d{9}$/.test(profile.mobile) || !/^0[1-8]\d{9}$/.test(profile.phone)) {
        fail('تمام مشخصات را کامل کنید. شماره ثابت باید با کد شهر و شماره موبایل با ۰۹ شروع شود.');
      }
      const code = normalizeCode(data.referral);
      if (code) {
        const referrer = accounts.byCode(code);
        if (!referrer || referrer.id === id) fail('کد معرف معتبر نیست یا به حساب خودتان تعلق دارد.');
        next.referrer = referrer.id;
        const refState = JSON.parse(referrer.state);
        refState.notifications.unshift(notice('نماینده معرفی‌شده', profile.company + ' ثبت‌نام را آغاز کرد.'));
        accounts.save(referrer.id, refState);
      }
      return { ...next, profile, stage: 'documents' };
    }
    case 'documents': {
      if (state.stage !== 'documents') fail('ابتدا مشخصات نمایندگی را تکمیل کنید.');
      const uploaded = [];
      for (const [kind, label] of [['identity', 'مدرک هویتی'], ['license', 'جواز یا آگهی ثبت شرکت']]) {
        const file = data[kind] || {};
        const name = bounded(file.name, 120);
        const mime = file.mime;
        if (typeof file.bytes !== 'string' || file.bytes.length > 4200000 || !name) fail('هر دو مدرک نمونه را بارگذاری کنید. سقف حجم هر فایل ۳ مگابایت است.');
        let bytes;
        try { bytes = Uint8Array.from(atob(file.bytes), char => char.charCodeAt(0)); }
        catch { fail('فایل مدرک قابل خواندن نیست.'); }
        const hex = size => Array.from(bytes.subarray(0,size), byte => byte.toString(16).padStart(2,'0')).join('');
        const valid = bytes.length > 0 && bytes.length <= 3145728 && (
          mime === 'application/pdf' && hex(5) === '255044462d' ||
          mime === 'image/png' && hex(8) === '89504e470d0a1a0a' ||
          mime === 'image/jpeg' && hex(3) === 'ffd8ff');
        if (!valid) fail('فقط فایل معتبر PDF، JPG یا PNG پذیرفته می‌شود.');
        accounts.saveDocument(id, kind, name, mime, bytes);
        uploaded.push({ kind, label, name });
      }
      state.documents = uploaded;
      state.stage = 'contract';
      state.credit = 100000000;
      state.contract = { id: 'CT-' + token(3).toUpperCase(), date: now() };
      state.notifications.unshift(notice('اعتبارسنجی اولیه تکمیل شد', 'اعتبار آزمایشی تخصیص یافت. خرید اعتباری پس از ثبت قرارداد فعال می‌شود.'));
      break;
    }
    case 'sign': {
      if (state.stage !== 'contract' || data.accept !== true) fail('برای ثبت قرارداد، ابتدا شرایط آن را تأیید کنید.');
      const signer = bounded(data.name).replace(/\s+/g, ' ');
      const expected = (state.profile.first + ' ' + state.profile.last).replace(/\s+/g, ' ');
      if (signer !== expected) fail('نام امضاکننده باید با مشخصات ثبت‌شده مطابقت داشته باشد.');
      state.contract.signer = signer;
      state.contract.signed = now();
      state.stage = 'active';
      break;
    }
    case 'purchase':
    case 'quote': {
      if (state.stage !== 'active') fail('برای خرید یا صدور پیش‌فاکتور ابتدا قرارداد را ثبت کنید.');
      const item = products.find(p => p.id === data.product);
      if (!item) fail('محصول در دسترس نیست.');
      const qty = amount(data.qty, item.stock);
      const total = item.price * qty;
      const method = data.method;
      if (!['cash', 'credit', 'wallet'].includes(method)) fail('این روش خرید برای محصول انتخابی در دسترس نیست.');
      const order = { id: (action === 'quote' ? 'PF-' : 'TT-') + token(3).toUpperCase(), product: item.id, name: item.name, qty, total, method, date: now() };
      if (action === 'quote') { state.invoices.unshift(order); break; }
      if (method === 'credit') {
        if (total > state.credit - state.spent) fail('اعتبار خرید کافی نیست.');
        state.spent += total;
      } else if (method === 'wallet') {
        if (total > state.wallet) fail('موجودی کیف پول کافی نیست.');
        transaction(state, 'خرید با کیف پول', -total);
      }
      state.orders.unshift(order);
      state.points += qty * 50;
      transaction(state, 'پاداش خرید', Math.floor(total * 0.01));
      state.notifications.unshift(notice('سفارش با موفقیت ثبت شد', item.name + ' · ' + order.id));
      if (state.referrer) {
        const ref = accounts.lookup(state.referrer);
        if (ref) {
          const refState = JSON.parse(ref.state);
          const reward = Math.floor(total * 0.005);
          transaction(refState, 'پاداش خرید نماینده معرفی‌شده', reward);
          refState.notifications.unshift(notice('پاداش معرفی واریز شد', 'پاداش خرید ' + state.profile.company + ' در کیف پول شما ثبت شد.'));
          accounts.save(ref.id, refState);
        }
      }
      break;
    }
    case 'settle': {
      if (state.stage !== 'active') fail('برای تسویه ابتدا قرارداد را ثبت کنید.');
      const settlements = state.settlements ??= [];
      const requestId = bounded(data.requestId, 64);
      if (!/^[0-9a-f-]{36}$/.test(requestId)) fail('شناسه درخواست تسویه معتبر نیست.');
      const previous = settlements.find(s => s.requestId === requestId);
      const text = ascii(data.value).trim();
      const wholeAmount = /^(?:\d+|\d{1,3}(?:[٬,]\d{3})+)$/.test(text);
      if (!wholeAmount) fail('مبلغ تسویه را به صورت عدد صحیح وارد کنید.');
      const value = Number(text.replace(/[٬,]/g, ''));
      if (previous) {
        if (previous.total !== value || previous.method !== data.method) fail('شناسه درخواست قبلاً برای تسویه دیگری ثبت شده است.');
        break;
      }
      if (!state.spent) fail('بدهی اعتباری برای تسویه وجود ندارد.');
      amount(value, state.spent);
      if (!['cash', 'wallet'].includes(data.method)) fail('روش تسویه را انتخاب کنید.');
      if (data.method === 'wallet') {
        if (value > state.wallet) fail('موجودی کیف پول پاداش برای این مبلغ کافی نیست.');
        transaction(state, 'تسویه اعتبار از کیف پول پاداش', -value);
      }
      state.spent -= value;
      const receipt = { id:'ST-' + token(3).toUpperCase(), requestId, total:value, method:data.method, balance:state.spent, date:now() };
      settlements.unshift(receipt);
      state.notifications.unshift(notice('تسویه اعتبار ثبت شد', 'رسید ' + receipt.id + ' و مانده بدهی در کیف پول اعتباری قابل مشاهده است.'));
      break;
    }
    case 'generate': {
      if (state.stage !== 'active') fail('ابتدا عضویت خود را تکمیل کنید.');
      if (!state.code) {
        do { state.code = 'TT-' + token(3).toUpperCase(); } while (accounts.byCode(state.code));
      }
      break;
    }
    case 'transfer': {
      if (state.stage !== 'active') fail('ابتدا عضویت خود را تکمیل کنید.');
      const recipient = accounts.byCode(normalizeCode(data.code));
      const value = amount(data.value, state.wallet);
      if (!recipient || recipient.id === id) fail('کد نماینده مقصد معتبر نیست.');
      const other = JSON.parse(recipient.state);
      if (other.stage !== 'active') fail('حساب نماینده مقصد فعال نیست.');
      transaction(state, 'انتقال به ' + other.profile.company, -value);
      transaction(other, 'انتقال از ' + state.profile.company, value);
      other.notifications.unshift(notice('انتقال پاداش دریافت شد', 'مبلغ به کیف پول شما افزوده شد.'));
      accounts.save(recipient.id, other);
      break;
    }
    case 'grant': {
      if (state.stage !== 'active') fail('ابتدا عضویت خود را تکمیل کنید.');
      const name = bounded(data.name);
      const mobile = ascii(data.mobile).replace(/[\s-]/g, '');
      const item = grantCatalog.find(p => p.id === data.product);
      const type = bounded(data.type);
      const place = location(data);
      if (!name || !/^09\d{9}$/.test(mobile) || !item || !['بازاریاب', 'پذیرنده'].includes(type)) fail('مشخصات ذی‌نفع و محصول را کامل کنید.');
      const qty = amount(data.qty, remainingForGrant(state,item.id));
      state.grants.unshift({ id: 'G-' + token(3).toUpperCase(), type, name, mobile, ...place, product: item.id, item: item.name, qty, total: qty * item.price, date: now() });
      break;
    }
    case 'grant-location': {
      const grant = state.grants.find(item => item.id === data.id);
      if (!grant) fail('واگذاری انتخابی یافت نشد.');
      const place = location(data);
      for (const item of state.grants) {
        if (item.mobile === grant.mobile && item.type === grant.type) Object.assign(item, place);
      }
      break;
    }
    case 'ticket': {
      const subject = bounded(data.subject);
      const message = bounded(data.message, 1800);
      if (!subject || !message) fail('عنوان و متن پیام را وارد کنید.');
      state.tickets.unshift({ id: 'TK-' + token(3).toUpperCase(), subject, date: now(), messages: [{ author: 'شما', text: message, date: now() }, { author: 'سامانه پشتیبانی', text: 'تیکت ثبت شد و در صف بررسی تیم فروش قرار گرفت.', date: now() }] });
      break;
    }
    case 'reply': {
      const ticket = state.tickets.find(t => t.id === data.id);
      const message = bounded(data.message, 1800);
      if (!ticket || !message) fail('تیکت یا متن پیام معتبر نیست.');
      ticket.messages.push({ author: 'شما', text: message, date: now() });
      break;
    }
    case 'read': {
      state.notifications.forEach(n => { if (!data.id || n.id === data.id) n.read = true; });
      break;
    }
    default: fail('عملیات نامعتبر است.');
  }
  return state;
}
export function snapshot(id, state, accounts) {
  const referrals = [];
  for (const row of accounts.referrals(id)) {
    const other = JSON.parse(row.state);
    const total = other.orders.reduce((sum,o) => sum + o.total, 0);
    referrals.push({ id: accounts.accountHandle(row.id), city: other.profile.city, province: other.profile.province, name: other.profile.company, stage: other.stage, orders: other.orders.length, purchases: other.orders.map(({ date, total }) => ({ date, total })), total, reward: other.orders.reduce((sum,o) => sum + Math.floor(o.total * 0.005), 0) });
  }
  const { referrer, ...visible } = state;
  const settlements = (state.settlements || []).map(({ requestId, ...receipt }) => receipt);
  const availableForGrant = grantCatalog.map(p => ({ id:p.id, name:p.name, available:remainingForGrant(state,p.id) })).filter(p => p.available > 0);
  return { ...visible, referrals, products, settlements, availableForGrant };
}
