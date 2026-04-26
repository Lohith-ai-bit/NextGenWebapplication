const express = require('express');
const { db }  = require('../db/database');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

router.get('/kpis', authMiddleware, (_req, res) => {
  const activeDisasters  = db.count('incidents', { status: 'active' });
  const criticalAlerts   = db.findAll('incidents', { severity: 'critical', status: 'active' }).length;
  const allActive        = db.findAll('incidents', { status: 'active' });
  const respondersDeployed = allActive.reduce((s, i) => s + (i.responders || 0), 0);
  const oneDayAgo        = new Date(Date.now() - 86400000).toISOString();
  const newToday         = db.getStore().incidents.filter(i => i.created_at > oneDayAgo).length;

  res.json({
    activeDisasters, respondersDeployed, criticalAlerts, newToday,
    aidPackagesSent: 42610,
    monthlyOps: [38,52,44,61,55,70,83,78,65,72,58,91],
    disasterDistribution: [
      { name:'🌊 Floods',      value:34, color:'#3b82f6' },
      { name:'🔥 Wildfires',   value:22, color:'#ef4444' },
      { name:'🌪 Cyclones',    value:18, color:'#f59e0b' },
      { name:'🌍 Earthquakes', value:16, color:'#8b5cf6' },
      { name:'❄ Others',      value:10, color:'#22c55e' },
    ]
  });
});

module.exports = router;
