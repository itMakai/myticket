import api from './axios';

export const getUsers = (params) => api.get('/admin/users', { params });
export const updateUser = (id, data) => api.patch(`/admin/users/${id}`, data);
export const suspendUser = (id) => api.patch(`/admin/users/${id}/suspend`);
export const deleteAdminUser = (id) => api.delete(`/admin/users/${id}`);
export const getAdminEvents = (params) => api.get('/admin/events', { params });
export const featureEvent = (id) => api.patch(`/admin/events/${id}/feature`);
export const updateEventStatus = (id, data) => api.patch(`/admin/events/${id}/status`, data);
export const deleteAdminEvent = (id) => api.delete(`/admin/events/${id}`);
export const getAdminStats = () => api.get('/admin/stats');
export const getAdminBookings = (params) => api.get('/admin/bookings', { params });
export const createAdminEvent = (data) => api.post('/events', data);
