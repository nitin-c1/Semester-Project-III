// Clean Zustand store for Bulk Offer Messenger (No API key or model in frontend state)
import { create } from 'zustand';

const DEFAULT_BUSINESS = {
  name: localStorage.getItem('business_name') || 'My Business',
  phone: localStorage.getItem('business_phone') || '',
  email: localStorage.getItem('business_email') || '',
  category: localStorage.getItem('business_category') || 'Retail / Services',
};

export const useAppStore = create((set, get) => ({
  business: DEFAULT_BUSINESS,
  theme: localStorage.getItem('marketmate-theme') || 'light',
  isSidebarCollapsed: false,
  isMobileDrawerOpen: false,

  draftCampaign: (() => {
    try {
      return JSON.parse(sessionStorage.getItem('draft_campaign') || 'null');
    } catch {
      return null;
    }
  })(),

  // Actions
  toggleSidebar: () => set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed })),
  setSidebarCollapsed: (val) => set({ isSidebarCollapsed: val }),
  setMobileDrawerOpen: (val) => set({ isMobileDrawerOpen: val }),

  setDraftCampaign: (data) => {
    try {
      if (data) sessionStorage.setItem('draft_campaign', JSON.stringify(data));
      else sessionStorage.removeItem('draft_campaign');
    } catch (e) {
      console.warn('Failed to save draft campaign to sessionStorage', e);
    }
    set({ draftCampaign: data });
  },

  clearDraftCampaign: () => {
    try {
      sessionStorage.removeItem('draft_campaign');
    } catch {}
    set({ draftCampaign: null });
  },

  toggleTheme: () => {
    const nextTheme = get().theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('marketmate-theme', nextTheme);
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    set({ theme: nextTheme });
  },

  updateBusinessSettings: (updatedFields) => {
    set((state) => {
      const updated = { ...state.business, ...updatedFields };
      if (updated.name) localStorage.setItem('business_name', updated.name);
      if (updated.phone) localStorage.setItem('business_phone', updated.phone);
      if (updated.email) localStorage.setItem('business_email', updated.email);
      if (updated.category) localStorage.setItem('business_category', updated.category);
      return { business: updated };
    });
  }
}));
