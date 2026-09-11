import api from './axios';

export const getStats = () => api.get('/dashboard/stats');
export const getOrganizerEvents = (params) => api.get('/dashboard/events', { params });
