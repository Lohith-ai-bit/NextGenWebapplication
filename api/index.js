// Vercel Serverless Function - wraps Express app
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { initDB } = require('../src/db/database');
const { seedDB } = require('../src/db/seed');

const authRoutes      = require('../src/routes/auth');
const dashboardRoutes = require('../src/routes/dashboard');
const incidentRoutes  = require('../src/routes/incidents');
const resourceRoutes  = require('../src/routes/resources');
const userRoutes      = require('../src/routes/users');
const securityRoutes  = require('../src/routes/security');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: '*', credentials: true }));

// Bootstrap DB (in-memory for serverless)
initDB();
seedDB();

// Routes
app.use('/api/auth',      authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/incidents', incidentRoutes);
app.use('/api/resources', resourceRoutes);
app.use('/api/users',     userRoutes);
app.use('/api/security',  securityRoutes);

app.get('/api/health', (_req, res) =>
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
);

// Global error handler
app.use((err, _req, res, _next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;
