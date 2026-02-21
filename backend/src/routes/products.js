const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { authenticate } = require('../middleware/auth');
const { requireRole } = require('../middleware/role');

router.get('/', productController.list);
router.get('/categories', productController.listCategories);
router.get('/:id', productController.get);

router.post('/', authenticate, requireRole('admin'), productController.create);
router.put('/:id', authenticate, requireRole('admin'), productController.update);
router.delete('/:id', authenticate, requireRole('admin'), productController.remove);

module.exports = router;
