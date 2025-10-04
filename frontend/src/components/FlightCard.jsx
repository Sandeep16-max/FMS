import React from 'react';
import './FlightCard.css'; // We will create this CSS file next

const FlightCard = ({ flight }) => {
    // Helper function to format date and time
    const formatDateTime = (dateString) => {
        const options = { hour: '2-digit', minute: '2-digit', hour12: true };
        return new Date(dateString).toLocaleTimeString('en-US', options);
    };

    return (
        <div className="flight-card">
            <div className="card-section airline-info">
                <h3>{flight.airline}</h3>
                <p>{flight.flightNumber}</p>
            </div>
            <div className="card-section route-info">
                <div className="time-location">
                    <span className="time">{formatDateTime(flight.departureTime)}</span>
                    <span className="location">{flight.origin}</span>
                </div>
                <div className="arrow">→</div>
                <div className="time-location">
                    <span className="time">{formatDateTime(flight.arrivalTime)}</span>
                    <span className="location">{flight.destination}</span>
                </div>
            </div>
            <div className="card-section price-info">
                <h2>${flight.price.toFixed(2)}</h2>
                <button className="btn-book">Book Now</button>
            </div>
        </div>
    );
};

export default FlightCard;