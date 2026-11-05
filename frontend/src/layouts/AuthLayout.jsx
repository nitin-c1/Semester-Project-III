import React from 'react';
import { Outlet } from 'react-router-dom';
import ToastContainer from '@/components/common/ToastContainer';

export default function AuthLayout() {
  return (
    <div className="min-h-screen w-full bg-warm-50 dark:bg-slate-950 font-sans">
      <Outlet />
      <ToastContainer />
    </div>
  );
}
