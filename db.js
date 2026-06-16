// Simple persistent JSON store (no native deps). Last-write-wins on shared state.
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const seed = require('./seed');

const DATA_FILE = path.join(__dirname, 'data', 'store.json');
const DEFAULT_PASSWORD = 'Contact@123'; // applies to all pre-seeded demo accounts

let store = null;

function ensureDir() {
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function freshStore() {
  const hash = bcrypt.hashSync(DEFAULT_PASSWORD, 10);
  return {
    users: seed.USERS.map(u => ({ ...u, passHash: hash })),
    data: {
      companies: seed.COMPANIES,
      products: seed.PRODUCTS,
      bundles: seed.BUNDLES,
      clients: seed.CLIENTS,
      pipeline: seed.PIPELINE,
      notifications: seed.NOTIFICATIONS,
      industries: seed.INDUSTRIES,
      egyptCompanies: seed.EGYPT_COMPANIES,
      recipients: seed.RECIPIENTS,
    },
  };
}

function load() {
  ensureDir();
  if (fs.existsSync(DATA_FILE)) {
    try {
      store = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
      return;
    } catch (e) {
      console.error('Corrupt store, reseeding:', e.message);
    }
  }
  store = freshStore();
  save();
}

function save() {
  ensureDir();
  const tmp = DATA_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(store, null, 2));
  fs.renameSync(tmp, DATA_FILE);
}

function getStore() {
  if (!store) load();
  return store;
}

// Public projection of a user (no secrets).
function publicUser(u) {
  if (!u) return null;
  const { passHash, ...rest } = u;
  return rest;
}

module.exports = { getStore, save, publicUser, bcrypt, DEFAULT_PASSWORD };
