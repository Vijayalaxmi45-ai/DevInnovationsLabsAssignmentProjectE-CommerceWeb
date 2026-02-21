const db = require('../db');

const getCartByUser = async (user_id) => {
  const cartRes = await db.query('SELECT * FROM carts WHERE user_id=$1', [user_id]);
  const cart = cartRes.rows[0];
  if (!cart) return null;
  const items = await db.query(
    `SELECT ci.id, ci.quantity, p.id as product_id, p.title, p.price, p.stock, p.image_url
     FROM cart_items ci
     JOIN products p ON p.id = ci.product_id
     WHERE ci.cart_id = $1`,
    [cart.id]
  );
  return { cart, items: items.rows };
};

const ensureCart = async (user_id) => {
  const res = await db.query('SELECT * FROM carts WHERE user_id=$1', [user_id]);
  if (res.rows[0]) return res.rows[0];
  const created = await db.query('INSERT INTO carts (user_id) VALUES ($1) RETURNING *', [user_id]);
  return created.rows[0];
};

const addItem = async (cart_id, product_id, quantity) => {
  const existing = await db.query('SELECT * FROM cart_items WHERE cart_id=$1 AND product_id=$2', [cart_id, product_id]);
  if (existing.rows[0]) {
    const q = existing.rows[0].quantity + quantity;
    const res = await db.query('UPDATE cart_items SET quantity=$1 WHERE id=$2 RETURNING *', [q, existing.rows[0].id]);
    return res.rows[0];
  }
  const res = await db.query('INSERT INTO cart_items (cart_id, product_id, quantity) VALUES ($1,$2,$3) RETURNING *', [cart_id, product_id, quantity]);
  return res.rows[0];
};

const updateItem = async (id, quantity) => {
  if (quantity <= 0) {
    await db.query('DELETE FROM cart_items WHERE id=$1', [id]);
    return null;
  }
  const res = await db.query('UPDATE cart_items SET quantity=$1 WHERE id=$2 RETURNING *', [quantity, id]);
  return res.rows[0];
};

const removeItem = async (id) => {
  await db.query('DELETE FROM cart_items WHERE id=$1', [id]);
  return true;
};

module.exports = { getCartByUser, ensureCart, addItem, updateItem, removeItem };
