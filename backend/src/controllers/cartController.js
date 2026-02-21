const Cart = require('../models/cartModel');

const getCart = async (req, res, next) => {
  try {
    const data = await Cart.getCartByUser(req.user.id);
    res.json({ cart: data });
  } catch (err) { next(err); }
};

const addToCart = async (req, res, next) => {
  try {
    const { product_id, quantity = 1 } = req.body;
    const cart = await Cart.ensureCart(req.user.id);
    const item = await Cart.addItem(cart.id, product_id, parseInt(quantity));
    res.json({ item });
  } catch (err) { next(err); }
};

const updateItem = async (req, res, next) => {
  try {
    const { id, quantity } = req.body;
    const item = await Cart.updateItem(id, parseInt(quantity));
    res.json({ item });
  } catch (err) { next(err); }
};

const removeItem = async (req, res, next) => {
  try {
    const { id } = req.body;
    await Cart.removeItem(id);
    res.json({ ok: true });
  } catch (err) { next(err); }
};

module.exports = { getCart, addToCart, updateItem, removeItem };
