const express = require('express');
const { db }  = require('../db/database');
const { authMiddleware, managerOrAbove } = require('../middleware/auth');

const router = express.Router();

function timeAgo(dateStr) {
  const d = (Date.now() - new Date(dateStr).getTime()) / 60000;
  if (d < 1)    return 'Just now';
  if (d < 60)   return `${Math.floor(d)}m ago`;
  if (d < 1440) return `${Math.floor(d / 60)}h ago`;
  return `${Math.floor(d / 1440)}d ago`;
}

router.get('/', authMiddleware, (req, res) => {
  const { severity, status, limit = 50, offset = 0 } = req.query;
  let rows = db.getStore().incidents
    .filter(i => (!severity || i.severity === severity) && (!status || i.status === status))
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  const total = rows.length;
  rows = rows.slice(+offset, +offset + +limit).map(i => ({ ...i, timeAgo: timeAgo(i.created_at) }));
  res.json({ incidents: rows, total });
});

router.get('/:id', authMiddleware, (req, res) => {
  const inc = db.findOne('incidents', { id: +req.params.id });
  if (!inc) return res.status(404).json({ error: 'Incident not found' });
  res.json(inc);
});

router.post('/', authMiddleware, managerOrAbove, (req, res) => {
  const { title, zone, severity, status, location, responders, displaced, description } = req.body;
  if (!title || !zone || !severity) return res.status(400).json({ error: 'title, zone, severity required' });
  const inc = db.insert('incidents', {
    title, zone, severity, status: status || 'active',
    location: location || '', responders: +responders || 0,
    displaced: +displaced || 0, description: description || '',
  });
  res.status(201).json(inc);
});

router.patch('/:id', authMiddleware, managerOrAbove, (req, res) => {
  const existing = db.findOne('incidents', { id: +req.params.id });
  if (!existing) return res.status(404).json({ error: 'Incident not found' });
  const changes = {};
  ['title','zone','severity','status','responders','displaced','description'].forEach(k => {
    if (req.body[k] !== undefined) changes[k] = req.body[k];
  });
  res.json(db.update('incidents', req.params.id, changes));
});

router.delete('/:id', authMiddleware, managerOrAbove, (req, res) => {
  if (!db.findOne('incidents', { id: +req.params.id })) return res.status(404).json({ error: 'Incident not found' });
  db.delete('incidents', req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;
