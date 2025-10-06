const express = require('express');
const router = express.Router();
const shippingRepo = require('../repositories/shipping.repository')
const authMiddleware = require('../middleware/auth.middleware');

/**
 * @swagger
 * components:
 *   schemas:
 *     Shipping:
 *       type: object
 *       required:
 *         - order
 *         - address
 *         - city
 *         - postalCode
 *         - country
 *         - status
 *       properties:
 *         _id:
 *           type: string
 *           description: ID của bản ghi vận chuyển
 *         order:
 *           type: string
 *           description: ID đơn hàng liên quan
 *         address:
 *           type: string
 *           description: Địa chỉ giao hàng
 *         city:
 *           type: string
 *           description: Thành phố
 *         postalCode:
 *           type: string
 *           description: Mã bưu điện
 *         country:
 *           type: string
 *           description: Quốc gia
 *         status:
 *           type: string
 *           description: Trạng thái vận chuyển (pending, shipped, delivered)
 *         shippingDate:
 *           type: string
 *           format: date
 *           description: Ngày giao hàng
 *       example:
 *         order: 66f0b2c43a4a6a10925a8b21
 *         address: "123 Nguyễn Trãi"
 *         city: "Hà Nội"
 *         postalCode: "100000"
 *         country: "Việt Nam"
 *         status: "shipped"
 *         shippingDate: "2025-10-06"
 */

/**
 * @swagger
 * tags:
 *   name: Shippings
 *   description: API quản lý vận chuyển
 */

/**
 * @swagger
 * /shippings:
 *   get:
 *     summary: Lấy danh sách tất cả bản ghi vận chuyển
 *     tags: [Shippings]
 *     responses:
 *       200:
 *         description: Danh sách bản ghi vận chuyển
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Shipping'
 */
router.get('/', async (req, res) => {
  try {
    const shippings = await shippingRepo.getAllShipping();
    res.json(shippings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * @swagger
 * /shippings/{id}:
 *   get:
 *     summary: Lấy thông tin vận chuyển theo ID
 *     tags: [Shippings]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID của bản ghi vận chuyển
 *     responses:
 *       200:
 *         description: Thông tin vận chuyển
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Shipping'
 *       404:
 *         description: Không tìm thấy bản ghi
 */
router.get('/:id', async (req, res) => {
  try {
    const shipping = await shippingRepo.getShippingByID(req.params.id);
    if (!shipping)
      return res.status(404).json({ message: 'Shipping record not found' });
    res.json(shipping);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * @swagger
 * /shippings:
 *   post:
 *     summary: Tạo mới bản ghi vận chuyển
 *     tags: [Shippings]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Shipping'
 *     responses:
 *       201:
 *         description: Bản ghi vận chuyển đã được tạo
 */
router.post('/', authMiddleware, async (req, res) => {
  const shipping = await shippingRepo.createShipping(req.body);
  res.status(201).json(shipping);
});

/**
 * @swagger
 * /shippings/{id}:
 *   put:
 *     summary: Cập nhật thông tin vận chuyển theo ID
 *     tags: [Shippings]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID của bản ghi vận chuyển
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Shipping'
 *     responses:
 *       200:
 *         description: Cập nhật thành công
 *       404:
 *         description: Không tìm thấy bản ghi
 */
router.put('/:id', async (req, res) => {
  try {
    const shipping = await shippingRepo.updateShipping(req.params.id, req.body, {new: true});
    if (!shipping)
      return res.status(404).json({ message: 'Shipping record not found' });
    res.json(shipping);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * @swagger
 * /shippings/{id}:
 *   delete:
 *     summary: Xóa bản ghi vận chuyển theo ID
 *     tags: [Shippings]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID của bản ghi vận chuyển
 *     responses:
 *       200:
 *         description: Xóa thành công
 *       404:
 *         description: Không tìm thấy bản ghi
 */
router.delete('/:id', async (req, res) => {
  try {
    const shipping = await shippingRepo.deleteShipping(req.params.id);
    if (!shipping)
      return res.status(404).json({ message: 'Shipping record not found' });
    res.json({ message: 'Shipping record deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
