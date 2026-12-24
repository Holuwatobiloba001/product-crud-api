
const express = require('express');
const app = express();

const PORT = 3000;

// Import product routes
const productRoutes = require('./routes/productRoutes');

// Middleware
app.use(express.json());

// Welcome route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to the Product CRUD API!'
    });
});

// Product API routes
app.use('/api/products', productRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
