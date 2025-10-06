const express = require('express');
const router = express.Router();
const paymentRepo = require('../repositories/payment.repository');

/**
 * @swagger
 * tags:
 *   name: Payments
 *   description: API quản lý thanh toán
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Payment:
 *       type: object
 *       required:
 *         - order
 *         - amount
 *         - method
 *       properties:
 *         _id:
 *           type: string
 *           description: ID của thanh toán
 *         order:
 *           type: string
 *           description: ID của đơn hàng (Order)
 *         amount:
 *           type: number
 *           description: Tổng số tiền thanh toán
 *         method:
 *           type: string
 *           description: "Phương thức thanh toán (VD: credit card, paypal, COD)"
 *         status:
 *           type: string
 *           description: Trạng thái thanh toán (pending, success, failed)
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: Ngày tạo thanh toán
 */

/**
 * @swagger
 * /payments:
 *   get:
 *     summary: Lấy danh sách tất cả các thanh toán
 *     tags: [Payments]
 *     responses:
 *       200:
 *         description: Danh sách thanh toán
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Payment'
 */
router.get('/', async (req, res) => {
  try {
    const payments = await paymentRepo.getAllPayments();
    res.json(payments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * @swagger
 * /payments/{id}:
 *   get:
 *     summary: Lấy thông tin chi tiết của một thanh toán
 *     tags: [Payments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID của thanh toán
 *     responses:
 *       200:
 *         description: Thông tin thanh toán
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Payment'
 *       404:
 *         description: Không tìm thấy thanh toán
 */
router.get('/:id', async (req, res) => {
  try {
    const payment = await paymentRepo.getPaymentById(req.params.id);
    if (!payment) return res.status(404).json({ message: 'Payment not found' });
    res.json(payment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * @swagger
 * /payments:
 *   post:
 *     summary: Tạo mới một thanh toán
 *     tags: [Payments]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Payment'
 *     responses:
 *       201:
 *         description: Thanh toán được tạo thành công
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Payment'
 */
router.post('/', async (req, res) => {
  try {
    const payment = await paymentRepo.createPayment(req.body);
    res.status(201).json(payment);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/**
 * @swagger
 * /payments/{id}:
 *   put:
 *     summary: Cập nhật thông tin của một thanh toán
 *     tags: [Payments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID của thanh toán
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Payment'
 *     responses:
 *       200:
 *         description: Cập nhật thành công
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Payment'
 *       404:
 *         description: Không tìm thấy thanh toán
 */
router.put('/:id', async (req, res) => {
  try {
    const payment = await paymentRepo.updatePayment(req.params.id, req.body);
    if (!payment) return res.status(404).json({ message: 'Payment not found' });
    res.json(payment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * @swagger
 * /payments/{id}:
 *   delete:
 *     summary: Xóa một thanh toán
 *     tags: [Payments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID của thanh toán
 *     responses:
 *       200:
 *         description: Xóa thanh toán thành công
 *       404:
 *         description: Không tìm thấy thanh toán
 */
router.delete('/:id', async (req, res) => {
  try {
    const payment = await paymentRepo.deletePayment(req.params.id);
    if (!payment) return res.status(404).json({ message: 'Payment not found' });
    res.json({ message: 'Payment deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
