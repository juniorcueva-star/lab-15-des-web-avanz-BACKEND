const jwt = require('jsonwebtoken');
const authConfig = require('../config/auth');
const { User, Role } = require('../models');

const unauthorized = (res, message) =>
  res.status(401).json({ success: false, message, data: null });

// Verifica el token y carga el usuario con su rol actual
exports.authenticate = async (req, res, next) => {
  const [scheme, token] = (req.headers.authorization || '').split(' ');

  if (scheme !== 'Bearer' || !token) {
    return unauthorized(res, 'Debes iniciar sesión');
  }

  let payload;
  try {
    payload = jwt.verify(token, authConfig.secret, { algorithms: [authConfig.algorithm] });
  } catch {
    return unauthorized(res, 'La sesión no es válida o expiró');
  }

  const user = await User.findByPk(payload.sub, { include: { model: Role, as: 'role' } });

  if (!user) {
    return unauthorized(res, 'El usuario ya no existe');
  }

  req.user = { id: user.id, nombre: user.nombre, email: user.email, role: user.role.name };
  next();
};

// Permite el paso solo a los roles indicados
exports.authorize = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return res.status(403).json({
      success: false,
      message: 'No tienes permisos para realizar esta acción',
      data: null
    });
  }
  next();
};
