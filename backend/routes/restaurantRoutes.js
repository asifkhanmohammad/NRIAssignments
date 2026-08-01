const express = require('express');
const router = express.Router();
const { getRestaurantInfo, updateRestaurantInfo } = require('../controllers/restaurantController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.get('/', getRestaurantInfo);
router.put('/:id', protect, authorize('admin', 'manager'), updateRestaurantInfo);

module.exports = router;
