// Clean Auth Store
import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  isAuthenticated: true,
  user: {
    name: localStorage.getItem('business_owner') || 'Business Owner',
    businessName: localStorage.getItem('business_name') || 'My Business',
    email: localStorage.getItem('business_email') || 'contact@example.com',
  },

  updateUser: (data) => set((state) => ({
    user: { ...state.user, ...data }
  })),

  login: (userData) => set({
    isAuthenticated: true,
    user: {
      name: userData?.name || 'Business Owner',
      businessName: userData?.businessName || 'My Business',
      email: userData?.email || 'contact@example.com',
    }
  }),

  logout: () => set({ isAuthenticated: false })
}));
