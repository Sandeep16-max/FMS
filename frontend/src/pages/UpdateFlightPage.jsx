import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import flightService from '../services/flightService';

// Reusing the styles from AddFlightForm
import '../components/AddFlightForm.css';

const UpdateFlightPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        flightNumber: '',
        airline: '',
        origin: '',
        destination: '',
        departureTime: '',
        arrivalTime: '',
        price: '',
        totalSeats: '',
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        flightService.getFlightById(id)
            .then(response => {
                const flight = response.data;
                // Format dates for the datetime-local input
                const formatForInput = (date) => new Date(date).toISOString().slice(0, 16);

                setFormData({
                    flightNumber: flight.flightNumber,
                    airline: flight.airline,
                    origin: flight.origin,
                    destination: flight.destination,
                    departureTime: formatForInput(flight.departureTime),
                    arrivalTime: formatForInput(flight.arrivalTime),
                    price: flight.price,
                    totalSeats: flight.totalSeats,
                });
                setLoading(false);
            })
            .catch(err => {
                setError('Failed to fetch flight data.');
                setLoading(false);
            });
    }, [id]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await flightService.updateFlight(id, formData);
            setMessage('Flight updated successfully! Redirecting...');
            setTimeout(() => navigate('/admin/dashboard'), 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update flight.');
            setLoading(false);
        }
    };

    if (loading && !formData.flightNumber) return <div>Loading flight data...</div>;

    return (
        <div className="add-flight-container" style={{maxWidth: '800px', margin: 'auto'}}>
            <h2>Edit Flight</h2>
            {message && <p className="success-message">{message}</p>}
            {error && <p className="error-message">{error}</p>}
            <form onSubmit={handleSubmit} className="add-flight-form">
                {/* Form fields are identical to AddFlightForm, but are controlled by state */}
                <div className="form-group"><label>Flight Number</label><input type="text" name="flightNumber" value={formData.flightNumber} onChange={handleChange} required /></div>
                <div className="form-group"><label>Airline</label><input type="text" name="airline" value={formData.airline} onChange={handleChange} required /></div>
                <div className="form-group"><label>Origin</label><input type="text" name="origin" value={formData.origin} onChange={handleChange} required /></div>
                <div className="form-group"><label>Destination</label><input type="text" name="destination" value={formData.destination} onChange={handleChange} required /></div>
                <div className="form-group"><label>Departure Time</label><input type="datetime-local" name="departureTime" value={formData.departureTime} onChange={handleChange} required /></div>
                <div className="form-group"><label>Arrival Time</label><input type="datetime-local" name="arrivalTime" value={formData.arrivalTime} onChange={handleChange} required /></div>
                <div className="form-group"><label>Price ($)</label><input type="number" name="price" value={formData.price} onChange={handleChange} required min="0" /></div>
                <div className="form-group"><label>Total Seats</label><input type="number" name="totalSeats" value={formData.totalSeats} onChange={handleChange} required min="1" /></div>
                <button type="submit" className="btn-primary" disabled={loading}>
                    {loading ? 'Updating...' : 'Update Flight'}
                </button>
            </form>
        </div>
    );
};

export default UpdateFlightPage;