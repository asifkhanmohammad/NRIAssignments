import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Interceptor to attach Authorization header automatically
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Auth API calls
export const loginUser = (data) => API.post('/auth/login', data);
export const registerUser = (data) => API.post('/auth/register', data);
export const fetchProfile = () => API.get('/auth/profile');
export const forgotPasswordApi = (data) => API.post('/auth/forgot-password', data);
export const resetPasswordApi = (data) => API.post('/auth/reset-password', data);

// Restaurant API
export const fetchRestaurantInfo = () => API.get('/restaurants');
export const updateRestaurantInfo = (id, data) => API.put(`/restaurants/${id}`, data);

// Tables API
export const fetchTables = (params) => API.get('/tables', { params });
export const createTable = (data) => API.post('/tables', data);
export const updateTable = (id, data) => API.put(`/tables/${id}`, data);
export const deleteTable = (id) => API.delete(`/tables/${id}`);

// Reservations API
export const fetchReservations = (params) => API.get('/reservations', { params });
export const createReservation = (data) => API.post('/reservations', data);
export const updateReservationStatus = (id, status) => API.put(`/reservations/${id}`, { status });
export const downloadReceiptBlob = (id) => API.get(`/reservations/${id}/receipt`, { responseType: 'blob' });

// Menu API
export const fetchMenu = (params) => API.get('/menu', { params });
export const createMenuItem = (formData) => API.post('/menu', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const updateMenuItem = (id, formData) => API.put(`/menu/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const deleteMenuItem = (id) => API.delete(`/menu/${id}`);

// Reviews API
export const fetchReviews = () => API.get('/reviews');
export const createReview = (data) => API.post('/reviews', data);
export const deleteReview = (id) => API.delete(`/reviews/${id}`);

// Dashboard API
export const fetchDashboardStats = () => API.get('/dashboard/stats');

export default API;
