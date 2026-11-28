const { Product, Category } = require('../models');

const withCategory = { model: Category, as: 'category', attributes: ['id', 'nombre'] };

const fail = (res, status, message) =>
  res.status(status).json({ success: false, message, data: null });

const isEmpty = (value) => value === undefined || value === null || value === '';

const isWebUrl = (value) => {
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol);
  } catch {
    return false;
  }
};

// Valida imageUrl y categoryId. Devuelve un mensaje de error o los campos listos para guardar.
const readExtraFields = async ({ imageUrl, categoryId }) => {
  const fields = {};

  if (imageUrl !== undefined) {
    if (isEmpty(imageUrl)) {
      fields.imageUrl = null;
    } else if (typeof imageUrl !== 'string' || imageUrl.length > 500 || !isWebUrl(imageUrl)) {
      return { error: 'La imagen debe ser una URL http o https válida' };
    } else {
      fields.imageUrl = imageUrl;
    }
  }

  if (categoryId !== undefined) {
    if (isEmpty(categoryId)) {
      fields.categoryId = null;
    } else if (!(await Category.findByPk(categoryId))) {
      return { error: 'La categoría seleccionada no existe' };
    } else {
      fields.categoryId = Number(categoryId);
    }
  }

  return { fields };
};

exports.getAllProducts = async (req, res) => {
  try {
    const { categoryId } = req.query;
    const where = {};

    if (!isEmpty(categoryId)) {
      if (!/^\d+$/.test(categoryId)) {
        return fail(res, 400, 'El filtro categoryId debe ser un número');
      }
      where.categoryId = Number(categoryId);
    }

    const products = await Product.findAll({ where, include: withCategory, order: [['id', 'ASC']] });
    res.json({
      success: true,
      message: 'Productos obtenidos correctamente',
      data: products
    });
  } catch (error) {
    console.error('Error al obtener productos:', error);
    fail(res, 500, 'Error al obtener productos');
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id, { include: withCategory });

    if (!product) {
      return fail(res, 404, 'Producto no encontrado');
    }

    res.json({
      success: true,
      message: 'Producto obtenido correctamente',
      data: product
    });
  } catch (error) {
    console.error('Error al obtener producto:', error);
    fail(res, 500, 'Error al obtener producto');
  }
};

exports.createProduct = async (req, res) => {
  try {
    const { nombre, precio, descripcion } = req.body || {};

    if (!nombre || isEmpty(precio)) {
      return fail(res, 400, 'Nombre y precio son requeridos');
    }

    if (!(Number(precio) > 0)) {
      return fail(res, 400, 'El precio debe ser mayor a 0');
    }

    const extra = await readExtraFields(req.body);
    if (extra.error) {
      return fail(res, 400, extra.error);
    }

    const product = await Product.create({ nombre, precio, descripcion, ...extra.fields });
    await product.reload({ include: withCategory });

    res.status(201).json({
      success: true,
      message: 'Producto creado correctamente',
      data: product
    });
  } catch (error) {
    console.error('Error al crear producto:', error);
    fail(res, 500, 'Error al crear producto');
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const body = req.body || {};
    const { nombre, precio, descripcion } = body;
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return fail(res, 404, 'Producto no encontrado');
    }

    if (precio !== undefined && !(Number(precio) > 0)) {
      return fail(res, 400, 'El precio debe ser mayor a 0');
    }

    const extra = await readExtraFields(body);
    if (extra.error) {
      return fail(res, 400, extra.error);
    }

    await product.update({ nombre, precio, descripcion, ...extra.fields });
    await product.reload({ include: withCategory });

    res.json({
      success: true,
      message: 'Producto actualizado correctamente',
      data: product
    });
  } catch (error) {
    console.error('Error al actualizar producto:', error);
    fail(res, 500, 'Error al actualizar producto');
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return fail(res, 404, 'Producto no encontrado');
    }

    await product.destroy();

    res.json({
      success: true,
      message: 'Producto eliminado correctamente',
      data: null
    });
  } catch (error) {
    console.error('Error al eliminar producto:', error);
    fail(res, 500, 'Error al eliminar producto');
  }
};
