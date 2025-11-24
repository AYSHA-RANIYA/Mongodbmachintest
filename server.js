const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');  
const productRoutes = require('./routes/productRoutes');  

const app = express();
app.use(express.json());
app.use(cors());


connectDB();

app.get('/', (req, res) => {
    res.send('API Running.....');
});

app.use('/api/products', productRoutes);

app.listen(5000, () => console.log('Server running on port 5000'));
