const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const methodOverride = require("method-override");

const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method")); // để hỗ trợ PUT & DELETE trong form HTML

// View engine
app.set("view engine", "ejs");
app.set("views", "./views");

// 1. Kết nối MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/mydb")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// 2. Schema & Model
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number
});
const User = mongoose.model("User", userSchema);

// 3. Routes

// Trang chủ (hiển thị tất cả users)
app.get("/", async (req, res) => {
  const users = await User.find();
  res.render("index", { users });
});

// ➕ Form thêm user
app.get("/users/new", (req, res) => {
  res.render("new");
});

// ➕ Tạo user
app.post("/users", async (req, res) => {
  await User.create(req.body);
  res.redirect("/");
});

// ✏️ Form sửa user
app.get("/users/:id/edit", async (req, res) => {
  const user = await User.findById(req.params.id);
  res.render("edit", { user });
});

// ✏️ Cập nhật user
app.put("/users/:id", async (req, res) => {
  await User.findByIdAndUpdate(req.params.id, req.body);
  res.redirect("/");
});

// ❌ Xóa user
app.delete("/users/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.redirect("/");
});

// 4. Chạy server
app.listen(3000, () => console.log("🚀 Server running on http://localhost:3000"));
