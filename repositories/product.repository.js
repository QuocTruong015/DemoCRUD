const Product = require("../models/Product");
const Category = require("../models/Category");

class ProductRepository {

    //Get all products
    async getAllProducts() {
        return await Product.find().populate('category');
    }

    //Get product by ID
    async getProductById(id) {
        return await Product.findById(id).populate('category');
    }

    //Create new product
    async createProduct(data) {
        return await Product.create(data);
    }

    //Update product by ID
    async updateProduct(id, data) {
        return await Product.findByIdAndUpdate(id, data, { new: true });
    }

    //Delete product by ID
    async deleteProduct(id) {
        return await Product.findByIdAndDelete(id);
    }
}

module.exports = new ProductRepository();