const userQueries = {
  createUser: ` INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, name, email, role`,
  findUserByEmail: ` SELECT * FROM users WHERE email = $1`
};

module.exports = userQueries;
