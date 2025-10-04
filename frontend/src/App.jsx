import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
// We will create these components in the next steps
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SearchResultsPage from './pages/SearchResultsPage';
import RegisterPage from './pages/RegisterPage'; // Import RegisterPage
import AdminDashboardPage from './pages/AdminDashboardPage'; // Import the Admin page
import AddFlightPage from './pages/AddFlightPage';
import UpdateFlightPage from './pages/UpdateFlightPage';
import BookingPage from './pages/BookingPage';
import MyBookingsPage from './pages/MyBookingsPage';
import ProtectedRoute from './components/ProtectedRoute'; // Import the ProtectedRoute
import Navbar from './components/Navbar'; // Import Navbar component
import './App.css'; // Using the default App.css for now
import footer from "./components/footer.jsx";
import Footer from "./components/footer.jsx";
function App() {
    return (
        <Router>
            <Navbar /> {/* Render Navbar here */}
            <main className="container">
                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<HomePage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/search" element={<SearchResultsPage />} />

                    {/* Admin Only Routes */}
                    <Route
                        path="/admin/dashboard"
                        element={
                            <ProtectedRoute adminOnly={true}>
                                <AdminDashboardPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin/flight/add"
                        element={
                            <ProtectedRoute adminOnly={true}>
                                <AddFlightPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin/flight/edit/:id"
                        element={
                            <ProtectedRoute adminOnly={true}>
                                <UpdateFlightPage />
                            </ProtectedRoute>
                        }
                    />

                    {/* Logged-in User Routes */}
                    <Route
                        path="/booking/:flightId"
                        element={
                            <ProtectedRoute>
                                <BookingPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/my-bookings"
                        element={
                            <ProtectedRoute>
                                <MyBookingsPage />
                            </ProtectedRoute>
                        }
                    />
                </Routes>
            </main>
            <Footer></Footer>

        </Router>
    );
}

export default App;