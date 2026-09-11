import api from './axios';

export const getEvents = (params) => api.get('/events', { params, skipAuth: true });
export const getEvent = (id) => api.get(`/events/${id}`, { skipAuth: true });
export const createEvent = (data) => api.post('/events', data);
export const updateEvent = (id, data) => api.put(`/events/${id}`, data);
export const deleteEvent = (id) => api.delete(`/events/${id}`);
export const getAttendees = (eventId, params) => api.get(`/events/${eventId}/attendees`, { params });
export const addTicketType = (eventId, data) => api.post(`/events/${eventId}/tickets`, data);
export const updateTicketType = (eventId, typeId, data) => api.put(`/events/${eventId}/tickets/${typeId}`, data);
export const deleteTicketType = (eventId, typeId) => api.delete(`/events/${eventId}/tickets/${typeId}`);
export const getMyRsvp = (eventId) => api.get(`/events/${eventId}/rsvp/me`);
export const saveRsvp = (eventId, status) => api.post(`/events/${eventId}/rsvp`, { status });
