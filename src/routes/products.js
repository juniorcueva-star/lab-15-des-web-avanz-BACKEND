const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');
const { authenticate, authorize } = require('../middleware/auth');
const Role = require('../models/Role');

const { ADMIN, CUSTOMER } = Role.NAMES;

// Todas las rutas de productos requieren sesión
router.use(authenticate);

router.get('/', authorize(ADMIN, CUSTOMER), productController.getAllProducts);
router.get('/:id', authorize(ADMIN, CUSTOMER), productController.getProductById);
router.post('/', authorize(ADMIN), productController.createProduct);
router.put('/:id', authorize(ADMIN), productController.updateProduct);
router.delete('/:id', authorize(ADMIN), productController.deleteProduct);

module.exports = router;
