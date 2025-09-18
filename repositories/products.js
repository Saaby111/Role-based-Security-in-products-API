const pool = require('../config/db');
const productQueries = require('../queries/products');

const productRepository = {
  getAllProducts: async () => {
    const result = await pool.query(productQueries.getAllProducts);
    return result.rows;
  },

  getProductById: async (id) => {
    const result = await pool.query(productQueries.getProductById, [id]);
    return result.rows[0];
  },

  createProduct: async (name, description, price) => {
    const result = await pool.query(productQueries.createProduct, [name, description, price]);
    return result.rows[0];
  },

  updateProduct: async (id, name, description, price) => {
    const result = await pool.query(productQueries.updateProduct, [id, name, description, price]);
    return result.rows[0];
  },

  deleteProduct: async (id) => {
    const result = await pool.query(productQueries.deleteProduct, [id]);
    return result.rows[0];
  }
};

module.exports = productRepository;
