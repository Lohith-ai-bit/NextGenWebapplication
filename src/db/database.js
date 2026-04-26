/**
 * Pure-JS JSON file database — no native addons required.
 * Persists data to /data/db.json between restarts.
 */
const fs   = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '../../data');
const DB_FILE  = path.join(DATA_DIR, 'db.json');

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

// ── In-memory store ──────────────────────────────────────────────────────────
let store = {
  users:     [],
  incidents: [],
  resources: [],
  approvals: [],
  threats:   [],
  seeded:    false,
  _nextId:   { users:1, incidents:1, resources:1, approvals:1, threats:1 }
};

// ── Persistence helpers ──────────────────────────────────────────────────────
function save() {
  try { fs.writeFileSync(DB_FILE, JSON.stringify(store, null, 2)); }
  catch (e) { console.error('DB write error:', e.message); }
}

function load() {
  if (fs.existsSync(DB_FILE)) {
    try { store = JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); }
    catch (e) { console.error('DB read error:', e.message); }
  }
}

// ── Generic table helpers ────────────────────────────────────────────────────
function nextId(table) {
  if (!store._nextId[table]) store._nextId[table] = 1;
  const id = store._nextId[table]++;
  save();
  return id;
}

const db = {
  // Read
  findAll: (table, filter = {}) => {
    return store[table].filter(row =>
      Object.entries(filter).every(([k, v]) => row[k] === v)
    );
  },
  findOne: (table, filter) => {
    return store[table].find(row =>
      Object.entries(filter).every(([k, v]) => row[k] === v)
    ) || null;
  },
  count: (table, filter = {}) => db.findAll(table, filter).length,

  // Write
  insert: (table, data) => {
    const row = { id: nextId(table), ...data, created_at: new Date().toISOString() };
    store[table].push(row);
    save();
    return row;
  },
  update: (table, id, changes) => {
    const idx = store[table].findIndex(r => r.id === +id);
    if (idx === -1) return null;
    store[table][idx] = { ...store[table][idx], ...changes, updated_at: new Date().toISOString() };
    save();
    return store[table][idx];
  },
  delete: (table, id) => {
    const idx = store[table].findIndex(r => r.id === +id);
    if (idx === -1) return false;
    store[table].splice(idx, 1);
    save();
    return true;
  },

  // Advanced query
  query: (table, { where = {}, orderByDesc = null, limit = 1000, offset = 0 } = {}) => {
    let rows = db.findAll(table, where);
    if (orderByDesc) rows = rows.sort((a, b) => new Date(b[orderByDesc]) - new Date(a[orderByDesc]));
    return rows.slice(offset, offset + limit);
  },

  getStore: () => store,
  isSeeded: () => store.seeded,
  setSeeded: () => { store.seeded = true; save(); },
};

function initDB() {
  load();
  console.log('✅ JSON database ready');
}

module.exports = { db, initDB };
