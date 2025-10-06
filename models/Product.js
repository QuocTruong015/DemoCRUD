const { name } = require("ejs");
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    name: String,
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
    price: Number,
    description: String
});

module.exports = mongoose.model("Product", productSchema);