const express = require('express');
const router = express.Router();
const couponRepo = require('../repositories/coupon.repository');

/**
 * @swagger
 * tags:
 *   name: Coupons
 *   description: API quản lý mã giảm giá
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Coupon:
 *       type: object
 *       required:
 *         - code
 *         - discount
 *       properties:
 *         _id:
 *           type: string
 *           description: ID tự động của MongoDB
 *         code:
 *           type: string
 *           description: Mã giảm giá
 *         discount:
 *           type: number
 *           description: Phần trăm giảm giá (%)
 *         expirationDate:
 *           type: string
 *           format: date
 *           description: Ngày hết hạn của mã
 *       example:
 *         _id: 6701a43f1234567890abcd12
 *         code: SAVE10
 *         discount: 10
 *         expirationDate: 2025-12-31
 */

/**
 * @swagger
 * /coupons:
 *   get:
 *     summary: Lấy tất cả mã giảm giá
 *     tags: [Coupons]
 *     responses:
 *       200:
 *         description: Danh sách mã giảm giá
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Coupon'
 */
router.get('/', async (req, res) => {
  try {
    const coupons = await couponRepo.getAllCoupons();
    res.json(coupons);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * @swagger
 * /coupons/{id}:
 *   get:
 *     summary: Lấy thông tin một mã giảm giá theo ID
 *     tags: [Coupons]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID của mã giảm giá
 *     responses:
 *       200:
 *         description: Thông tin chi tiết mã giảm giá
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Coupon'
 *       404:
 *         description: Không tìm thấy mã giảm giá
 */
router.get('/:id', async (req, res) => {
  try {
    const coupon = await couponRepo.getCouponById(req.params.id);
    if (!coupon) return res.status(404).json({ message: 'Coupon not found' });
    res.json(coupon);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * @swagger
 * /coupons:
 *   post:
 *     summary: Tạo một mã giảm giá mới
 *     tags: [Coupons]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               code:
 *                 type: string
 *                 example: SAVE20
 *               discount:
 *                 type: number
 *                 example: 20
 *               expirationDate:
 *                 type: string
 *                 format: date
 *                 example: 2025-12-31
 *     responses:
 *       201:
 *         description: Tạo mã giảm giá thành công
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Coupon'
 *       400:
 *         description: Dữ liệu không hợp lệ
 */
router.post('/', async (req, res) => {
  try {
    const coupon = await couponRepo.createCoupon(req.body);
    res.status(201).json(coupon);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/**
 * @swagger
 * /coupons/{id}:
 *   put:
 *     summary: Cập nhật mã giảm giá theo ID
 *     tags: [Coupons]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID của mã giảm giá
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               code:
 *                 type: string
 *                 example: SAVE15
 *               discount:
 *                 type: number
 *                 example: 15
 *               expirationDate:
 *                 type: string
 *                 format: date
 *                 example: 2025-10-31
 *     responses:
 *       200:
 *         description: Cập nhật thành công
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Coupon'
 *       404:
 *         description: Không tìm thấy mã giảm giá
 */
router.put('/:id', async (req, res) => {
  try {
    const coupon = await couponRepo.updateCoupon(req.params.id, req.body);
    if (!coupon) return res.status(404).json({ message: 'Coupon not found' });
    res.json(coupon);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * @swagger
 * /coupons/{id}:
 *   delete:
 *     summary: Xóa mã giảm giá theo ID
 *     tags: [Coupons]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID của mã giảm giá
 *     responses:
 *       200:
 *         description: Xóa thành công
 *       404:
 *         description: Không tìm thấy mã giảm giá
 */
router.delete('/:id', async (req, res) => {
  try {
    const coupon = await couponRepo.deleteCoupon(req.params.id);
    if (!coupon) return res.status(404).json({ message: 'Coupon not found' });
    res.json({ message: 'Coupon deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
