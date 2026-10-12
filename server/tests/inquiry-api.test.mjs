/**
 * Integration tests for POST /api/project-inquiries.
 *
 * Runs against live local servers (see server/README.md → "Testing"):
 *   INQUIRY_BASE        main server                  (default http://127.0.0.1:3300)
 *   INQUIRY_DB          its SQLite database file     (enables storage assertions)
 *   INQUIRY_MAIL_DIR    fake-SMTP capture folder     (enables email assertions)
 *   INQUIRY_RATE_BASE   server with rate_limit.max = 3
 *   INQUIRY_FAILMAIL_BASE / INQUIRY_FAILMAIL_DB   server whose SMTP rejects every recipient
 *   INQUIRY_BADDB_BASE  server whose database cannot be opened
 *
 * Usage: node --test server/tests/inquiry-api.test.mjs
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.INQUIRY_BASE || 'http://127.0.0.1:3300';
const URL_ = (b = BASE) => `${b}/api/project-inquiries`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let sqlite = null;
try {
  sqlite = await import('node:sqlite');
} catch {
  /* storage assertions are skipped on Node versions without node:sqlite */
}
const db = (file) => (sqlite && file ? new sqlite.DatabaseSync(file) : null);

const valid = (over = {}) => ({
  services: ['web-development', 'ai-agents-automation'],
  projectName: 'Booking platform',
  projectDescription:
    'We need a booking website with an AI receptionist that answers customer questions, qualifies new leads and books appointments straight into our team calendar <script>alert(1)</script>.',
  projectTypes: ['new-project'],
  goals: ['automate-work', 'generate-leads'],
  budgetRange: '3000-7500',
  timeline: '1-2-months',
  priority: 'scalability',
  fullName: 'Test Person',
  email: 'Test.Person@Example.TEST',
  companyName: 'Test Co',
  website: 'example.com',
  phone: '+44 20 7946 0000',
  country: 'United Kingdom',
  preferredContact: 'email',
  sourcePage: '/services',
  sourceCta: 'service-ai',
  utmSource: 'newsletter',
  idempotencyKey: randomUUID(),
  elapsedMs: 60000,
  companyFax: '',
  ...over,
});

/** Decode a captured message the way a mail client would (encoded subject, base64 parts). */
function parseMail(raw) {
  const [headers, ...rest] = raw.split('\r\n\r\n');
  const body = rest.join('\r\n\r\n');
  const subj = (headers.match(/^Subject: (.*)$/m) || [])[1] || '';
  const subject = subj.replace(/=\?UTF-8\?B\?([^?]+)\?=/g, (_, b) => Buffer.from(b, 'base64').toString('utf8'));
  const part = (type) => {
    const m = body.split(`Content-Type: ${type}; charset=UTF-8`)[1];
    return m ? Buffer.from(m.split('\r\n\r\n')[1].split('\r\n--')[0].replace(/\r\n/g, ''), 'base64').toString('utf8') : '';
  };
  return { headers, subject, rcpt: (headers.match(/^X-Rcpt: (.*)$/m) || [])[1] || '', text: part('text/plain'), html: part('text/html') };
}

async function post(body,{ base = BASE, headers = {}, raw } = {}) {
  const res = await fetch(URL_(base), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: raw ?? JSON.stringify(body),
  });
  const text = await res.text();
  let json = null;
  try {
    json = JSON.parse(text);
  } catch {
    /* non-JSON */
  }
  return { status: res.status, json, text, headers: res.headers };
}

