const express = require('express');
const router = express.Router();
const cartRepo = require('../repositories/cart.repository');

/**
 * @swagger
 * tags:
 *   name: Carts
 *   description: Quản lý giỏ hàng
 */

/**
 * @swagger
 * /carts:
 *   get:
 *     summary: Lấy danh sách tất cả giỏ hàng
 *     tags: [Carts]
 *     responses:
 *       200:
 *         description: Danh sách giỏ hàng
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                   user:
 *                     type: string
 *                     description: ID của người dùng
 *                   products:
 *                     type: array
 *                     items:
 *                       type: object
 *                       properties:
 *                         product:
 *                           type: string
 *                         quantity:
 *                           type: number
 */
router.get('/', async (req, res) => {
  try {
    const carts = await cartRepo.getAllCarts();
    res.json(carts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * @swagger
 * /carts/{id}:
 *   get:
 *     summary: Lấy thông tin giỏ hàng theo ID
 *     tags: [Carts]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID của giỏ hàng
 *     responses:
 *       200:
 *         description: Thông tin giỏ hàng
 *       404:
 *         description: Không tìm thấy giỏ hàng
 */
router.get('/:id', async (req, res) => {
  try {
    const cart = await cartRepo.getCartByUserId(req.params.id);
    if (!cart) return res.status(404).json({ message: 'Cart not found' });
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * @swagger
 * /carts:
 *   post:
 *     summary: Tạo mới giỏ hàng
 *     tags: [Carts]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - user
 *               - products
 *             properties:
 *               user:
 *                 type: string
 *                 description: ID người dùng
 *               products:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     product:
 *                       type: string
 *                       description: ID sản phẩm
 *                     quantity:
 *                       type: number
 *             example:
 *               user: "6702b57a72f2d4e9d12af3b2"
 *               products:
 *                 - product: "6702b5bc72f2d4e9d12af3b4"
 *                   quantity: 2
 *                 - product: "6702b5cc72f2d4e9d12af3b6"
 *                   quantity: 1
 *     responses:
 *       201:
 *         description: Giỏ hàng đã được tạo
 *       400:
 *         description: Dữ liệu không hợp lệ
 */
router.post('/', async (req, res) => {
    try {
        const cart = await cartRepo.createCart(req.body);
        res.status(201).json(cart);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

/**
 * @swagger
 * /carts/{id}:
 *   put:
 *     summary: Cập nhật giỏ hàng
 *     tags: [Carts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID của giỏ hàng
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               products:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     product:
 *                       type: string
 *                     quantity:
 *                       type: number
 *             example:
 *               products:
 *                 - product: "6702b5bc72f2d4e9d12af3b4"
 *                   quantity: 3
 *     responses:
 *       200:
 *         description: Cập nhật thành công
 *       404:
 *         description: Không tìm thấy giỏ hàng
 */
router.put('/:id', async (req, res) => {
  try {
    const cart = await cartRepo.updateCart(req.params.id, req.body);
    if (!cart) return res.status(404).json({ message: 'Cart not found' });
    res.json(cart);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/**
 * @swagger
 * /carts/{id}:
 *   delete:
 *     summary: Xóa giỏ hàng theo ID
 *     tags: [Carts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID của giỏ hàng
 *     responses:
 *       200:
 *         description: Xóa thành công
 *       404:
 *         description: Không tìm thấy giỏ hàng
 */
router.delete('/:id', async (req, res) => {
  try {
    const cart = await cartRepo.deleteCart(req.params.id);
    if (!cart) return res.status(404).json({ message: 'Cart not found' });
    res.json({ message: 'Cart deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
