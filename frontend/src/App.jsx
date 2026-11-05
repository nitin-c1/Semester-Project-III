import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from '@/pages/LandingPage';
import BulkMessagingPage from '@/pages/BulkMessagingPage';
import CreateCampaignPage from '@/pages/CreateCampaignPage';
import ContactsPage from '@/pages/ContactsPage';
import CampaignHistoryPage from '@/pages/CampaignHistoryPage';
import CustomerSegmentationPage from '@/pages/CustomerSegmentationPage';
import SettingsPage from '@/pages/SettingsPage';
import CreateOfferPage from '@/pages/CreateOfferPage';
import OfferRedemptionPage from '@/pages/OfferRedemptionPage';
import AppLayout from '@/layouts/AppLayout';
import { useAppStore } from '@/store/useAppStore';

export default function App() {
  const { theme } = useAppStore();

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <BrowserRouter>
      <Routes>
        {/* Public QR Code Redemption Page for Scanning Customers */}
        <Route path="/redeem/:slug" element={<OfferRedemptionPage />} />

        {/* World-class Landing Page */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/landing" element={<LandingPage />} />

        {/* Core Application Workspace */}
        <Route element={<AppLayout />}>
          <Route path="bulk-messaging" element={<BulkMessagingPage />} />
          <Route path="create-campaign" element={<CreateCampaignPage />} />
          <Route path="offers" element={<CreateOfferPage />} />
          <Route path="offers/create" element={<CreateOfferPage />} />
          <Route path="segmentation" element={<CustomerSegmentationPage />} />
          <Route path="contacts" element={<ContactsPage />} />
          <Route path="history" element={<CampaignHistoryPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>

        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/bulk-messaging" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
