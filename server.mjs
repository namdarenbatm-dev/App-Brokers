import http from 'node:http';
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { mkdirSync, readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { apply, bounded, fail, fresh, notice, now, products, snapshot } from './public/domain.js';

const store = process.env.APP_DATA_DIR || '.data';
mkdirSync(store, { recursive: true, mode: 0o700 });
const db = new DatabaseSync(store + '/partners.sqlite');
db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS accounts (id TEXT PRIMARY KEY, code TEXT UNIQUE, state TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS documents (account TEXT, kind TEXT, name TEXT, mime TEXT, bytes BLOB, PRIMARY KEY(account, kind));
`);
const token = (size = 18) => randomBytes(size).toString('hex');
const operationsKey = process.env.APP_OPERATIONS_KEY || '';
const operationsEnabled = operationsKey.length >= 16;
const digest = value => createHash('sha256').update(value).digest();
const signature = payload => createHmac('sha256', operationsKey).update(payload).digest('hex');
function operator(req) {
  const match = req.headers.cookie?.match(/(?:^|; )tosanOps=(\d{13})\.([a-f0-9]{64})(?:;|$)/);
  return operationsEnabled && match && Number(match[1]) > Date.now() &&
    timingSafeEqual(Buffer.from(match[2], 'hex'), Buffer.from(signature(match[1]), 'hex'));
}
const accountHandle = id => createHash('sha256').update(id).digest('hex').slice(0, 32);
const cookieSecure = req => req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : '';

const lookup = db.prepare('SELECT * FROM accounts WHERE id = ?');
const byCode = db.prepare('SELECT * FROM accounts WHERE code = ?');
const write = db.prepare('INSERT INTO accounts VALUES (?, ?, ?) ON CONFLICT(id) DO UPDATE SET code=excluded.code, state=excluded.state');
const save = (id, state) => write.run(id, state.code || null, JSON.stringify(state));
const findReferrals = db.prepare("SELECT id,state FROM accounts WHERE json_extract(state, '$.referrer') = ?");
const saveDocument = db.prepare("INSERT OR REPLACE INTO documents VALUES (?, ?, ?, ?, ?)");
const accounts = {
  lookup: id => lookup.get(id),
  byCode: code => byCode.get(code),
  save,
  saveDocument: (...args) => saveDocument.run(...args),
  referrals: id => findReferrals.iterate(id),
  accountHandle,
};
const contentTypes = {
  'index.html': 'text/html; charset=utf-8',
  'app.css': 'text/css; charset=utf-8',
  'app.js': 'text/javascript; charset=utf-8',
  'geography.js': 'text/javascript; charset=utf-8',
  'api.js': 'text/javascript; charset=utf-8',
  'manifest.webmanifest': 'application/manifest+json',
  ...Object.fromEntries(products.map(p => [p.image.slice(2), 'image/webp'])),
  'assets/hero.webp': 'image/webp',
  'assets/tosan-logo.svg': 'image/svg+xml',
  'assets/app-icon.svg': 'image/svg+xml',
  'assets/iran-provinces.svg': 'image/svg+xml',
  'assets/icon-192.png': 'image/png',
  'assets/icon-512.png': 'image/png',
  'assets/yekan.ttf': 'font/ttf',
  'assets/vazirmatn.woff2': 'font/woff2',
};
function json(res, code, body) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }).end(JSON.stringify(body));
}
async function requestJson(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 8500000) fail('حجم فایل‌های ارسالی بیش از حد مجاز است.');
    chunks.push(chunk);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString()); }
  catch { fail('داده‌های ارسالی معتبر نیست.'); }
}
function operationsList() {
  const accounts = [];
  for (const row of db.prepare('SELECT id,state FROM accounts').iterate()) {
    const current = JSON.parse(row.state);
    if (current.demo && !current.tickets.length || current.stage === 'profile') continue;
    accounts.push({ id:accountHandle(row.id), company:current.profile.company, stage:current.stage, tickets:current.tickets });
  }
  return accounts;
}
async function operations(req, res, path) {
  if (!operationsEnabled) return json(res, 503, { error:'پنل تیم فروش در این اجرا پیکربندی نشده است.' });
  if (req.method === 'GET' && path === '/api/operations') {
    return operator(req) ? json(res, 200, { accounts:operationsList() }) : json(res, 401, { error:'وارد پنل تیم فروش شوید.' });
  }
  if (req.method !== 'POST' || !req.headers['content-type']?.startsWith('application/json')) {
    return json(res, 405, { error:'روش نامعتبر است.' });
  }
  try {
    const data = await requestJson(req);
    if (path === '/api/operations/login') {
      if (!timingSafeEqual(digest(bounded(data.key, 1024)), digest(operationsKey))) {
        return json(res, 401, { error:'کلید ورود معتبر نیست.' });
      }
      const until = String(Date.now() + 8 * 60 * 60 * 1000);
      res.setHeader('Set-Cookie', 'tosanOps=' + until + '.' + signature(until) + '; Path=/api/operations; HttpOnly; SameSite=Strict; Max-Age=28800' + cookieSecure(req));
      return json(res, 200, { accounts:operationsList() });
    }
    if (!operator(req)) return json(res, 401, { error:'وارد پنل تیم فروش شوید.' });
    if (path === '/api/operations/logout') {
      res.setHeader('Set-Cookie', 'tosanOps=; Path=/api/operations; HttpOnly; SameSite=Strict; Max-Age=0' + cookieSecure(req));
      return json(res, 200, {});
    }
    const account = bounded(data.account, 32);
    const row = db.prepare('SELECT id,state FROM accounts').all().find(item => accountHandle(item.id) === account);
    if (!row) fail('نماینده یافت نشد.');
    const current = JSON.parse(row.state);
    const message = bounded(data.message, 1800);
    if (!message) fail('متن پیام را وارد کنید.');
    if (data.action === 'reply') {
      const ticket = current.tickets.find(t => t.id === data.ticket);
      if (!ticket) fail('تیکت یافت نشد.');
      ticket.messages.push({ author:'تیم فروش توسن تکنو', text:message, date:now() });
      current.notifications.unshift(notice('پاسخ جدید پشتیبانی فروش', ticket.subject));
    } else if (data.action === 'notice') {
      const title = bounded(data.title);
      if (!title) fail('عنوان اعلان را وارد کنید.');
      current.notifications.unshift(notice(title, message));
    } else {
      fail('عملیات نامعتبر است.');
    }
    save(row.id, current);
    return json(res, 200, { accounts:operationsList() });
  } catch (error) {
    return json(res, 400, { error:error.message });
  }
}
const server = http.createServer(async (req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'same-origin');
  res.setHeader('Content-Security-Policy', "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; frame-ancestors 'self'; base-uri 'none'");
  const url = new URL(req.url, 'http://localhost');
  if (['/api/operations','/api/operations/login','/api/operations/logout'].includes(url.pathname)) {
    return operations(req, res, url.pathname);
  }
  if (url.pathname === '/api/state' || url.pathname === '/api/action') {
    try {
      if (req.method !== (url.pathname === '/api/state' ? 'GET' : 'POST')) return json(res, 405, { error: 'روش نامعتبر است.' });
      if (req.method === 'POST' && !req.headers['content-type']?.startsWith('application/json')) return json(res, 415, { error: 'فرمت درخواست نامعتبر است.' });
      const body = req.method === 'POST' ? await requestJson(req) : null;
      let id = req.headers.cookie?.match(/(?:^|; )tosan=([a-f0-9]{36})(?:;|$)/)?.[1];
      let row = id && lookup.get(id);
      let state;
      if (!row) {
        id = token();
        state = fresh(true);
        save(id, state);
        res.setHeader('Set-Cookie', 'tosan=' + id + '; Path=/; HttpOnly; SameSite=Strict; Max-Age=2592000' + cookieSecure(req));
      } else {
        state = JSON.parse(row.state);
      }
      if (body) {
        db.exec('BEGIN IMMEDIATE');
        try {
          state = apply(id, state, body.action, body.data || {}, accounts);
          if (body.action === 'sign') {
            state.contract.fingerprint = createHash('sha256').update(JSON.stringify({ contract: state.contract, profile: state.profile })).digest('hex');
          }
          save(id, state);
          db.exec('COMMIT');
        } catch (error) {
          db.exec('ROLLBACK');
          throw error;
        }
      }
      return json(res, 200, snapshot(id, state, accounts));
    } catch (error) {
      if (error.code || !(error instanceof Error) || error.name !== 'Error') {
        console.error(error);
        return json(res, 500, { error: 'خطایی رخ داد. دوباره تلاش کنید.' });
      }
      return json(res, 400, { error: error.message });
    }
  }
  const path = url.pathname === '/' ? 'index.html' : url.pathname.slice(1);
  if (!Object.hasOwn(contentTypes, path) || !['GET', 'HEAD'].includes(req.method)) return res.writeHead(404).end();
  try {
    const body = readFileSync(new URL('./public/' + path, import.meta.url));
    res.writeHead(200, { 'Content-Type': contentTypes[path] }).end(req.method === 'HEAD' ? undefined : body);
  } catch {
    res.writeHead(404).end();
  }
});
server.listen(Number(process.env.PORT || 3000), '0.0.0.0', () => console.log('Tosan Partners ready'));
