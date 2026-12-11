import { apply, bounded, fail, fresh, notice, snapshot } from './domain.js';

const base = new URL('./', document.baseURI);
const storageKey = 'tosan-partners:' + base.pathname;
const demoCode = new URLSearchParams(location.search).get('demo') || '';
const accountId = demoCode === 'signup' ? 'signup' : /^TT-[0-9A-F]{6}$/i.test(demoCode) ? 'invite-' + demoCode.toUpperCase() : 'primary';

function readRecords() {
  const serialized = localStorage.getItem(storageKey);
  return serialized ? JSON.parse(serialized) : {};
}

function accountStore(records) {
  function row(id) {
    return Object.hasOwn(records,id) ? { id, state:JSON.stringify(records[id]) } : undefined;
  }
  return {
    lookup: row,
    byCode: code => row(Object.keys(records).find(id => records[id].code && records[id].code === code)),
    save: (id, state) => { records[id] = state; },
    // The browser demo validates the selected files but retains only their names.
    saveDocument: () => {},
    referrals: id => Object.keys(records).filter(key => records[key].referrer === id).map(row),
    accountHandle: id => id,
  };
}

function demoDesk(records) {
  return Object.entries(records)
    .filter(([,state]) => state.tickets.length || !state.demo && state.stage !== 'profile')
    .map(([id,state]) => ({ id, company:state.profile.company, stage:state.stage, tickets:state.tickets }));
}

function replyOrNotify(records, body) {
  const id = body.account;
  if (!Object.hasOwn(records,id)) fail('نماینده یافت نشد.');
  const current = records[id];
  const message = bounded(body.message,1800);
  if (!message) fail('متن پیام را وارد کنید.');
  if (body.action === 'reply') {
    const ticket = current.tickets.find(t => t.id === body.ticket);
    if (!ticket) fail('تیکت یافت نشد.');
    ticket.messages.push({ author:'تیم فروش آزمایشی', text:message, date:new Date().toISOString() });
    current.notifications.unshift(notice('پاسخ جدید پشتیبانی فروش',ticket.subject));
    return;
  }
  const title = bounded(body.title);
  if (body.action !== 'notice' || !title) fail('عنوان اعلان را وارد کنید.');
  current.notifications.unshift(notice(title,message));
}

async function change(path, body) {
  const records = readRecords();
  const accounts = accountStore(records);
  if (!Object.hasOwn(records,accountId)) accounts.save(accountId,fresh(accountId === 'primary'));
  if (path === 'operations') {
    if (body) replyOrNotify(records,body);
    localStorage.setItem(storageKey,JSON.stringify(records));
    return { status:200, data:{ accounts:demoDesk(records) } };
  }
  if (path !== 'action' && path !== 'state') return { status:404, data:{ error:'مسیر در دسترس نیست.' } };
  let state = structuredClone(records[accountId]);
  if (path === 'action') {
    state = apply(accountId,state,body.action,body.data || {},accounts);
    if (body.action === 'sign') {
      const payload = JSON.stringify({ contract:state.contract, profile:state.profile });
      const digest = await crypto.subtle.digest('SHA-256',new TextEncoder().encode(payload));
      state.contract.fingerprint = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2,'0')).join('');
    }
    accounts.save(accountId,state);
  }
  localStorage.setItem(storageKey,JSON.stringify(records));
  return { status:200, data:snapshot(accountId,state,accounts) };
}

export async function handle(path, body) {
  try {
    if (path === 'operations/logout') return { status:200, data:{} };
    if (navigator.locks) return await navigator.locks.request(storageKey,() => change(path,body));
    return await change(path,body);
  } catch (error) {
    return { status:400, data:{ error:error.message || 'عملیات آزمایشی انجام نشد.' } };
  }
}
