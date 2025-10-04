const express = require('express');
const {
    searchFlights,
    addFlight,
    getAllFlights,
    updateFlight,
    deleteFlight,
    getFlightById,
    getStats
} = require('../controllers/flightController');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

// Public route for searching flights
router.get('/search', searchFlights);

// Admin-only route for stats
router.get('/stats', protect, admin, getStats);

// Admin-only routes
router.route('/')
    .get(protect, admin, getAllFlights)
    .post(protect, admin, addFlight);

router.route('/:id')
    .get(protect, getFlightById)
    .put(protect, admin, updateFlight)
    .delete(protect, admin, deleteFlight);

module.exports = router;