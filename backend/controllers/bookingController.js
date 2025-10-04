const { v4: uuidv4 } = require('uuid'); 
const Booking = require('../models/Booking');
const Flight = require('../models/Flight');
const mongoose = require('mongoose');

// @desc    Create a new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res) => {
    const { flightId, seatsBooked } = req.body;
    const userId = req.user._id; // From 'protect' middleware

    if (!flightId || !seatsBooked) {
        return res.status(400).json({ message: 'Flight ID and number of seats are required.' });
    }

    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const flight = await Flight.findById(flightId).session(session);

        if (!flight) {
            throw new Error('Flight not found.');
        }

        if (flight.availableSeats < seatsBooked) {
            throw new Error('Not enough available seats on this flight.');
        }

        // Decrease available seats
        flight.availableSeats -= seatsBooked;
        await flight.save({ session });

        const bookingId = uuidv4();

        // Create the booking
        const booking = new Booking({
            bookingId, 
            flight: flightId,
            user: userId,
            seatsBooked,
        });

        const createdBooking = await booking.save({ session });

        await session.commitTransaction();
        session.endSession();

        res.status(201).json(createdBooking);

    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        res.status(400).json({ message: error.message || 'Booking failed.' });
    }
};

// @desc    Get bookings for the logged-in user
// @route   GET /api/bookings/mybookings
// @access  Private
const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user._id })
            .populate('flight')
            .sort({ createdAt: -1 });

        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Cancel a booking and restore seats
// @route   DELETE /api/bookings/:id
// @access  Private
const cancelBooking = async (req, res) => {
    const bookingId = req.params.id;
    const userId = req.user._id;

    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const booking = await Booking.findById(bookingId).session(session);

        if (!booking) {
            throw new Error('Booking not found.');
        }

        if (booking.user.toString() !== userId.toString()) {
            throw new Error('You are not authorized to cancel this booking.');
        }

        const flight = await Flight.findById(booking.flight).session(session);
        if (flight) {
            flight.availableSeats += booking.seatsBooked;
            await flight.save({ session });
        }

        await booking.deleteOne({ session });

        await session.commitTransaction();
        session.endSession();

        res.status(200).json({ message: 'Booking cancelled successfully.' });

    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        res.status(400).json({ message: error.message || 'Cancellation failed.' });
    }
};

module.exports = {
    createBooking,
    getMyBookings,
    cancelBooking,
};
