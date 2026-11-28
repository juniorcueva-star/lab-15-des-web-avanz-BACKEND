const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const authConfig = require('../config/auth');
const { User, Role } = require('../models');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Hash usado cuando el correo no existe, para que el tiempo de respuesta sea similar
const DUMMY_HASH = bcrypt.hashSync('usuario-inexistente', 12);

const fail = (res, status, message) =>
  res.status(status).json({ success: false, message, data: null });

const buildSession = (user, role) => {
  const profile = { id: user.id, nombre: user.nombre, email: user.email, role };
  const token = jwt.sign(
    { nombre: profile.nombre, email: profile.email, role },
    authConfig.secret,
    { subject: String(user.id), expiresIn: authConfig.expiresIn, algorithm: authConfig.algorithm }
  );
  return { token, user: profile };
};

const readText = (value) => (typeof value === 'string' ? value.trim() : '');

exports.register = async (req, res) => {
  try {
    const nombre = readText(req.body?.nombre);
    const email = readText(req.body?.email).toLowerCase();
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (nombre.length < 2 || nombre.length > 80) {
      return fail(res, 400, 'El nombre debe tener entre 2 y 80 caracteres');
    }
    if (!EMAIL_PATTERN.test(email) || email.length > 120) {
      return fail(res, 400, 'Ingresa un correo válido');
    }
    if (password.length < 8 || Buffer.byteLength(password) > 72) {
      return fail(res, 400, 'La contraseña debe tener entre 8 y 72 caracteres');
    }
    if (await User.findOne({ where: { email } })) {
      return fail(res, 409, 'Ya existe una cuenta con ese correo');
    }

    // El registro público siempre crea clientes: el rol no se toma de la petición
    const role = await Role.findOne({ where: { name: Role.NAMES.CUSTOMER } });
    const user = await User.create({
      nombre,
      email,
      passwordHash: await bcrypt.hash(password, 12),
      roleId: role.id
    });

    res.status(201).json({
      success: true,
      message: 'Cuenta creada correctamente',
      data: buildSession(user, role.name)
    });
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return fail(res, 409, 'Ya existe una cuenta con ese correo');
    }
    console.error('Error al registrar usuario:', error);
    fail(res, 500, 'Error al registrar usuario');
  }
};

exports.login = async (req, res) => {
  try {
    const email = readText(req.body?.email).toLowerCase();
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!email || !password) {
      return fail(res, 400, 'Correo y contraseña son requeridos');
    }

    const user = await User.findOne({ where: { email }, include: { model: Role, as: 'role' } });
    const matches = await bcrypt.compare(password, user ? user.passwordHash : DUMMY_HASH);

    if (!user || !matches) {
      return fail(res, 401, 'Correo o contraseña incorrectos');
    }

    res.json({
      success: true,
      message: 'Sesión iniciada correctamente',
      data: buildSession(user, user.role.name)
    });
  } catch (error) {
    console.error('Error al iniciar sesión:', error);
    fail(res, 500, 'Error al iniciar sesión');
  }
};

exports.me = (req, res) => {
  res.json({ success: true, message: 'Usuario autenticado', data: req.user });
};
