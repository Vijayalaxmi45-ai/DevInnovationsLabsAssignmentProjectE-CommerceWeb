const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { authenticate } = require('../middleware/auth');
const { requireRole } = require('../middleware/role');

router.post('/', authenticate, orderController.createOrder);
router.get('/my', authenticate, orderController.myOrders);
router.get('/', authenticate, requireRole('admin'), orderController.allOrders);

module.exports = router;
