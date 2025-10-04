import api from './api';

const API_URL = '/bookings';

/**
 * Creates a new booking for a specific flight.
 * @param {string} flightId - The ID of the flight to book.
 * @param {number} seatsBooked - The number of seats to book.
 * @returns {Promise} - The promise from the API call.
 */
const createBooking = (flightId, seatsBooked) => {
    return api.post(API_URL, { flightId, seatsBooked });
};

/**
 * Gets all bookings for the currently logged-in user.
 * @returns {Promise} - The promise from the API call.
 */
const getMyBookings = () => {
    return api.get(`${API_URL}/mybookings`);
};

/**
 * Cancels a booking by its ID.
 * @param {string} bookingId - The ID of the booking to cancel.
 * @returns {Promise} - The promise from the API call.
 */
const cancelBooking = (bookingId) => {
    return api.delete(`${API_URL}/${bookingId}`);
};

export default {
    createBooking,
    getMyBookings,
    cancelBooking, 
};
