const express = require("express");
const router = express.Router();
const authRepo = require("../repositories/auth.repository");

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: API xác thực người dùng
 */

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Đăng ký tài khoản mới
 *     tags: [Auth]
 */
router.post("/register", async (req, res) => {
  try {
    const result = await authRepo.register(req.body);
    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Đăng nhập và nhận JWT token
 *     tags: [Auth]
 */
router.post("/login", async (req, res) => {
  try {
    const result = await authRepo.login(req.body);
    res.json(result);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
