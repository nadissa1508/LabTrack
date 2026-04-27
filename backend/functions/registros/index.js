const express = require('express');
const router = express.Router();

/**
 * POST /registros/entrada
 * Register entry for user (colaborador, estudiante, or visitante)
 */
router.post('/entrada', async (req, res) => {
  try {
    // TODO: Implement entry registration
    res.json({ message: 'Entry registered successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST /registros/salida
 * Register exit for user
 */
router.post('/salida', async (req, res) => {
  try {
    // TODO: Implement exit registration
    res.json({ message: 'Exit registered successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
