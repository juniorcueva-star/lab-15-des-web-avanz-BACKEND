const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Role = sequelize.define('Role', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(20),
    allowNull: false
  }
}, {
  tableName: 'roles',
  timestamps: false,
  // Índice con nombre fijo: evita índices duplicados al sincronizar
  indexes: [{ name: 'roles_name_unique', unique: true, fields: ['name'] }]
});

Role.NAMES = Object.freeze({
  ADMIN: 'ADMIN',
  CUSTOMER: 'CUSTOMER'
});

module.exports = Role;
