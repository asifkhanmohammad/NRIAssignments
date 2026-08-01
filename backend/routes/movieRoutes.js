const express = require('express');
const router = express.Router();
const movieController = require('../controllers/movieController');
const { verifyAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', movieController.getMovies);
router.get('/meta/filters', movieController.getFiltersMeta);
router.get('/:id', movieController.getMovieById);

// Admin endpoints
router.post('/', verifyAdmin, upload.single('poster'), movieController.addMovie);
router.put('/:id', verifyAdmin, upload.single('poster'), movieController.updateMovie);
router.delete('/:id', verifyAdmin, movieController.deleteMovie);

module.exports = router;
