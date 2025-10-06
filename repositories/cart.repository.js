const Cart = require('../models/Cart');
const User = require('../models/User');
const Product = require('../models/Product');

class CartRepository {
    //Get all carts
    async getAllCarts() {
        return await Cart.find()
            .populate('user', 'username')
            .populate('products.product', 'name price');
    }

    //Get cart by user ID
    async getCartByUserId(cartId) {
        return await Cart.findById(cartId)
            .populate('user', 'username')
            .populate('products.product', 'name price');
    }

    //Create a new cart
    async createCart(cartData) {
        return await Cart.create(cartData);
    }

    //Update cart
    async updateCart(cartId, cartData) {
        return await Cart.findByIdAndUpdate(cartId, cartData, { new: true })
            .populate('user', 'username')
            .populate('products.product', 'name price');
    }   

    //Delete cart
    async deleteCart(cartId) {
        return await Cart.findByIdAndDelete(cartId);
    }
}

module.exports = new CartRepository();

