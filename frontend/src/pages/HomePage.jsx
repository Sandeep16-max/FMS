import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
    const [origin, setOrigin] = useState('');
    const [destination, setDestination] = useState('');
    const [date, setDate] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (origin && destination && date) {
            navigate(`/search?origin=${origin}&destination=${destination}&date=${date}`);
        } else {
            alert('Please fill in all fields.');
        }
    };

    return (
        <div className="home-container">
            <section className="hero-section">
                <div className="hero-content">
                    <h1>Book Your Next Adventure</h1>
                    <p>Compare, search, and fly with the best deals available.</p>
                    <form onSubmit={handleSearch} className="search-form">
                        <input
                            type="text"
                            placeholder="Origin"
                            value={origin}
                            onChange={(e) => setOrigin(e.target.value)}
                            required
                        />
                        <input
                            type="text"
                            placeholder="Destination"
                            value={destination}
                            onChange={(e) => setDestination(e.target.value)}
                            required
                        />
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            required
                        />
                        <button type="submit" className="btn-primary">Search Flights</button>
                    </form>
                </div>
            </section>

            {/* Featured Section */}
            <section className="features-section">
                <h2>Why Choose MakeMyHoliday?</h2>
                <div className="features">
                    <div className="feature-card">
                        <h3>Best Prices</h3>
                        <p>We compare across airlines to get you the lowest fare.</p>
                    </div>
                    <div className="feature-card">
                        <h3>Global Coverage</h3>
                        <p>Book flights to 100+ countries worldwide.</p>
                    </div>
                    <div className="feature-card">
                        <h3>Easy Booking</h3>
                        <p>Fast, smooth, and secure booking experience.</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
