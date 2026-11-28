require('dotenv').config();

const { JWT_SECRET, JWT_EXPIRES_IN = '8h' } = process.env;

if (!JWT_SECRET || JWT_SECRET.length < 32) {
  throw new Error('Define JWT_SECRET en las variables de entorno (mínimo 32 caracteres)');
}

module.exports = {
  secret: JWT_SECRET,
  expiresIn: JWT_EXPIRES_IN,
  algorithm: 'HS256'
};
