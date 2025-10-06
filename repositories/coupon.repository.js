const Coupon = require('../models/Coupon');

class CouponRepository {
    //get all coupons
    async getAllCoupons() {
        return Coupon.find();
    }

    //get coupon by id
    async getCouponById(id) {
        return Coupon.findById(id);
    }

    //create new coupon
    async createCoupon(couponData) {
        return Coupon.create(couponData);
    }

    //update coupon by id
    async updateCoupon(id, couponData) {
        return Coupon.findByIdAndUpdate(id, couponData, { new: true });
    }

    //delete coupon by id
    async deleteCoupon(id) {
        return Coupon.findByIdAndDelete(id);
    }
}

module.exports = new CouponRepository();