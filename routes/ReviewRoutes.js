const express = require('express');
const router = express.Router();
const reviewRepo = require('../repositories/review.repository'); 

/**
 * @swagger
 * components:
 *   schemas:
 *     Review:
 *       type: object
 *       required:
 *         - user
 *         - product
 *         - rating
 *         - comment
 *       properties:
 *         _id:
 *           type: string
 *           description: ID của review
 *         user:
 *           type: string
 *           description: ID người dùng viết review
 *         product:
 *           type: string
 *           description: ID sản phẩm được đánh giá
 *         rating:
 *           type: number
 *           description: Số sao đánh giá (1–5)
 *         comment:
 *           type: string
 *           description: Nội dung đánh giá
 *       example:
 *         user: 66f0a9b13c2a4bca8d25d612
 *         product: 66f0a9b13c2a4bca8d25d613
 *         rating: 5
 *         comment: "Sản phẩm rất tốt!"
 */

/**
 * @swagger
 * tags:
 *   name: Reviews
 *   description: API quản lý đánh giá sản phẩm
 */

/**
 * @swagger
 * /reviews:
 *   get:
 *     summary: Lấy danh sách tất cả đánh giá
 *     tags: [Reviews]
 *     responses:
 *       200:
 *         description: Danh sách review
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Review'
 */
router.get('/', async (req, res) => {
  try {
    const reviews = await reviewRepo.getAllReviews();
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * @swagger
 * /reviews/{id}:
 *   get:
 *     summary: Lấy thông tin một review theo ID
 *     tags: [Reviews]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID của review
 *     responses:
 *       200:
 *         description: Chi tiết review
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Review'
 *       404:
 *         description: Không tìm thấy review
 */
router.get('/:id', async (req, res) => {
  try {
    const review = await reviewRepo.getReviewById(req.params.id);
    if (!review) return res.status(404).json({ message: 'Review not found' });
    res.json(review);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * @swagger
 * /reviews:
 *   post:
 *     summary: Tạo mới một review
 *     tags: [Reviews]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Review'
 *     responses:
 *       201:
 *         description: Review đã được tạo
 */
router.post('/', async (req, res) => {
  const review = await reviewRepo.createReview(req.body);
  res.status(201).json(review);
});

/**
 * @swagger
 * /reviews/{id}:
 *   put:
 *     summary: Cập nhật review theo ID
 *     tags: [Reviews]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID của review cần cập nhật
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Review'
 *     responses:
 *       200:
 *         description: Review sau khi được cập nhật
 *       404:
 *         description: Không tìm thấy review
 */
router.put('/:id', async (req, res) => {
  const review = await reviewRepo.updateReview(req.params.id, req.body);
    if (!review) return res.status(404).json({ message: 'Review not found' });
    res.json(review);
});

/**
 * @swagger
 * /reviews/{id}:
 *   delete:
 *     summary: Xóa review theo ID
 *     tags: [Reviews]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID của review
 *     responses:
 *       200:
 *         description: Xóa thành công
 *       404:
 *         description: Không tìm thấy review
 */
router.delete('/:id', async (req, res) => {
  try {
    const review = await reviewRepo.deleteReview(req.params.id);
    if (!review) return res.status(404).json({ message: 'Review not found' });
    res.json({ message: 'Review deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
