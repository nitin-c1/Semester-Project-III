import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '@/components/layout/Sidebar';
import TopBar from '@/components/layout/TopBar';
import MobileDrawer from '@/components/layout/MobileDrawer';
import ToastContainer from '@/components/common/ToastContainer';

export default function AppLayout() {
  return (
    <div className="flex h-screen w-full bg-[#FAFAFC] dark:bg-[#090A0F] overflow-hidden font-sans text-zinc-900 dark:text-zinc-100 antialiased selection:bg-indigo-600 selection:text-white">
      <Sidebar />
      <MobileDrawer />

      <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden">
        <TopBar />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 space-y-6">
          <Outlet />
        </main>
      </div>

      <ToastContainer />
    </div>
  );
}
