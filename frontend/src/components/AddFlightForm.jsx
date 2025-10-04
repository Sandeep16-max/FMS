import React, { useState } from 'react';
import flightService from '../services/flightService';
import { useAuth } from '../context/AuthContext';
import './AddFlightForm.css';

const initialFormData = {
    flightNumber: '',
    airline: '',
    origin: '',
    destination: '',
    departureTime: '',
    arrivalTime: '',
    price: '',
    totalSeats: '',
};

const AddFlightForm = () => {
    const [formData, setFormData] = useState(initialFormData);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { user } = useAuth();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        // Clear error when user edits input
        setError('');
        setMessage('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        // Validate arrival time after departure time
        if (formData.departureTime && formData.arrivalTime) {
            const departure = new Date(formData.departureTime);
            const arrival = new Date(formData.arrivalTime);

            if (arrival <= departure) {
                setError('Arrival time must be after departure time.');
                return; // stop submission
            }
        }

        setLoading(true);

        try {
            await flightService.addFlight(formData);
            setMessage('Flight added successfully!');
            setFormData(initialFormData); // Reset form
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to add flight.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="add-flight-container">
            <h2>Add a New Flight</h2>
            {message && <p className="success-message">{message}</p>}
            {error && <p className="error-message">{error}</p>}
            <form onSubmit={handleSubmit} className="add-flight-form">
                <div className="form-group">
                    <label>Flight Number</label>
                    <input
                        type="text"
                        name="flightNumber"
                        value={formData.flightNumber}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Airline</label>
                    <input
                        type="text"
                        name="airline"
                        value={formData.airline}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Origin</label>
                    <input
                        type="text"
                        name="origin"
                        value={formData.origin}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Destination</label>
                    <input
                        type="text"
                        name="destination"
                        value={formData.destination}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Departure Time</label>
                    <input
                        type="datetime-local"
                        name="departureTime"
                        value={formData.departureTime}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Arrival Time</label>
                    <input
                        type="datetime-local"
                        name="arrivalTime"
                        value={formData.arrivalTime}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Price (Rs)</label>
                    <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        required
                        min="0"
                    />
                </div>
                <div className="form-group">
                    <label>Total Seats</label>
                    <input
                        type="number"
                        name="totalSeats"
                        value={formData.totalSeats}
                        onChange={handleChange}
                        required
                        min="1"
                    />
                </div>
                <button type="submit" className="btn-primary" disabled={loading}>
                    {loading ? 'Adding Flight...' : 'Add Flight'}
                </button>
            </form>
        </div>
    );
};

export default AddFlightForm;
