
const { randomUUID } = require('crypto');

// In-memory product storage
let products = [];

// CREATE PRODUCT
const createProduct = (req, res) => {
    const { name, price, description } = req.body;

    if (!name || typeof name !== 'string' || !name.trim()) {
        return res.status(400).json({
            message: 'Product name is required.'
        });
    }

    if (price === undefined || typeof price !== 'number' || !Number.isFinite(price) || price < 0) {
        return res.status(400).json({
            message: 'A valid, non-negative product price is required.'
        });
    }

    const newProduct = {
        id: randomUUID(),
        name: name.trim(),
        price,
        description: description || '',
        createdAt: new Date()
    };

    products.push(newProduct);

    return res.status(201).json({
        message: 'Product created successfully.',
        product: newProduct
    });
};

// GET ALL PRODUCTS
const getAllProducts = (req, res) => {
    return res.status(200).json({
        count: products.length,
        products
    });
};

// GET PRODUCT BY ID
const getProductById = (req, res) => {
    const { id } = req.params;

    const product = products.find(item => item.id === id);

    if (!product) {
        return res.status(404).json({
            message: 'Product not found.'
        });
    }

    return res.status(200).json({
        product
    });
};

// UPDATE PRODUCT
const updateProduct = (req, res) => {
    const { id } = req.params;
    const { name, price, description } = req.body;

    const product = products.find(item => item.id === id);

    if (!product) {
        return res.status(404).json({
            message: 'Product not found.'
        });
    }

    if (Object.keys(req.body).length === 0) {
        return res.status(400).json({
            message: 'Provide at least one field to update.'
        });
    }

    if (name !== undefined && (typeof name !== 'string' || !name.trim())) {
        return res.status(400).json({
            message: 'Product name must be a non-empty string.'
        });
    }

    if (price !== undefined && (typeof price !== 'number' || !Number.isFinite(price) || price < 0)) {
        return res.status(400).json({
            message: 'Product price must be a valid non-negative number.'
        });
    }

    if (description !== undefined && typeof description !== 'string') {
        return res.status(400).json({
            message: 'Product description must be a string.'
        });
    }

    if (name !== undefined) product.name = name.trim();
    if (price !== undefined) product.price = price;
    if (description !== undefined) product.description = description;

    return res.status(200).json({
        message: 'Product updated successfully.',
        product
    });
};

// DELETE PRODUCT
const deleteProduct = (req, res) => {
    const { id } = req.params;

    const productIndex = products.findIndex(item => item.id === id);

    if (productIndex === -1) {
        return res.status(404).json({
            message: 'Product not found.'
        });
    }

    const deletedProduct = products.splice(productIndex, 1)[0];

    return res.status(200).json({
        message: 'Product deleted successfully.',
        product: deletedProduct
    });
};

module.exports = {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct
};
