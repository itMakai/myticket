import api from './axios';

export const getUsers = (params) => api.get('/admin/users', { params });
export const updateUser = (id, data) => api.put(`/admin/users/${id}`, data);
export const suspendUser = (id) => api.post(`/admin/users/${id}/suspend`);
export const getAdminEvents = (params) => api.get('/admin/events', { params });
export const featureEvent = (id) => api.post(`/admin/events/${id}/feature`);
export const updateEventStatus = (id, data) => api.put(`/admin/events/${id}/status`, data);
export const getAdminStats = () => api.get('/admin/stats');
export const getAdminBookings = (params) => api.get('/admin/bookings', { params });
