const express = require('express');
const { createBooking, getMyBookings, cancelBooking } = require('../controllers/bookingController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();
router.use((req, res, next) => {
  console.log(`[${req.method}] ${req.originalUrl}`);
  next();
});

// All routes in this file are protected
router.use(protect);

router.route('/')
    .post(createBooking);

router.route('/mybookings')
    .get(getMyBookings);

router.route('/:id')
    .delete(cancelBooking);

module.exports = router;
