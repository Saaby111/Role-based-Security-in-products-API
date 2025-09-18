const productRepository = require('../repositories/products');

const productController = {
  getAllProducts: async (req, res, next) => {
    try {
      const products = await productRepository.getAllProducts();
      res.json(products);
    } catch (err) {
      next(err);
    }
  },

  getProductById: async (req, res, next) => {
    try {
      const product = await productRepository.getProductById(req.params.id);
      if (!product) return res.status(404).json({ message: 'Product not found' });
      res.json(product);
    } catch (err) {
      next(err);
    }
  },

  createProduct: async (req, res, next) => {
    try {
      const { name, description, price } = req.body;
      const product = await productRepository.createProduct(name, description, price);
      res.status(201).json(product);
    } catch (err) {
      next(err);
    }
  },

  updateProduct: async (req, res, next) => {
    try {
      const { name, description, price } = req.body;
      const product = await productRepository.updateProduct(req.params.id, name, description, price);
      if (!product) return res.status(404).json({ message: 'Product not found' });
      res.json(product);
    } catch (err) {
      next(err);
    }
  },

  deleteProduct: async (req, res, next) => {
    try {
      const product = await productRepository.deleteProduct(req.params.id);
      if (!product) return res.status(404).json({ message: 'Product not found' });
      res.json({ message: 'Product deleted successfully' });
    } catch (err) {
      next(err);
    }
  }
};

module.exports = productController;
