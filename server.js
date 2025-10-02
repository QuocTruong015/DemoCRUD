const express = require("express");
const mongoose = require("mongoose");
const swaggerUi = require("swagger-ui-express");
const YAML = require("yamljs");
const userRoutes = require("./routes/UserRoutes");
const orderRoutes = require("./routes/OrderRoutes");
const productRoutes = require("./routes/ProductRoutes");

const app = express();

app.use(express.json());
app.use("/users", userRoutes);
app.use("/orders", orderRoutes);
app.use("/products", productRoutes);

// Swagger từ file YAML
const swaggerDocument = YAML.load("./swagger.yaml");
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));


// 1. Kết nối MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/mydb")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB connection error:", err));


// 4. Chạy server
app.listen(3000, () => console.log("🚀 Server running on http://localhost:3000"));
