const Router = require("express").Router();
const Product = require("../Schema/Products");
// Add Product
Router.post("/add", async (req, res) => {
    try {
    const { title, description, category, price, rating, ImageUrl } = req.body;
    const newProduct = new Product({ title, description, category, price, rating, ImageUrl });
    await newProduct.save();
    res.status(200).json("Product Added Successfully", newProduct);
    }catch (error) {
        res.status(500).json({ message : error.message });
    }
});
// Get All Products
Router.get("/all", async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json(products);
    }
    catch (error) {
        res.status(500).json({ message : error.message } );
    }
});

// Get Product by ID
Router.get("/:id", async (req , res) => {
    try {
        const product = await Product.findById(req.params.id);
        res.status(200).json(product);
    }
    catch (error) {
        res.status(500).json({ message : error.message });
    }
});
// Delete Product by ID
Router.delete("/:id", async (req,res) => {
    try {
        const { id } = req.params;
        await Product.findByIdAndDelete(id);
        res.status(200).json("Product Deleted Successfully");
    }catch (error) {
        res.status(500).json({ message : error.message });
    }
});
// Update Product by ID
Router.put("/:id", async (req,res) => {
    try {
        const { id } = req.params;
        const { title, description, category, price, rating, ImageUrl } = req.body;
        const product = await Product.findById(id);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        product.title = title || product.title;
        product.description = description || product.description;
        product.category = category || product.category;
        product.price = price || product.price;
        product.rating = rating || product.rating;
        product.ImageUrl = ImageUrl || product.ImageUrl;
        await product.save();
        res.status(200).json("Product Updated Successfully", product);
    }catch (error) {
        res.status(500).json({ message : error.message });
    }
});

module.exports = Router;