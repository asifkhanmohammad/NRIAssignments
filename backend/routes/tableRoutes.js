const express = require('express');
const router = express.Router();
const { getTables, createTable, updateTable, deleteTable } = require('../controllers/tableController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.get('/', getTables);
router.post('/', protect, authorize('admin', 'manager'), createTable);
router.put('/:id', protect, authorize('admin', 'manager'), updateTable);
router.delete('/:id', protect, authorize('admin', 'manager'), deleteTable);

module.exports = router;
