const express = require('express');
const bcrypt  = require('bcryptjs');
const { db }  = require('../db/database');
const { authMiddleware, adminOnly } = require('../middleware/auth');

const router = express.Router();

router.get('/', authMiddleware, adminOnly, (_req, res) => {
  res.json(db.getStore().users.map(({ password_hash, ...u }) => u));
});

router.post('/', authMiddleware, adminOnly, (req, res) => {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password) return res.status(400).json({ error:'name, email, password required' });
  if (db.findOne('users', { email })) return res.status(409).json({ error:'Email already exists' });
  const { password_hash: _, ...user } = db.insert('users', {
    name, email, password_hash: bcrypt.hashSync(password, 10),
    role: role || 'viewer', status: 'active', last_active: 'Just now'
  });
  res.status(201).json(user);
});

router.patch('/:id', authMiddleware, adminOnly, (req, res) => {
  if (!db.findOne('users', { id: +req.params.id })) return res.status(404).json({ error:'User not found' });
  const changes = {};
  ['name','role','status'].forEach(k => { if (req.body[k] !== undefined) changes[k] = req.body[k]; });
  const { password_hash: _, ...updated } = db.update('users', req.params.id, changes);
  res.json(updated);
});

router.delete('/:id', authMiddleware, adminOnly, (req, res) => {
  if (+req.params.id === req.user.id) return res.status(400).json({ error:'Cannot delete yourself' });
  if (!db.findOne('users', { id: +req.params.id })) return res.status(404).json({ error:'User not found' });
  db.delete('users', req.params.id);
  res.json({ message:'User deleted' });
});

module.exports = router;
