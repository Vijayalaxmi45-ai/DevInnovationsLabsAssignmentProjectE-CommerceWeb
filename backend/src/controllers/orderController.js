const db = require('../db');
const Order = require('../models/orderModel');
const Product = require('../models/productModel');
const Cart = require('../models/cartModel');

const createOrder = async (req, res, next) => {
  const client = await db.getClient();
  try {
    await client.query('BEGIN');
    const cartData = await Cart.getCartByUser(req.user.id);
    if (!cartData || !cartData.items.length) {
      await client.query('ROLLBACK');
      return res.status(400).json({ message: 'Cart empty' });
    }
    const items = cartData.items;
    let total = 0;
    for (const it of items) {
      if (it.quantity > it.stock) {
        await client.query('ROLLBACK');
        return res.status(400).json({ message: `Not enough stock for ${it.title}` });
      }
      total += parseFloat(it.price) * it.quantity;
    }

    const order = await Order.createOrder(client, { user_id: req.user.id, total_amount: total, status: 'completed' });

    for (const it of items) {
      await Order.addOrderItem(client, { order_id: order.id, product_id: it.product_id, quantity: it.quantity, price: it.price });
      await client.query('UPDATE products SET stock = stock - $1 WHERE id = $2', [it.quantity, it.product_id]);
    }

    // clear cart items
    await client.query('DELETE FROM cart_items WHERE cart_id = $1', [cartData.cart.id]);

    await client.query('COMMIT');
    res.json({ order });
  } catch (err) {
    await client.query('ROLLBACK');
    next(err);
  } finally {
    client.release();
  }
};

const myOrders = async (req, res, next) => {
  try {
    const orders = await Order.getOrdersByUser(req.user.id);
    res.json({ orders });
  } catch (err) { next(err); }
};

const allOrders = async (req, res, next) => {
  try {
    const orders = await Order.getAllOrders();
    res.json({ orders });
  } catch (err) { next(err); }
};

module.exports = { createOrder, myOrders, allOrders };
