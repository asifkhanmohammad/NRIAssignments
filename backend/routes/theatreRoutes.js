const express = require('express');
const router = express.Router();
const theatreController = require('../controllers/theatreController');
const { verifyAdmin } = require('../middleware/auth');

router.get('/', theatreController.getTheatres);
router.get('/:theatreId/screens', theatreController.getScreensByTheatre);

// Admin endpoints
router.post('/', verifyAdmin, theatreController.addTheatre);
router.put('/:id', verifyAdmin, theatreController.updateTheatre);
router.delete('/:id', verifyAdmin, theatreController.deleteTheatre);

router.post('/screens', verifyAdmin, theatreController.addScreen);

module.exports = router;
