// Toast notifications store
import { create } from 'zustand';

export const useToastStore = create((set, get) => ({
  toasts: [],

  addToast: ({ title, description, type = 'info', duration = 4000, action = null }) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    const newToast = { id, title, description, type, action };

    set((state) => ({ toasts: [...state.toasts, newToast] }));

    if (duration > 0) {
      setTimeout(() => {
        get().removeToast(id);
      }, duration);
    }
    return id;
  },

  removeToast: (id) => set((state) => ({
    toasts: state.toasts.filter(t => t.id !== id)
  })),

  clearAll: () => set({ toasts: [] })
}));

// Convenience helper
export const toast = {
  success: (title, description, action) => useToastStore.getState().addToast({ title, description, type: 'success', action }),
  info: (title, description, action) => useToastStore.getState().addToast({ title, description, type: 'info', action }),
  warning: (title, description, action) => useToastStore.getState().addToast({ title, description, type: 'warning', action }),
  error: (title, description, action) => useToastStore.getState().addToast({ title, description, type: 'error', action }),
};
