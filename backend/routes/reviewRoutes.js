const express = require('express');
const router = express.Router();
const { getReviews, createReview, deleteReview } = require('../controllers/reviewController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.get('/', getReviews);
router.post('/', protect, createReview);
router.delete('/:id', protect, authorize('admin', 'manager'), deleteReview);

module.exports = router;
