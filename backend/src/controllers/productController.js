const Product = require('../models/productModel');
const Category = require('../models/categoryModel');

const list = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || null;
    const category = req.query.category || null;
    const products = await Product.listProducts({ page, limit, search, category });
    res.json({ products });
  } catch (err) { next(err); }
};

const get = async (req, res, next) => {
  try {
    const product = await Product.getById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Not found' });
    res.json({ product });
  } catch (err) { next(err); }
};

const create = async (req, res, next) => {
  try {
    const body = req.body;
    body.image_url = body.image_url || null;
    const p = await Product.createProduct(body);
    res.json({ product: p });
  } catch (err) { next(err); }
};

const update = async (req, res, next) => {
  try {
    const p = await Product.updateProduct(req.params.id, req.body);
    res.json({ product: p });
  } catch (err) { next(err); }
};

const remove = async (req, res, next) => {
  try {
    await Product.deleteProduct(req.params.id);
    res.json({ ok: true });
  } catch (err) { next(err); }
};

const listCategories = async (req, res, next) => {
  try {
    const categories = await Category.listCategories();
    res.json({ categories });
  } catch (err) { next(err); }
};

module.exports = { list, get, create, update, remove, listCategories };
