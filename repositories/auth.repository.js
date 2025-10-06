const User = require("../models/User");
const jwt = require("jsonwebtoken");

class AuthRepository {
  // Đăng ký người dùng mới
  async register({ name, email, age, password }) {
    const existingUser = await User.findOne({ email });
    if (existingUser) throw new Error("Email đã tồn tại");

    const user = await User.create({ name, email, age, password });
    return {
      message: "Đăng ký thành công",
      user: { id: user._id, name: user.name, email: user.email },
    };
  }

  // Đăng nhập và tạo token
  async login({ email, password }) {
    const user = await User.findOne({ email });
    if (!user) throw new Error("Không tìm thấy người dùng");

    const isMatch = await user.comparePassword(password);
    if (!isMatch) throw new Error("Sai mật khẩu");

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES || "1h" }
    );

    return {
      message: "Đăng nhập thành công",
      token,
      user: { id: user._id, email: user.email, name: user.name },
    };
  }
}

module.exports = new AuthRepository();
