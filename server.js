const express = require('express');
const cors = require('cors');
require('dotenv').config();

const errorHandler = require('./middleware/errorHandler');
const productRoutes = require('./routes/products');  
const userRoutes = require('./routes/users');     

const app = express();


app.use(cors());
app.use(express.json());


app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);


app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
