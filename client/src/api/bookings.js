import api from './axios';

export const createBooking = (data) => api.post('/bookings', data);
export const createGuestBooking = (data) => api.post('/bookings/guest', data, { skipAuth: true });
export const getBookings = (params) => api.get('/bookings', { params });
export const getBooking = (id) => api.get(`/bookings/${id}`);
export const cancelBooking = (id) => api.post(`/bookings/${id}/cancel`);

