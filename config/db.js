const { Pool } = require('pg');
require('dotenv').config();


const pool = new Pool({
    user: 'trainingdb_user',
    password: 'keibot',
    host: 'localhost',
    port: 5432,
    database: 'api_roles_db'
})

module.exports = pool;
