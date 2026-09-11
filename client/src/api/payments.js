import api from './axios';

export const getPaymentStatus = (bookingId) => api.get(`/payments/status/${bookingId}`);
