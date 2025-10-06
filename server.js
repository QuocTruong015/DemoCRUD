require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const userRoutes = require("./routes/UserRoutes");
const orderRoutes = require("./routes/OrderRoutes");
const productRoutes = require("./routes/ProductRoutes");
const couponRoutes = require("./routes/CouponRoutes");
const categoryRoutes = require("./routes/CategoryRoutes");
const cartRoutes = require("./routes/CartRoutes");
const paymentRoutes = require("./routes/PaymentRoutes");
const reviewRoutes = require("./routes/ReviewRoutes");
const shippingRoutes = require("./routes/ShippingRoutes");
const { swaggerUi, specs } = require("./swagger");
const authRoutes = require("./routes/AuthRoutes");

const app = express();

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));
app.use(express.json());
app.use("/users", userRoutes);
app.use("/orders", orderRoutes);
app.use("/products", productRoutes);
app.use("/coupons", couponRoutes);
app.use("/categories", categoryRoutes);
app.use("/carts", cartRoutes);
app.use("/payments", paymentRoutes);
app.use("/reviews", reviewRoutes);
app.use("/shippings", shippingRoutes);
app.use("/auth", authRoutes);

// 1. Kết nối MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/ecommerce")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB connection error:", err));


// 4. Chạy server
app.listen(3000, () => {
console.log("🚀 Server running on http://localhost:3000");
console.log("🚀 Test API on http://localhost:3000/api-docs");
});

