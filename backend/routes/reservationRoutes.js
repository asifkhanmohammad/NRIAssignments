const express = require('express');
const router = express.Router();
const { getReservations, createReservation, updateReservationStatus, downloadReceipt } = require('../controllers/reservationController');
const { protect } = require('../middlewares/authMiddleware');

router.get('/', protect, getReservations);
router.post('/', protect, createReservation);
router.put('/:id', protect, updateReservationStatus);
router.get('/:id/receipt', protect, downloadReceipt);

module.exports = router;
