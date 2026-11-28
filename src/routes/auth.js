const express = require('express');
const { rateLimit } = require('express-rate-limit');
const authController = require('../controllers/auth.controller');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// Limita los intentos fallidos para frenar ataques de fuerza bruta
const attemptsLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  skipSuccessfulRequests: true,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Demasiados intentos. Espera unos minutos y vuelve a probar',
    data: null
  }
});

router.post('/register', attemptsLimiter, authController.register);
router.post('/login', attemptsLimiter, authController.login);
router.get('/me', authenticate, authController.me);

module.exports = router;