test('valid inquiry is stored, scored on the server and notifications are sent', async () => {
  const body = valid({ status: 'qualified', leadScore: 99, reference: 'HACKED' });
  const r = await post(body);
  assert.equal(r.status, 201);
  assert.equal(r.json.ok, true);
  assert.match(r.json.reference, /^BSI-\d{6}-[2-9A-HJKMNP-TV-Z]{5}$/);

  const d = db(process.env.INQUIRY_DB);
  if (d) {
    const row = d.prepare('SELECT * FROM project_inquiries WHERE reference = ?').get(r.json.reference);
    assert.ok(row, 'row stored');
    assert.equal(row.status, 'new', 'browser-supplied status ignored');
    assert.equal(row.email, 'Test.Person@example.test', 'domain lower-cased, local part kept');
    assert.deepEqual(JSON.parse(row.services), ['web-development', 'ai-agents-automation']);
    assert.equal(row.source_page, '/services');
    assert.equal(row.source_cta, 'service-ai');
    assert.equal(row.utm_source, 'newsletter');
    assert.equal(row.website, 'example.com', 'website stored as entered');
    // description 120+ chars (2) + goals (2) + budget (1) + timeline (1) + company (1) + 2 services (1)
    assert.equal(row.lead_score, 8, 'score computed server-side, client value ignored');
    assert.equal(row.ip_hash.length, 64, 'IP stored only as a hash');
    const notes = d.prepare('SELECT kind, status FROM inquiry_notifications WHERE inquiry_id = ? ORDER BY id').all(row.id);
    await sleep(800);
    const after = d.prepare('SELECT kind, status FROM inquiry_notifications WHERE inquiry_id = ? ORDER BY id').all(row.id);
    assert.equal(notes.length, 2);
    assert.deepEqual(after.map((n) => [n.kind, n.status]), [['internal', 'sent'], ['confirmation', 'sent']]);
  }

  const dir = process.env.INQUIRY_MAIL_DIR;
  if (dir) {
    await sleep(300);
    const mails = fs.readdirSync(dir).map((f) => parseMail(fs.readFileSync(path.join(dir, f), 'utf8')));
    const forLead = mails.filter((m) => m.text.includes(r.json.reference));
    const internal = forLead.find((m) => m.rcpt.includes('leads@bsi.test'));
    assert.ok(internal, 'internal notification captured');
    assert.equal(internal.subject, 'New Project Inquiry — Booking platform');
    assert.match(internal.headers, /Reply-To: Test\.Person@example\.test/);
    assert.ok(internal.html.includes('&lt;script&gt;'), 'user input escaped in HTML email');
    assert.ok(!internal.html.includes('<script>'), 'no raw script tag');
    const confirmation = forLead.find((m) => m.rcpt.includes('Test.Person@example.test'));
    assert.ok(confirmation, 'client confirmation captured');
    assert.equal(confirmation.subject, "We've received your project inquiry");
    assert.ok(!/respond within|\d+ (hours|days)/i.test(confirmation.text), 'no response-time promise');
  }
});

test('retry with the same idempotency key returns the original reference without a duplicate', async () => {
  const body = valid();
  const a = await post(body);
  const b = await post(body);
  assert.equal(a.status, 201);
  assert.equal(b.status, 200);
  assert.equal(b.json.reference, a.json.reference);
  const d = db(process.env.INQUIRY_DB);
  if (d) {
    const n = d.prepare('SELECT COUNT(*) AS n FROM project_inquiries WHERE idempotency_key = ?').get(body.idempotencyKey).n;
    assert.equal(n, 1);
  }
});

test('a repeat inquiry from the same email (new key) is accepted, not discarded', async () => {
  const a = await post(valid());
  const b = await post(valid());
  assert.equal(a.status, 201);
  assert.equal(b.status, 201);
  assert.notEqual(a.json.reference, b.json.reference);
});

const invalidCases = [
  ['missing name', { fullName: '' }, 'fullName'],
  ['invalid email', { email: 'not-an-email' }, 'email'],
  ['no service', { services: [] }, 'services'],
  ['unknown service id', { services: ['web-development', 'crypto-mining'] }, 'services'],
  ['services wrong type', { services: 'web-development' }, 'services'],
  ['description too short', { projectDescription: 'Need site' }, 'projectDescription'],
  ['description only punctuation', { projectDescription: '!!!!!! ...... ?????? ------ ,,,,,,' }, 'projectDescription'],
  ['description too long', { projectDescription: 'a'.repeat(4001) }, 'projectDescription'],
  ['name too long', { fullName: 'x'.repeat(121) }, 'fullName'],
  ['invalid budget', { budgetRange: '1-million' }, 'budgetRange'],
  ['invalid timeline', { timeline: 'yesterday' }, 'timeline'],
  ['invalid goal', { goals: ['world-domination'] }, 'goals'],
  ['invalid website', { website: 'not a url' }, 'website'],
  ['invalid phone', { phone: 'call me maybe' }, 'phone'],
  ['phone preferred without number', { phone: '', preferredContact: 'phone' }, 'phone'],
];
for (const [name, over, field] of invalidCases) {
  test(`rejects: ${name}`, async () => {
    const r = await post(valid(over));
    assert.equal(r.status, 422);
    assert.equal(r.json.ok, false);
    assert.ok(r.json.errors[field], `error on ${field}`);
    assert.ok(!/PDO|SQL|stack|\.php/i.test(r.text), 'no internals leaked');
  });
}

