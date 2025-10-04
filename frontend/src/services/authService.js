import api from './api';

const API_URL = '/auth';

const login = (email, password) => {
    return api.post(`${API_URL}/login`, { email, password });
};

const register = (name, email, password, role) => {
    return api.post(`${API_URL}/register`, { name, email, password, role });
};

const logout = () => {
    localStorage.removeItem('user');
};

export default {
    login,
    register,
    logout
};