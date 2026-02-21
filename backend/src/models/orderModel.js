const db = require('../db');

const createOrder = async (client, { user_id, total_amount, status = 'completed' }) => {
  const res = await client.query(
    'INSERT INTO orders (user_id, total_amount, status) VALUES ($1,$2,$3) RETURNING *',
    [user_id, total_amount, status]
  );
  return res.rows[0];
};

const addOrderItem = async (client, { order_id, product_id, quantity, price }) => {
  const res = await client.query(
    'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ($1,$2,$3,$4) RETURNING *',
    [order_id, product_id, quantity, price]
  );
  return res.rows[0];
};

const getOrdersByUser = async (user_id) => {
  const res = await db.query('SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC', [user_id]);
  return res.rows;
};

const getAllOrders = async () => {
  const res = await db.query('SELECT * FROM orders ORDER BY created_at DESC');
  return res.rows;
};

module.exports = { createOrder, addOrderItem, getOrdersByUser, getAllOrders };
