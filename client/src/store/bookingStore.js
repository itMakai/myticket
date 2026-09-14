import { create } from 'zustand';
import * as bookingsApi from '../api/bookings';

const useBookingStore = create((set) => ({
  bookings: [],
  currentBooking: null,
  isLoading: false,
  error: null,

  fetchBookings: async (params) => {
    set({ isLoading: true, error: null });
    try {
      const response = await bookingsApi.getBookings(params);
      const bookings = Array.isArray(response.data) ? response.data : response.data.data || [];
      set({ bookings, isLoading: false });
    } catch (error) {
      set({ isLoading: false, error });
      throw error;
    }
  },

  fetchBooking: async (id) => {
    set({ isLoading: true });
    try {
      const response = await bookingsApi.getBooking(id);
      set({ currentBooking: response.data, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  createBooking: async (data) => {
    set({ isLoading: true });
    try {
      const response = await bookingsApi.createBooking(data);
      set({ isLoading: false });
      return response.data;
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  guestCreateBooking: async (data) => {
    set({ isLoading: true });
    try {
      const response = await bookingsApi.createGuestBooking(data);
      set({ isLoading: false });
      return response.data;
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  cancelBooking: async (id) => {
    set({ isLoading: true });
    try {
      await bookingsApi.cancelBooking(id);
      set((state) => ({
        bookings: state.bookings.map(b => b.id === id ? { ...b, status: 'CANCELLED' } : b),
        currentBooking: state.currentBooking?.id === id ? { ...state.currentBooking, status: 'CANCELLED' } : state.currentBooking,
        isLoading: false
      }));
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  }
}));

export default useBookingStore;
