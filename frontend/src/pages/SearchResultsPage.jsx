import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import flightService from '../services/flightService';
import { useAuth } from '../context/AuthContext';
import { useQuery } from '../hooks/useQuery';
import './SearchResultsPage.css';

const SearchResultsPage = () => {
    const [flights, setFlights] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { user } = useAuth();
    const query = useQuery();

    useEffect(() => {
        const origin = query.get('origin');
        const destination = query.get('destination');
        const date = query.get('date');

        // Handle case where search params are missing
        if (!origin || !destination || !date) {
            setError('Missing search parameters. Please start a new search from the homepage.');
            setLoading(false);
            return; // Stop the effect
        }

        const fetchFlights = async () => {
            try {
                // Reset state for new search
                setLoading(true);
                setError('');
                const response = await flightService.searchFlights(origin, destination, date);
                setFlights(response.data);
            } catch (err) {
                console.error('Failed to fetch flights:', err);
                setError('Failed to fetch flights. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchFlights();
        // Using explicit dependencies ensures the effect only runs when a search term changes.
    }, [query.get('origin'), query.get('destination'), query.get('date')]);

    if (loading) {
        return <div className="loading">Searching for flights...</div>;
    }

    if (error) {
        return <div className="error-message">{error}</div>;
    }

    return (
        <div className="search-results-container">
            <h2>Available Flights</h2>
            {flights.length > 0 ? (
                <div className="flights-list">
                    {flights.map(flight => (
                        // Integrated flight card for clarity and self-containment
                        <div key={flight._id} className="flight-card">
                            <div className="flight-details">
                                <h3>{flight.airline} - {flight.flightNumber}</h3>
                                <p><strong>{flight.origin} &rarr; {flight.destination}</strong></p>
                                <p><strong>Departure:</strong> {new Date(flight.departureTime).toLocaleString()}</p>
                                <p><strong>Price:</strong> Rs{flight.price}</p>
                                <p><strong>Seats Available:</strong> {flight.availableSeats}</p>
                            </div>
                            <div className="flight-actions">
                                {user ? (
                                    flight.availableSeats > 0 ? (
                                        <Link to={`/booking/${flight._id}`} className="btn-primary">
                                            Book Now
                                        </Link>
                                    ) : (
                                        <button className="btn-disabled" disabled>Fully Booked</button>
                                    )
                                ) : (
                                    <p className="login-prompt">
                                        <Link to="/login">Log in</Link> to book
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <p>No flights found for your search criteria.</p>
            )}
        </div>
    );
};

export default SearchResultsPage;
