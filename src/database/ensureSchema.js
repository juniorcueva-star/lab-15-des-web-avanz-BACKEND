const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const { Role, User, Category, Product } = require('../models');

// Columnas que se agregan a la tabla products creada en el laboratorio
const addMissingProductColumns = async () => {
  const queryInterface = sequelize.getQueryInterface();
  const columns = await queryInterface.describeTable('products');

  if (!columns.imageUrl) {
    await queryInterface.addColumn('products', 'imageUrl', {
      type: DataTypes.STRING(500),
      allowNull: true
    });
  }

  if (!columns.categoryId) {
    await queryInterface.addColumn('products', 'categoryId', {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: { model: 'categories', key: 'id' },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL'
    });
  }
};

// Crea las tablas y columnas que falten sin borrar los datos existentes
const ensureSchema = async () => {
  await Role.sync();
  await User.sync();
  await Category.sync();
  await Product.sync();
  await addMissingProductColumns();

  for (const name of Object.values(Role.NAMES)) {
    await Role.findOrCreate({ where: { name } });
  }
};

module.exports = ensureSchema;
