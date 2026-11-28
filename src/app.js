const express = require('express');
const cors = require('cors');
const { corsOptions } = require('./config/cors');
const healthRouter = require('./routes/health');
const authRouter = require('./routes/auth');
const categoriesRouter = require('./routes/categories');
const productsRouter = require('./routes/products');

const app = express();

// Render coloca la aplicación detrás de un proxy
app.set('trust proxy', 1);
app.disable('x-powered-by');

// Middlewares
app.use(cors(corsOptions));
app.use(express.json({ limit: '100kb' }));

// Rutas
app.use('/api/health', healthRouter);
app.use('/api/auth', authRouter);
app.use('/api/categories', categoriesRouter);
app.use('/api/products', productsRouter);

// Ruta raíz
app.get('/', (req, res) => {
  res.json({ message: 'API E-commerce funcionando' });
});

// Manejo de errores 404
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Errores no controlados (por ejemplo, un JSON mal formado)
app.use((error, req, res, next) => {
  const status = error.status || 500;
  if (status >= 500) console.error('Error no controlado:', error);

  res.status(status).json({
    success: false,
    message: status >= 500 ? 'Error interno del servidor' : 'La petición no es válida',
    data: null
  });
});

module.exports = app;
