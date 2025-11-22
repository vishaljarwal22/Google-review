const express = require('express');
const { addReview, getReviews } = require('../controllers/reviewController');
const router = express.Router();

router.post('/reviews', addReview);
router.get('/reviews', getReviews);

module.exports = router;
