const mongoose = require("mongoose");

const couponSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  discountPercent: { type: Number, min: 1, max: 100 },
  validFrom: Date,
  validTo: Date,
  isActive: { type: Boolean, default: true }
});

module.exports = mongoose.model("Coupon", couponSchema);
