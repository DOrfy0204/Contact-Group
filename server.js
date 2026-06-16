const express = require('express');
const cookieParser = require('cookie-parser');
const crypto = require('crypto');
const path = require('path');
const { getStore, save, publicUser, bcrypt } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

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
  });
});

// Persist the mutable shared state (clients / pipeline / notifications).
// POST is an alias used by navigator.sendBeacon on page unload.
function saveState(req, res) {
  const store = getStore();
  const { clients, pipeline, notifications } = req.body || {};
  if (Array.isArray(clients)) store.data.clients = clients;
  if (Array.isArray(pipeline)) store.data.pipeline = pipeline;
  if (Array.isArray(notifications)) store.data.notifications = notifications;
  save();
  res.json({ ok: true });
}
app.put('/api/state', requireAuth, saveState);
app.post('/api/state', requireAuth, saveState);

// ---- Static SPA ----
app.use(express.static(path.join(__dirname, 'public')));
app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));

app.listen(PORT, () => console.log(`Contact Group Platform running on http://localhost:${PORT}`));
