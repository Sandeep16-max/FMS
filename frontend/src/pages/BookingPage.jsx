import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import flightService from '../services/flightService';
import bookingService from '../services/bookingService';
import './BookingPage.css';

const BookingPage = () => {
    const { flightId } = useParams();
    const navigate = useNavigate();
    const [flight, setFlight] = useState(null);
    const [seats, setSeats] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        const fetchFlight = async () => {
            try {
                const response = await flightService.getFlightById(flightId);
                setFlight(response.data);
            } catch (err) {
                setError('Could not load flight details.');
            } finally {
                setLoading(false);
            }
        };
        fetchFlight();
    }, [flightId]);

    const handleBooking = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            await bookingService.createBooking(flightId, seats);
            setSuccess('Booking successful! Redirecting to your bookings...');
            setTimeout(() => navigate('/my-bookings'), 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Booking failed. Please try again.');
            setLoading(false);
        }
    };

    if (loading && !flight) return <div>Loading Flight Details...</div>;
    if (error && !flight) return <div className="error-message">{error}</div>;
    if (!flight) return <div>Flight not found.</div>;

    return (
        <div className="booking-container">
            <h2>Book a Seat</h2>

            <div className="flight-summary">
                <h3>{flight.airline} - {flight.flightNumber}</h3>
                <p>{flight.origin} to {flight.destination}</p>
                <p>Departure: {new Date(flight.departureTime).toLocaleString()}</p>
                <p>Price per seat: ₹{flight.price}</p>
                <p>Seats Available: {flight.availableSeats}</p>
            </div>

            {success && <p className="success-message">{success}</p>}
            {error && <p className="error-message">{error}</p>}

            {!success && (
                <form onSubmit={handleBooking} className="booking-form">
                    <div className="form-group seat-selector">
                        <label htmlFor="seats">Number of Seats</label>
                        <div className="seat-stepper">
                            <button
                                type="button"
                                className="stepper-btn"
                                onClick={() => setSeats((prev) => Math.max(1, prev - 1))}
                                disabled={seats <= 1}
                            >
                                −
                            </button>
                            <span className="seat-count">{seats}</span>
                            <button
                                type="button"
                                className="stepper-btn"
                                onClick={() =>
                                    setSeats((prev) => Math.min(flight.availableSeats, prev + 1))
                                }
                                disabled={seats >= flight.availableSeats}
                            >
                                +
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn-primary"
                        disabled={loading || flight.availableSeats < 1}
                    >
                        {loading
                            ? 'Confirming...'
                            : `Confirm Booking for ₹${flight.price * seats}`}
                    </button>

                    {flight.availableSeats < 1 && (
                        <p className="error-message">This flight is fully booked.</p>
                    )}
                </form>
            )}
        </div>
    );
};

export default BookingPage;
