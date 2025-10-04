import React, { useState, useEffect } from 'react';
import bookingService from '../services/bookingService';
import './MyBookingsPage.css';

const MyBookingsPage = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [cancelingId, setCancelingId] = useState(null);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const response = await bookingService.getMyBookings();
                setBookings(response.data);
            } catch (err) {
                setError('Failed to load your bookings.');
            } finally {
                setLoading(false);
            }
        };
        fetchBookings();
    }, []);

    const handleCancel = async (bookingId) => {
        const confirmCancel = window.confirm('Are you sure you want to cancel this booking?');
        if (!confirmCancel) return;

        setCancelingId(bookingId);
        try {
            await bookingService.cancelBooking(bookingId); // You’ll need this endpoint in your service
            setBookings(prev => prev.filter(b => b._id !== bookingId));
        } catch (err) {
            alert('Failed to cancel booking.');
        } finally {
            setCancelingId(null);
        }
    };

    if (loading) return <div className="loading">Loading your bookings...</div>;
    if (error) return <div className="error-message">{error}</div>;

    return (
        <div className="my-bookings-container">
            <h2>My Bookings</h2>
            {bookings.length === 0 ? (
                <p className="no-bookings">You have no bookings yet. Find a flight to get started!</p>
            ) : (
                <div className="bookings-list">
                    {bookings.map(booking => (
                        <div key={booking._id} className="booking-card">
                            <div className="booking-card-header">
                                <h4>Flight: {booking.flight.flightNumber}</h4>
                                <span className="booking-date">
                                    Booked on: {new Date(booking.createdAt).toLocaleDateString()}
                                </span>
                            </div>
                            <div className="booking-card-body">
                                <p><strong>Booking ID:</strong> {booking.bookingId}</p>
                                <p><strong>{booking.flight.origin} &rarr; {booking.flight.destination}</strong></p>
                                <p><strong>Airline:</strong> {booking.flight.airline}</p>
                                <p><strong>Departure:</strong> {new Date(booking.flight.departureTime).toLocaleString()}</p>
                                <p><strong>Seats Booked:</strong> {booking.seatsBooked}</p>
                                <button
                                    className="cancel-button"
                                    onClick={() => handleCancel(booking._id)}
                                    disabled={cancelingId === booking._id}
                                >
                                    {cancelingId === booking._id ? 'Cancelling...' : 'Cancel Booking'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyBookingsPage;
