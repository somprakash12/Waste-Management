// ============================================================
//  server/index.js  –  Main entry point for the backend server
// ============================================================

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

// Import route files
const authRoutes   = require('./routes/auth');
const reportRoutes = require('./routes/reports');

const app = express();

// ──────────────────────────────────────────────────────────
// MIDDLEWARE
// ──────────────────────────────────────────────────────────

// Only enable CORS in development (in production, frontend is served from same origin)
if (process.env.NODE_ENV !== 'production') {
  app.use(cors());
}

app.use(express.json());                  // Parse JSON request bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

// Serve uploaded images as static files
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Serve the frontend HTML files (public folder)
app.use(express.static(path.join(__dirname, '../public')));

// ──────────────────────────────────────────────────────────
// ROUTES
// ──────────────────────────────────────────────────────────
app.use('/api/auth',    authRoutes);    // /api/auth/register, /api/auth/login
app.use('/api/reports', reportRoutes);  // /api/reports/...

// Fallback: serve index.html for any unknown route (SPA support)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// ──────────────────────────────────────────────────────────
// CONNECT TO MONGODB & START SERVER
// ──────────────────────────────────────────────────────────
const PORT     = process.env.PORT     || 5000;
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅  MongoDB connected successfully');
    app.listen(PORT, () => {
      console.log(`🚀  Server running at http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('❌  MongoDB connection error:', err.message);
    process.exit(1);
  });
