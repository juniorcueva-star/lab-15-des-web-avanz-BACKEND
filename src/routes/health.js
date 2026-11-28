const express = require('express');
const router = express.Router();

// Estado público de la API; el frontend lo consulta desde el navegador (CORS)
router.get('/', (req, res) => {
  res.json({ success: true, message: 'API en línea', data: null });
});

module.exports = router;
