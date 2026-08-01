const { query } = require('../config/db');

// @desc Get All Reviews
// @route GET /api/reviews
const getReviews = async (req, res) => {
  try {
    const reviews = await query(`
      SELECT r.*, u.name AS customer_name
      FROM reviews r
      LEFT JOIN users u ON r.customer_id = u.user_id
      ORDER BY r.created_at DESC
    `);
    res.json({ success: true, count: reviews.length, reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch reviews', error: error.message });
  }
};

// @desc Submit Review
// @route POST /api/reviews
const createReview = async (req, res) => {
  try {
    const customer_id = req.user.user_id;
    const { rating, review } = req.body;

    if (!rating || !review) {
      return res.status(400).json({ success: false, message: 'Rating (1-5) and review content are required' });
    }

    const result = await query(
      `INSERT INTO reviews (customer_id, restaurant_id, rating, review) VALUES (?, 1, ?, ?)`,
      [customer_id, parseInt(rating), review]
    );

    res.status(201).json({
      success: true,
      message: 'Thank you! Your review has been submitted successfully.',
      review: {
        review_id: result.insertId || Date.now(),
        customer_id,
        customer_name: req.user.name,
        rating: parseInt(rating),
        review,
        created_at: new Date()
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to submit review', error: error.message });
  }
};

// @desc Moderate / Delete Review (Admin)
// @route DELETE /api/reviews/:id
const deleteReview = async (req, res) => {
  try {
    const { id } = req.params;
    await query('DELETE FROM reviews WHERE review_id = ?', [id]);
    res.json({ success: true, message: 'Review deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete review', error: error.message });
  }
};

module.exports = {
  getReviews,
  createReview,
  deleteReview
};
