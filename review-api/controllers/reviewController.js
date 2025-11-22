const Review = require('../models/review');

// POST: नया रिव्यू जोड़ना
exports.addReview = async (req, res) => {
    const { rating, reviewText, reviewerName } = req.body;

    if (!rating || !reviewText || rating < 1 || rating > 5) {
        return res.status(400).json({
            error: 'Rating (1-5) and review text are required.'
        });
    }

    try {
        const newReview = new Review({
            rating,
            reviewText,
            reviewerName: reviewerName || 'Anonymous'
        });

        const savedReview = await newReview.save();
        res.status(201).json({
            message: 'Review submitted successfully!',
            review: savedReview
        });
    } catch (err) {
        console.error('Error saving review:', err);
        res.status(500).json({ error: 'Failed to save review.' });
    }
};

// GET: सभी रिव्यू प्राप्त करना
exports.getReviews = async (req, res) => {
    try {
        const reviews = await Review.find().sort({ date: -1 });
        res.json(reviews);
    } catch (err) {
        console.error('Error retrieving reviews:', err);
        res.status(500).json({ error: 'Failed to retrieve reviews.' });
    }
};
