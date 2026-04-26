const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'disasteraid-super-secret-jwt-key-2025';

function authMiddleware(req, res, next) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer '))
    return res.status(401).json({ error: 'Authorization token required' });

  try {
    req.user = jwt.verify(header.split(' ')[1], JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
}

function adminOnly(req, res, next) {
  if (req.user.role !== 'admin')
    return res.status(403).json({ error: 'Admin access required' });
  next();
}

function managerOrAbove(req, res, next) {
  if (!['admin', 'manager'].includes(req.user.role))
    return res.status(403).json({ error: 'Manager access required' });
  next();
}

module.exports = { authMiddleware, adminOnly, managerOrAbove, JWT_SECRET };
