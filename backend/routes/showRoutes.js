const express = require('express');
const router = express.Router();
const showController = require('../controllers/showController');
const { verifyAdmin } = require('../middleware/auth');

router.get('/', showController.getShows);
router.get('/:id', showController.getShowById);

// Admin endpoints
router.post('/', verifyAdmin, showController.addShow);
router.put('/:id', verifyAdmin, showController.updateShow);
router.delete('/:id', verifyAdmin, showController.deleteShow);

module.exports = router;
