const express = require('express');
const router = express.Router();
const { getMenu, createMenuItem, updateMenuItem, deleteMenuItem } = require('../controllers/menuController');
const { protect, authorize } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

router.get('/', getMenu);
router.post('/', protect, authorize('admin', 'manager'), upload.single('image'), createMenuItem);
router.put('/:id', protect, authorize('admin', 'manager'), upload.single('image'), updateMenuItem);
router.delete('/:id', protect, authorize('admin', 'manager'), deleteMenuItem);

module.exports = router;
