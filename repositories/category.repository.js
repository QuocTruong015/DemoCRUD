const Category = require('../models/Category');

class CategoryRepository {

    // Get all categories
    async getAllCategories() {
        return Category.find();
    }

    // Get category by ID
    async getCategoryById(id) {
        return Category.findById(id);
    }

    // Create category
    async createCategory(categoryData) {
        return Category.create(categoryData);
    }

    // Update category
    async updateCategory(id, categoryData) {
        return Category.findByIdAndUpdate(id, categoryData, { new: true });
    }

    // Delete category
    async deleteCategory(id) {
        return Category.findByIdAndDelete(id);
    }
}

module.exports = new CategoryRepository();