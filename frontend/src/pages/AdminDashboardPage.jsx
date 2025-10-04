import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import flightService from '../services/flightService';
import { useAuth } from '../context/AuthContext';
import './AdminDashboardPage.css';

const AdminDashboardPage = () => {
    const [flights, setFlights] = useState([]);
    const [stats, setStats] = useState({ totalFlights: 0 });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { user } = useAuth();

    const fetchData = async () => {
        setLoading(true);
        try {
            // Fetch stats and flights in parallel for efficiency
            const [statsResponse, flightsResponse] = await Promise.all([
                flightService.getStats(),
                flightService.getAllFlights(),
            ]);
            setStats(statsResponse.data);
            setFlights(flightsResponse.data);
            setError('');
        } catch (err) {
            setError('Failed to load dashboard data. Please try again later.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this flight?')) {
            try {
                await flightService.deleteFlight(id);
                // Refetch all data to update stats and list
                fetchData();
            } catch (err) {
                alert('Failed to delete flight.');
            }
        }
    };

    if (loading) return <div>Loading Dashboard...</div>;

    return (
        <div>
            <div className="page-header">
                <h1>Admin Dashboard</h1>
                <p>Welcome back, {user?.name}! Here's an overview of the system.</p>
            </div>

            {error && <p className="error-message">{error}</p>}

            <div className="stats-container">
                <div className="stat-card">
                    <h3>Total Flights</h3>
                    <p className="stat-number">{stats.totalFlights}</p>
                </div>
                {/* You can add more stat cards here for users, bookings, etc. */}
            </div>

            <div className="dashboard-header">
                <h2>Flight Management</h2>
                <Link to="/admin/flight/add" className="btn-primary">Add New Flight</Link>
            </div>
            <table className="flight-table">
                <thead>
                    <tr>
                        <th>Flight No.</th>
                        <th>Airline</th>
                        <th>Origin</th>
                        <th>Destination</th>
                        <th>Departure</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {flights.length > 0 ? (
                        flights.map(flight => (
                            <tr key={flight._id}>
                                <td>{flight.flightNumber}</td>
                                <td>{flight.airline}</td>
                                <td>{flight.origin}</td>
                                <td>{flight.destination}</td>
                                <td>{new Date(flight.departureTime).toLocaleString()}</td>
                                <td className="actions-cell">
                                    <Link to={`/admin/flight/edit/${flight._id}`} className="btn-update">Update</Link>
                                    <button onClick={() => handleDelete(flight._id)} className="btn-delete">Delete</button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="6" style={{ textAlign: 'center' }}>No flights found. Add one to get started!</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default AdminDashboardPage;