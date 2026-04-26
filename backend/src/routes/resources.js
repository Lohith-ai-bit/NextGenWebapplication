const express = require('express');
const { db }  = require('../db/database');
const { authMiddleware, managerOrAbove } = require('../middleware/auth');

const router = express.Router();

router.get('/', authMiddleware, (_req, res) =>
  res.json(db.getStore().resources)
);

router.get('/approvals', authMiddleware, (_req, res) =>
  res.json(db.getStore().approvals.slice().sort((a,b) => new Date(b.requested_at)-new Date(a.requested_at)))
);

router.patch('/approvals/:id', authMiddleware, managerOrAbove, (req, res) => {
  const { status } = req.body;
  if (!['approved','rejected','pending'].includes(status)) return res.status(400).json({ error:'Invalid status' });
  const row = db.findOne('approvals', { id: +req.params.id });
  if (!row) return res.status(404).json({ error:'Approval not found' });
  res.json(db.update('approvals', req.params.id, { status }));
});

router.post('/', authMiddleware, managerOrAbove, (req, res) => {
  const { name, icon, category, deployed, standby, maintenance, total, unit } = req.body;
  if (!name) return res.status(400).json({ error:'name required' });
  const r = db.insert('resources', { name, icon:icon||'📦', category:category||'general',
    deployed:+deployed||0, standby:+standby||0, maintenance:+maintenance||0, total:+total||0, unit:unit||'units' });
  res.status(201).json(r);
});

router.patch('/:id', authMiddleware, managerOrAbove, (req, res) => {
  if (!db.findOne('resources', { id: +req.params.id })) return res.status(404).json({ error:'Resource not found' });
  const changes = {};
  ['deployed','standby','maintenance'].forEach(k => { if (req.body[k] !== undefined) changes[k] = req.body[k]; });
  res.json(db.update('resources', req.params.id, changes));
});

module.exports = router;
