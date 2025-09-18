const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userRepository = require('../repositories/user');

const userController = {
  signup: async (req, res, next) => {
    try {
      const { name, email, password, role } = req.body;
      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await userRepository.createUser(name, email, hashedPassword, role || 'customer');
      res.status(201).json({ message: 'User registered successfully', userId: user.id });
    } catch (err) {
      next(err);
    }
  },

  login: async (req, res, next) => {
    try {
      const { email, password } = req.body;
      const user = await userRepository.findUserByEmail(email);
      if (!user) return res.status(401).json({ message: 'Invalid credentials' });

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

      const token = jwt.sign({ id: user.id, role: user.role }, 'secretkey', { expiresIn: '1h' });
      res.json({ token });
    } catch (err) {
      next(err);
    }
  }
};

module.exports = userController;
