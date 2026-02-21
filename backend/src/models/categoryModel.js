const db = require('../db');

const listCategories = async () => {
  const res = await db.query('SELECT * FROM categories ORDER BY name');
  return res.rows;
};

module.exports = { listCategories };
