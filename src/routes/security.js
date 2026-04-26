const express = require('express');
const { db }  = require('../db/database');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

router.get('/threats', authMiddleware, (_req, res) => {
  res.json({
    threatsBlocked: 1847, newToday: 23, authRequests: 5230,
    uptime: 99.97, encryptedTransfers: 100, aiThreatScore: 78, threatLevel: 'High Risk',
    threats: db.getStore().threats.slice().sort((a,b) => b.percentage - a.percentage)
  });
});

router.get('/architecture', authMiddleware, (_req, res) => {
  res.json([
    { icon:'🔑', title:'JWT Authentication',      desc:'RS256 signed · 15min expiry · refresh tokens',  status:'active'  },
    { icon:'🔐', title:'AES-256 Encryption',      desc:'All PII data encrypted at rest and in transit',  status:'active'  },
    { icon:'🛡',  title:'RBAC (Role-Based Access)', desc:'Admin · Manager · Responder · Viewer',           status:'active'  },
    { icon:'🔒', title:'MFA Enforcement',          desc:'TOTP for admin roles · Email OTP for users',    status:'partial' },
    { icon:'📋', title:'Audit Logging',            desc:'Immutable logs · AWS CloudTrail integrated',     status:'active'  },
  ]);
});

module.exports = router;
