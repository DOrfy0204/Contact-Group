const express = require('express');
const cookieParser = require('cookie-parser');
const crypto = require('crypto');
const path = require('path');
const nodemailer = require('nodemailer');
const { getStore, save, publicUser, bcrypt } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

// ---- Admin email notifications ----
// A real SMTP transport is created only when SMTP_HOST is configured via env.
// Without it, admin alerts still appear in-app and are logged server-side.
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'Doaa.Orfy@contact.eg';
let mailer = null;
if (process.env.SMTP_HOST) {
  mailer = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587', 10),
    secure: process.env.SMTP_SECURE === 'true',
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });
  console.log('SMTP configured — admin emails will be sent to', ADMIN_EMAIL);
} else {
  console.log('SMTP not configured — admin alerts are in-app + logged (set SMTP_HOST to enable real email).');
}

app.use(express.json({ limit: '4mb' }));
app.use(cookieParser());

// ---- In-memory sessions (token -> userId). Lost on restart; users re-login. ----
const sessions = new Map();
function newSession(userId) {
  const token = crypto.randomBytes(24).toString('hex');
  sessions.set(token, userId);
  return token;
}
function currentUser(req) {
  const token = req.cookies && req.cookies.cg_session;
  if (!token) return null;
  const userId = sessions.get(token);
  if (!userId) return null;
  return getStore().users.find(u => u.id === userId) || null;
}
function requireAuth(req, res, next) {
  const u = currentUser(req);
  if (!u) return res.status(401).json({ error: 'Not authenticated' });
  req.user = u;
  next();
}

// ---- Helpers ----
function slugId(prefix) {
  return prefix + '_' + crypto.randomBytes(5).toString('hex');
}

// =================== AUTH ===================

// Register a new Relationship Manager account.
app.post('/api/register', (req, res) => {
  const { name, username, email, department, jobTitle, password, confirm } = req.body || {};
  const store = getStore();

  if (!name || !username || !email || !department || !password) {
    return res.status(400).json({ error: 'All fields except Job Title are required.' });
  }
  if (username.trim().length < 3) {
    return res.status(400).json({ error: 'Username must be at least 3 characters.' });
  }
  if (password.length < 8 || !/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
    return res.status(400).json({ error: 'Password needs 8+ characters, one uppercase letter, and one number.' });
  }
  if (confirm !== undefined && password !== confirm) {
    return res.status(400).json({ error: 'Passwords do not match.' });
  }
  const uname = username.trim().toLowerCase();
  if (store.users.some(u => u.username && u.username.toLowerCase() === uname)) {
    return res.status(409).json({ error: 'That username is already taken.' });
  }
  const company = store.data.companies.find(c => c.code === department || c.id === department);
  if (!company) return res.status(400).json({ error: 'Invalid department.' });

  const user = {
    id: slugId('u'),
    name: name.trim(),
    role: 'RM',
    companyId: company.id,
    email: email.trim(),
    username: uname,
    jobTitle: (jobTitle || 'Relationship Manager').trim(),
    passHash: bcrypt.hashSync(password, 10),
  };
  store.users.push(user);
  save();

  const token = newSession(user.id);
  res.cookie('cg_session', token, { httpOnly: true, sameSite: 'lax' });
  res.json({ user: publicUser(user) });
});

app.post('/api/login', (req, res) => {
  const { username, password } = req.body || {};
  const store = getStore();
  const uname = (username || '').trim().toLowerCase();
  const user = store.users.find(u => u.username && u.username.toLowerCase() === uname);
  if (!user || !bcrypt.compareSync(password || '', user.passHash)) {
    return res.status(401).json({ error: 'Invalid username or password.' });
  }
  const token = newSession(user.id);
  res.cookie('cg_session', token, { httpOnly: true, sameSite: 'lax' });
  res.json({ user: publicUser(user) });
});

app.post('/api/logout', (req, res) => {
  const token = req.cookies && req.cookies.cg_session;
  if (token) sessions.delete(token);
  res.clearCookie('cg_session');
  res.json({ ok: true });
});

app.get('/api/me', (req, res) => {
  const u = currentUser(req);
  if (!u) return res.status(401).json({ error: 'Not authenticated' });
  res.json({ user: publicUser(u) });
});

// =================== STATE ===================

// Full snapshot the SPA needs after login.
app.get('/api/state', requireAuth, (req, res) => {
  const store = getStore();
  res.json({
    me: publicUser(req.user),
    users: store.users.map(publicUser),
    companies: store.data.companies,
    products: store.data.products,
    bundles: store.data.bundles,
    clients: store.data.clients,
    pipeline: store.data.pipeline,
    notifications: store.data.notifications,
    industries: store.data.industries || [],
    egyptCompanies: store.data.egyptCompanies || [],
    recipients: store.data.recipients || [],
    adminEmailLog: (req.user.role === 'Admin') ? (store.data.adminEmailLog || []) : [],
    smtpConfigured: !!mailer,
  });
});

