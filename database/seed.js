// Carga categorías, productos y usuarios de prueba. Puede ejecutarse varias veces.
const bcrypt = require('bcryptjs');
const sequelize = require('../src/config/database');
const ensureSchema = require('../src/database/ensureSchema');
const { Role, User, Category, Product } = require('../src/models');
const catalog = require('./catalog');

const seedCategories = async () => {
  const ids = {};
  for (const nombre of catalog.categories) {
    const [category] = await Category.findOrCreate({ where: { nombre } });
    ids[nombre] = category.id;
  }
  return ids;
};

const seedProducts = async (categoryIds) => {
  let created = 0;
  let completed = 0;

  for (const { category, ...data } of catalog.products) {
    const product = await Product.findOne({ where: { nombre: data.nombre } });

    if (!product) {
      await Product.create({ ...data, categoryId: categoryIds[category] });
      created += 1;
      continue;
    }

    // Completa solo lo que falte; no sobrescribe cambios hechos por el usuario
    const missing = {};
    if (!product.imageUrl) missing.imageUrl = data.imageUrl;
    if (!product.categoryId) missing.categoryId = categoryIds[category];
    if (!product.descripcion) missing.descripcion = data.descripcion;

    if (Object.keys(missing).length > 0) {
      await product.update(missing);
      completed += 1;
    }
  }

  console.log(`Productos creados: ${created} · completados: ${completed}`);
};

// Las credenciales se leen del entorno para no publicarlas en el repositorio
const seedUser = async (nombre, email, password, roleName) => {
  if (!email || !password) {
    console.log(`Usuario ${roleName} omitido: define SEED_${roleName}_EMAIL y SEED_${roleName}_PASSWORD`);
    return;
  }

  const role = await Role.findOne({ where: { name: roleName } });
  const normalized = email.trim().toLowerCase();

  if (await User.findOne({ where: { email: normalized } })) {
    console.log(`Usuario ${roleName} ya existe`);
    return;
  }

  await User.create({
    nombre,
    email: normalized,
    passwordHash: await bcrypt.hash(password, 12),
    roleId: role.id
  });
  console.log(`Usuario ${roleName} creado`);
};

const seed = async () => {
  try {
    await ensureSchema();
    await seedProducts(await seedCategories());

    const { env } = process;
    await seedUser('Administrador', env.SEED_ADMIN_EMAIL, env.SEED_ADMIN_PASSWORD, Role.NAMES.ADMIN);
    await seedUser('Cliente Demo', env.SEED_CUSTOMER_EMAIL, env.SEED_CUSTOMER_PASSWORD, Role.NAMES.CUSTOMER);
  } catch (error) {
    console.error('Error al insertar los datos de prueba:', error.message);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
};

seed();
