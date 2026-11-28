require('dotenv').config();

// Dominios del frontend autorizados (en producción, el de Vercel).
// Se admiten varios separados por comas en FRONTEND_URL.
const configuredOrigins = (process.env.FRONTEND_URL || '')
  .split(',')
  .map((origin) => origin.trim().replace(/\/+$/, ''))
  .filter(Boolean);

const localOrigins = process.env.NODE_ENV === 'production' ? [] : ['http://localhost:3000'];

const allowedOrigins = new Set([...configuredOrigins, ...localOrigins]);

const corsOptions = {
  origin(origin, callback) {
    // Las peticiones sin cabecera Origin (servidor a servidor, Postman) no usan CORS
    callback(null, !origin || allowedOrigins.has(origin));
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

module.exports = { corsOptions, allowedOrigins };
