const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const { route } = require("./UserRoutes");

router.get("/orders", async (req, res) => {
  const orders = await Order.find().populate("user").populate("products");
  res.json(orders);
});

router.get("/orders/:id", async (req, res) => {
    try {
        const order = await Order.findById(req.params.id).populate("user").populate("products");
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }
        res.json(order);
    }   catch (error) {
        res.status(400).json({ message: "Invalid ID" });
    }
});

router.post("/orders", async (req, res) => {
  const { user, products } = req.body;
  const selectedProducts = await Product.find({ _id: { $in: products } });
  const totalPrice = selectedProducts.reduce((sum, p) => sum + p.price, 0);
    let order = await Order.findOne({ user});
    if (order) {
        order.products.push(...products);
        order.totalPrice += totalPrice;
        await order.save();
    } else {
        order = await Order.create({ user, products, totalPrice, status: "pending" });
    }
    res.status(201).json(order);
});

router.put("/orders/:id", async (req, res) => {
  const { user, products } = req.body;
  const selectedProducts = await Product.find({ _id: { $in: products } });
  const totalPrice = selectedProducts.reduce((sum, p) => sum + p.price, 0);

  const order = await Order.findByIdAndUpdate(req.params.id, { user, products, totalPrice }, { new: true });
  res.json(order);
});

router.delete("/orders/:id", async (req, res) => {
  await Order.findByIdAndDelete(req.params.id);
  res.json({ message: "Order deleted" });
});

module.exports = router;