import axios from 'axios';

const API_URL_USERS = 'http://127.0.0.1:8000/api/v1/users';
const API_URL_VISITS = 'http://127.0.0.1:8000/api/v1/visits';

const register = (userData) => axios.post(`${API_URL_USERS}/register`, userData);
const login = (userData) => axios.post(`${API_URL_USERS}/login`, userData);
const getMe = (token) => axios.get(`${API_URL_USERS}/me`, { headers: { Authorization: `Bearer ${token}` } });
const trackVisit = (visitData) => axios.post(`${API_URL_VISITS}/track-visit`, visitData);

const authService = {
  register,
  login,
  getMe,
  trackVisit,
};

export default authService;