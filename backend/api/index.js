const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('../src/routes/auth');
const dashboardRoutes = require('../src/routes/dashboard');
const incidentRoutes = require('../src/routes/incidents');
const resourceRoutes = require('../src/routes/resources');
const userRoutes = require('../src/routes/users');
const securityRoutes = require('../src/routes/security');

const { initDB } = require('../src/db/database');
const { seedDB } = require('../src/db/seed');

const app = express();

// Initialize database
initDB();
seedDB();

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/api/health', (_req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/incidents', incidentRoutes);
app.use('/api/resources', resourceRoutes);
app.use('/api/users', userRoutes);
app.use('/api/security', securityRoutes);

// Root route
app.get('/', (_req, res) => {
  res.json({ message: 'NextGen WebApplication API', version: '1.0.0' });
});

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err, _req, res, _next) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal server error', message: err.message });
});

module.exports = app;
