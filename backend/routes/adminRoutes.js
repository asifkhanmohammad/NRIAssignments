const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { verifyAdmin } = require('../middleware/auth');

router.get('/dashboard', verifyAdmin, adminController.getDashboardStats);
router.get('/users', verifyAdmin, adminController.getAllUsers);
router.get('/bookings', verifyAdmin, adminController.getAllBookings);

module.exports = router;
