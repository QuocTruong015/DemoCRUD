const Review = require('../models/Review');

class ReviewRepository {
    //Get all reviews
    async getAllReviews() {
        return Review.find().populate('user', 'name email').populate('product', 'name');
    }

    //Get review by ID
    async getReviewById(id) {
        return Review.findById(id).populate('user', 'name email').populate('product', 'name');
    }

    //Create new review
    async createReview(data) {
        return Review.create(data);
    }

    //Update review by ID
    async updateReview(id, data) {
        return Review.findByIdAndUpdate(id, data, { new: true });
    }

    //Delete review by ID
    async deleteReview(id) {
        return Review.findByIdAndDelete(id);
    }
}

module.exports = new ReviewRepository();