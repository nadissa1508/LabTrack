const functions = require('firebase-functions');
const admin = require('firebase-admin');
const express = require('express');
const cors = require('cors');

// Initialize Firebase Admin
admin.initializeApp();

// Create Express app
const app = express();

// Middleware
app.use(cors({ origin: true }));
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'LabTrack Backend is running' });
});

// Import route handlers
const registrosRoutes = require('./functions/registros');
const usuariosRoutes = require('./functions/usuarios');
const proyectosRoutes = require('./functions/proyectos');
const reportesRoutes = require('./functions/reportes');

// Use routes
app.use('/registros', registrosRoutes);
app.use('/usuarios', usuariosRoutes);
app.use('/proyectos', proyectosRoutes);
app.use('/reportes', reportesRoutes);

// Error handling
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
  });
});

// Export the Express app as a Cloud Function
exports.api = functions.https.onRequest(app);
