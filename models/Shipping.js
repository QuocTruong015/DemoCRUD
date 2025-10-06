const mongoose = require("mongoose");

const shippingSchema = new mongoose.Schema({
  order: { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: true },
  address: String,
  city: String,
  postalCode: String,
  status: { 
    type: String, 
    enum: ["PENDING", "SHIPPED", "DELIVERED", "CANCELLED"], 
    default: "PENDING" 
  },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Shipping", shippingSchema);
