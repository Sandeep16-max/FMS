import axios from 'axios';

// Helper function to get user data from localStorage safely
const getUserFromStorage = () => {
    try {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    } catch (error) {
        console.error("Failed to parse user from localStorage", error);
        return null;
    }
};

const api = axios.create({
    // --- BUG FIX: Use Vite's import.meta.env for environment variables ---
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

// Interceptor to add the auth token to every request
api.interceptors.request.use(
    (config) => {
        const user = getUserFromStorage();
        if (user && user.token) {
            config.headers['Authorization'] = `Bearer ${user.token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// --- CODE QUALITY SUGGESTION: Add a response interceptor for global error handling ---
api.interceptors.response.use(
    // Any status code that lie within the range of 2xx cause this function to trigger
    (response) => response,
    // Any status codes that falls outside the range of 2xx cause this function to trigger
    (error) => {
        // Check if the error is a 401 Unauthorized (e.g., token expired)
        if (error.response && error.response.status === 401) {
            // Remove the user from storage
            localStorage.removeItem('user');
            // Redirect to the login page
            // We use window.location to force a full page refresh, clearing all state.
            window.location.href = '/login';
            // You could also dispatch a custom event here to update the UI without a full refresh
        }
        // Return the error so that individual .catch() blocks can still handle it
        return Promise.reject(error);
    }
);

export default api;