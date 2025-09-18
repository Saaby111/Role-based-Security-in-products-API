const pool = require('../config/db');
const userQueries = require('../queries/user');

const userRepository = {
  createUser: async (name, email, password, role) => {
    const result = await pool.query(userQueries.createUser, [name, email, password, role]);
    return result.rows[0];
  },

  findUserByEmail: async (email) => {
    const result = await pool.query(userQueries.findUserByEmail, [email]);
    return result.rows[0];
  }
};

module.exports = userRepository;
