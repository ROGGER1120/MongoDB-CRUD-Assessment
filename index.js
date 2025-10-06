const express = require('express');
const mongoose = require('mongoose');
const product = require('./Routes/Products');
const app = express();
const port = 5000;
app.use(express.json());

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

app.get('/', (req, res) => {
  res.send('Add your product routes here');
});

app.use('/products', product);
// MongoDB connection
mongoose.connect('mongodb://localhost:27017/productsdb',)
    .then(() => console.log('MongoDB connected...'))
    .catch(err => console.log(err));
