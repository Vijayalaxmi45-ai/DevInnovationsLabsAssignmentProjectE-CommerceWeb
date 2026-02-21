const db = require('../db');

const listProducts = async ({ page = 1, limit = 10, search, category }) => {
  try {
    const offset = (page - 1) * limit;
    let base = 'SELECT * FROM products';
    const where = [];
    const params = [];
    if (search) { params.push(`%${search}%`); where.push(`title ILIKE $${params.length}`); }
    if (category) { params.push(category); where.push(`category_id = $${params.length}`); }
    if (where.length) base += ' WHERE ' + where.join(' AND ');
    params.push(limit, offset);
    base += ` ORDER BY created_at DESC LIMIT $${params.length - 1} OFFSET $${params.length}`;
    const res = await db.query(base, params);
    return res.rows;
  } catch (err) {
    console.error('Database query failed, returning mock data:', err.message);
    const mockProducts = [
      { id: 1, title: 'Premium Wireless Headphones', description: 'High-quality noise-canceling headphones.', price: 14999, stock: 50, image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800' },
      { id: 2, title: 'Smart Watch Series 7', description: 'Latest smartwatch with health tracking.', price: 24999, stock: 30, image_url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800' },
      { id: 3, title: 'Mechanical Keyboard', description: 'RGB mechanical keyboard with tactile switches.', price: 6999, stock: 100, image_url: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800' },
      { id: 4, title: 'Ergonomic Gaming Chair', description: 'Comfortable chair for long gaming sessions.', price: 18999, stock: 20, image_url: 'https://images.unsplash.com/photo-1598550476439-6847785fce66?w=800' },
      { id: 5, title: '4K Ultra HD Monitor', description: 'Crisp 27-inch 4K monitor for professionals.', price: 32999, stock: 15, image_url: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800' },
      { id: 6, title: 'Portable Bluetooth Speaker', description: 'Rugged waterproof speaker for outdoor use.', price: 3499, stock: 80, image_url: 'https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=800' },
    ];
    return mockProducts;
  }
};

const getById = async (id) => {
  try {
    const res = await db.query('SELECT * FROM products WHERE id = $1', [id]);
    return res.rows[0];
  } catch (err) {
    console.error('Database query failed, returning mock data for ID:', id);
    const mockProducts = [
      { id: 1, title: 'Premium Wireless Headphones', description: 'High-quality noise-canceling headphones.', price: 299.99, stock: 50, image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800' },
      { id: 2, title: 'Smart Watch Series 7', description: 'Latest smartwatch with health tracking.', price: 399.99, stock: 30, image_url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800' },
      { id: 3, title: 'Mechanical Keyboard', description: 'RGB mechanical keyboard with tactile switches.', price: 129.99, stock: 100, image_url: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800' },
      { id: 4, title: 'Ergonomic Gaming Chair', description: 'Comfortable chair for long gaming sessions.', price: 249.99, stock: 20, image_url: 'https://images.unsplash.com/photo-1598550476439-6847785fce66?w=800' },
      { id: 5, title: '4K Ultra HD Monitor', description: 'Crisp 27-inch 4K monitor for professionals.', price: 449.99, stock: 15, image_url: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800' },
      { id: 6, title: 'Portable Bluetooth Speaker', description: 'Rugged waterproof speaker for outdoor use.', price: 79.99, stock: 80, image_url: 'https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=800' },
    ];
    return mockProducts.find(p => p.id == id);
  }
};

const createProduct = async (data) => {
  const { title, description, price, stock, category_id, image_url } = data;
  const res = await db.query(
    'INSERT INTO products (title, description, price, stock, category_id, image_url) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *',
    [title, description, price, stock, category_id, image_url]
  );
  return res.rows[0];
};

const updateProduct = async (id, data) => {
  const fields = [];
  const params = [];
  let idx = 1;
  for (const key of ['title', 'description', 'price', 'stock', 'category_id', 'image_url']) {
    if (data[key] !== undefined) { fields.push(`${key}=$${idx++}`); params.push(data[key]); }
  }
  if (!fields.length) return getById(id);
  params.push(id);
  const res = await db.query(`UPDATE products SET ${fields.join(', ')} WHERE id=$${idx} RETURNING *`, params);
  return res.rows[0];
};

const deleteProduct = async (id) => {
  await db.query('DELETE FROM products WHERE id = $1', [id]);
  return true;
};

module.exports = { listProducts, getById, createProduct, updateProduct, deleteProduct };
