import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css'; // We will create this CSS file next

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/'); // Redirect to home after logout
    };

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-brand">MakeMyHoliday</Link>
            <div className="navbar-links">
                <Link to="/">Home</Link>
                {user ? (
                    <>
                        {user.role === 'admin' && (
                            <Link to="/admin/dashboard">Admin Dashboard</Link>
                        )}
                        {/* This is the new link for regular users */}
                        {user.role === 'user' && (
                            <Link to="/my-bookings">My Bookings</Link>
                        )}
                        <span className="nav-user-welcome">Welcome, {user.name}</span>
                        <button onClick={handleLogout} className="nav-button">Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;