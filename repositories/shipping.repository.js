const Shipping = require('../models/Shipping');

class ShippingRepository {
    //Get all shipping
    async getAllShipping(){
        return Shipping.find();
    }

    //Get shipping by ID
    async getShippingByID(id){
        return Shipping.findById(id);
    }

    //Create shipping
    async createShipping (shippingData){
        return Shipping.create(shippingData);
    }

    //Update shipping
    async updateShipping (id, data){
        return Shipping.findByIdAndUpdate(id, data, {new : true});
    }

    //Delete shipping
    async deleteShipping (id){
        return Shipping.findByIdAndDelete(id);
    }
}

module.exports = new ShippingRepository();