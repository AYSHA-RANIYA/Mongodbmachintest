const Product = require('../models/Product');


exports.createProduct = async (req, res) => {
    try {
        const { name, price, category, stock } = req.body;

        
        if (!name || !price || !category || !stock) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const product = await Product.create(req.body);
        res.status(201).json({ message: "Product Created", product });

    } catch (error) {
        res.status(500).json({
            message: "Error creating product",
            error: error.message
        });
    }
};

exports.getProduct = async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json(products);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching products",
            error: error.message
        });
    }
};

exports.getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product Not Found" });
        }

        res.status(200).json(product);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching product",
            error: error.message
        });
    }
};


exports.updateProduct = async (req, res) => {
    try {
        const { name, price, category, stock } = req.body;

        if (!name || !price || !category || !stock) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!product) {
            return res.status(404).json({ message: "Product Not Found" });
        }

        res.status(200).json({ message: "Product Updated", product });

    } catch (error) {
        res.status(500).json({
            message: "Error updating product",
            error: error.message
        });
    }
};


exports.deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product Not Found" });
        }

        res.status(200).json({ message: "Product Deleted" });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting product",
            error: error.message
        });
    }
};