// Egypt company lookup for the prospect-name dropdown.
// Tries the live OpenCorporates reconciliation API (Egypt jurisdiction); falls
// back to the seeded Egypt company list. Always returns a clean array of names.
app.get('/api/companies/search', requireAuth, async (req, res) => {
  const q = (req.query.q || '').toString().trim();
  const store = getStore();
  const seedList = store.data.egyptCompanies || [];
  if (!q) return res.json({ source: 'seed', results: seedList.slice(0, 15).map(c => ({ name: c.name, crn: c.crn || '', jurisdiction: 'eg' })) });

  // 1) Live OpenCorporates reconciliation (Egypt). Token optional via env.
  try {
    const token = process.env.OPENCORPORATES_API_TOKEN;
    const url = 'https://opencorporates.com/reconcile/eg?query=' + encodeURIComponent(q) +
      (token ? '&api_token=' + encodeURIComponent(token) : '');
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 6000);
    const r = await fetch(url, { signal: ctrl.signal, headers: { 'Accept': 'application/json' } });
    clearTimeout(timer);
    if (r.ok) {
      const data = await r.json();
      const results = (data.result || []).slice(0, 10).map(x => ({
        name: x.name, crn: (x.id || '').toString().replace(/^.*\//, ''), jurisdiction: 'eg', verified: true,
      }));
      if (results.length) return res.json({ source: 'opencorporates', results });
    }
  } catch (e) { /* fall through to seed */ }

  // 2) Fallback: filter the seeded Egypt list.
  const ql = q.toLowerCase();
  const results = seedList.filter(c => c.name.toLowerCase().includes(ql)).slice(0, 12)
    .map(c => ({ name: c.name, crn: c.crn || '', jurisdiction: 'eg' }));
  res.json({ source: 'seed', results });
});

// Persist the mutable shared state (clients / pipeline / notifications).
// POST is an alias used by navigator.sendBeacon on page unload.
function saveState(req, res) {
  const store = getStore();
  const { clients, pipeline, notifications, industries, products, egyptCompanies, recipients } = req.body || {};
  if (Array.isArray(clients)) store.data.clients = clients;
  if (Array.isArray(pipeline)) store.data.pipeline = pipeline;
  if (Array.isArray(notifications)) store.data.notifications = notifications;
  // Admin/HoP-editable reference lists
  if (Array.isArray(industries)) store.data.industries = industries;
  if (Array.isArray(products)) store.data.products = products;
  if (Array.isArray(egyptCompanies)) store.data.egyptCompanies = egyptCompanies;
  if (Array.isArray(recipients)) store.data.recipients = recipients;
  save();
  res.json({ ok: true });
}
app.put('/api/state', requireAuth, saveState);
app.post('/api/state', requireAuth, saveState);

// Admin email notification — called whenever any user submits a request.
// Logs the message and sends a real email if SMTP is configured.
app.post('/api/notify-admin', requireAuth, async (req, res) => {
  const { subject, body } = req.body || {};
  const store = getStore();
  store.data.adminEmailLog = store.data.adminEmailLog || [];
  const entry = {
    id: 'mail_' + crypto.randomBytes(4).toString('hex'),
    to: ADMIN_EMAIL,
    from: req.user.email || req.user.username,
    subject: subject || '(no subject)',
    body: body || '',
    at: new Date().toISOString(),
    sent: false,
  };
  if (mailer) {
    try {
      await mailer.sendMail({
        from: process.env.SMTP_FROM || ('Contact Group Platform <' + (process.env.SMTP_USER || 'no-reply@contact.eg') + '>'),
        to: ADMIN_EMAIL, subject: entry.subject, text: entry.body,
      });
      entry.sent = true;
    } catch (e) { entry.error = e.message; }
  }
  store.data.adminEmailLog.unshift(entry);
  if (store.data.adminEmailLog.length > 500) store.data.adminEmailLog.length = 500;
  save();
  res.json({ ok: true, sent: entry.sent });
});

// Admin: create an employee login account (also becomes a notification recipient).
app.post('/api/users', requireAuth, (req, res) => {
  if (req.user.role !== 'Admin') return res.status(403).json({ error: 'Admin only.' });
  const { name, email, group } = req.body || {};
  if (!name || !email) return res.status(400).json({ error: 'Name and email are required.' });
  const store = getStore();
  let username = email.split('@')[0].toLowerCase();
  let n = 1;
  while (store.users.some(u => u.username === username)) username = email.split('@')[0].toLowerCase() + (++n);
  const user = {
    id: 'e_' + crypto.randomBytes(4).toString('hex'),
    name: name.trim(), role: 'Employee', companyId: null, email: email.trim(),
    username, jobTitle: group || 'Employee', group: group || 'Branch Manager',
    passHash: bcrypt.hashSync('Contact@123', 10),
  };
  store.users.push(user);
  store.data.recipients = store.data.recipients || [];
  store.data.recipients.push({ id: user.id, name: user.name, email: user.email, group: user.group });
  save();
  res.json({ user: publicUser(user) });
});

// ---- Static SPA ----
app.use(express.static(path.join(__dirname, 'public')));
app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));

app.listen(PORT, () => console.log(`Contact Group Platform running on http://localhost:${PORT}`));