test('optional fields may be omitted entirely', async () => {
  const r = await post({
    services: ['not-sure'],
    projectDescription: 'I have an idea for an app and would like advice on where to start.',
    fullName: 'Jo Example',
    email: 'jo@example.test',
    idempotencyKey: randomUUID(),
    elapsedMs: 30000,
  });
  assert.equal(r.status, 201);
});

test('malformed requests are rejected with 400', async () => {
  assert.equal((await post(null, { raw: '{not json' })).status, 400);
  assert.equal((await post(valid({ idempotencyKey: 'abc' }))).status, 400);
  assert.equal((await post(valid({ projectDescription: 'x'.repeat(40000) }))).status, 400, 'oversized body');
  const wrongType = await fetch(URL_(), { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: 'hi' });
  assert.equal(wrongType.status, 400);
  const get = await fetch(URL_());
  assert.equal(get.status, 405);
});

test('untrusted attribution values are dropped, not stored', async () => {
  const r = await post(valid({ sourcePage: 'https://evil.example/x', sourceCta: 'DROP TABLE;', utmCampaign: '<b>x</b>' }));
  assert.equal(r.status, 201);
  const d = db(process.env.INQUIRY_DB);
  if (d) {
    const row = d.prepare('SELECT source_page, source_cta, utm_campaign FROM project_inquiries WHERE reference = ?').get(r.json.reference);
    assert.deepEqual({ ...row }, { source_page: null, source_cta: null, utm_campaign: null });
  }
});

test('honeypot and inhumanly fast submissions are not stored', async () => {
  const d = db(process.env.INQUIRY_DB);
  const count = () => (d ? d.prepare('SELECT COUNT(*) AS n FROM project_inquiries').get().n : 0);
  const before = count();
  const hp = await post(valid({ companyFax: 'buy now' }));
  const fast = await post(valid({ elapsedMs: 400 }));
  assert.equal(hp.status, 200);
  assert.equal(hp.json.reference, null);
  assert.equal(fast.status, 200);
  assert.equal(fast.json.reference, null);
  assert.equal(count(), before);
});

test('cross-origin requests are only allowed from configured origins', async () => {
  const evil = await post(valid(), { headers: { Origin: 'https://evil.example' } });
  assert.equal(evil.status, 403);
  const dev = await post(valid(), { headers: { Origin: 'http://localhost:3000' } });
  assert.equal(dev.status, 201);
  assert.equal(dev.headers.get('access-control-allow-origin'), 'http://localhost:3000');
});

test('library files are not reachable over HTTP', async () => {
  for (const p of ['/api/inquiry/Config.php', '/api/inquiry/options.json', '/api/inquiry/cli.php']) {
    const r = await fetch(`${BASE}${p}`);
    assert.ok([403, 404].includes(r.status), `${p} → ${r.status}`);
  }
});

test('rate limiting returns 429 after the configured number of attempts', { skip: !process.env.INQUIRY_RATE_BASE }, async () => {
  const base = process.env.INQUIRY_RATE_BASE;
  const codes = [];
  for (let i = 0; i < 4; i++) codes.push((await post(valid(), { base })).status);
  assert.deepEqual(codes, [201, 201, 201, 429]);
});

test('notification failure keeps the saved lead and records the failure', { skip: !process.env.INQUIRY_FAILMAIL_BASE }, async () => {
  const r = await post(valid(), { base: process.env.INQUIRY_FAILMAIL_BASE });
  assert.equal(r.status, 201, 'visitor still gets success: the inquiry was stored');
  await sleep(1000);
  const d = db(process.env.INQUIRY_FAILMAIL_DB);
  if (d) {
    const row = d.prepare('SELECT id FROM project_inquiries WHERE reference = ?').get(r.json.reference);
    assert.ok(row, 'lead preserved');
    const notes = d.prepare('SELECT status, attempts, last_error FROM inquiry_notifications WHERE inquiry_id = ?').all(row.id);
    assert.ok(notes.length > 0);
    for (const n of notes) {
      assert.equal(n.status, 'failed');
      assert.equal(n.attempts, 1);
      assert.match(n.last_error, /SMTP 550/);
      assert.ok(!/test-pass/.test(n.last_error), 'no credentials in the error');
    }
  }
});

test('database failure returns a generic 503 and never claims success', { skip: !process.env.INQUIRY_BADDB_BASE }, async () => {
  const r = await post(valid(), { base: process.env.INQUIRY_BADDB_BASE });
  assert.equal(r.status, 503);
  assert.equal(r.json.ok, false);
  assert.match(r.json.message, /Your information is still here/);
  assert.ok(!/PDO|SQLSTATE|sqlite|\\|\//i.test(r.json.message), 'no internals leaked');
});
