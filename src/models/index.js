const Role = require('./Role');
const User = require('./User');
const Category = require('./Category');
const Product = require('./Product');

Role.hasMany(User, { as: 'users', foreignKey: 'roleId', onDelete: 'RESTRICT' });
User.belongsTo(Role, { as: 'role', foreignKey: 'roleId', onDelete: 'RESTRICT' });

Category.hasMany(Product, { as: 'products', foreignKey: 'categoryId', onDelete: 'SET NULL' });
Product.belongsTo(Category, { as: 'category', foreignKey: 'categoryId', onDelete: 'SET NULL' });

module.exports = { Role, User, Category, Product };
