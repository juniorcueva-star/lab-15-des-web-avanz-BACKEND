const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/category.controller');
const { authenticate, authorize } = require('../middleware/auth');
const Role = require('../models/Role');

const { ADMIN, CUSTOMER } = Role.NAMES;

router.get('/', authenticate, authorize(ADMIN, CUSTOMER), categoryController.getAllCategories);

module.exports = router;
