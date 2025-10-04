import api from './api';

const API_URL = '/flights';

const searchFlights = (origin, destination, date) => {
    return api.get(`${API_URL}/search?origin=${origin}&destination=${destination}&date=${date}`);
};

const addFlight = (flightData) => {
    // Token is automatically added by the interceptor
    return api.post(API_URL, flightData);
};

const getAllFlights = () => {
    return api.get(API_URL);
};

const getFlightById = (id) => {
    return api.get(`${API_URL}/${id}`);
};

const updateFlight = (id, flightData) => {
    return api.put(`${API_URL}/${id}`, flightData);
};

const deleteFlight = (id) => {
    return api.delete(`${API_URL}/${id}`);
};

const getStats = () => {
    return api.get(`${API_URL}/stats`);
};


export default { searchFlights, addFlight, getAllFlights, getFlightById, updateFlight, deleteFlight, getStats };