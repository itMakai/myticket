import { create } from 'zustand';
import * as eventsApi from '../api/events';

const useEventStore = create((set) => ({
  events: [],
  currentEvent: null,
  totalPages: 1,
  isLoading: false,

  fetchEvents: async (params) => {
    set({ isLoading: true });
    try {
      const response = await eventsApi.getEvents(params);
      set({ 
        events: response.data.data, 
        totalPages: response.data.meta?.totalPages || 1,
        isLoading: false 
      });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  fetchEvent: async (id) => {
    set({ isLoading: true });
    try {
      const response = await eventsApi.getEvent(id);
      set({ currentEvent: response.data, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  clearCurrentEvent: () => set({ currentEvent: null }),
}));

export default useEventStore;
