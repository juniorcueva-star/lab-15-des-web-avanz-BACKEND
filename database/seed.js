// Ejecuta database/seed.sql en la base de datos configurada en el archivo .env
const fs = require('fs');
const path = require('path');
const sequelize = require('../src/config/database');
const Product = require('../src/models/Product');

const seed = async () => {
  try {
    await Product.sync();

    if (await Product.count() > 0) {
      console.log('La tabla products ya tiene datos, no se insertó nada');
      return;
    }

    const sql = fs.readFileSync(path.join(__dirname, 'seed.sql'), 'utf8');
    await sequelize.query(sql);
    console.log(`Datos de prueba insertados: ${await Product.count()} productos`);
  } catch (error) {
    console.error('Error al insertar los datos de prueba:', error.message);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
};

seed();
