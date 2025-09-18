const productQueries = {
  getAllProducts: `SELECT * FROM products ORDER BY id ASC`,
  getProductById: `SELECT * FROM products WHERE id = $1`,

  createProduct: ` INSERT INTO products (name, description, price) VALUES ($1, $2, $3) RETURNING * `,
  updateProduct: `UPDATE products SET name = $2, description = $3, price = $4WHERE id = $1 RETURNING *  `,
  deleteProduct: `DELETE FROM products WHERE id = $1 RETURNING *`
};

module.exports = productQueries;
