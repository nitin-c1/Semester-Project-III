import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '@/components/common/Button';
import { Store, Home, ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-warm-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6 text-center font-sans">
      <div className="w-20 h-20 rounded-3xl bg-peach-100 dark:bg-peach-950 text-peach-600 dark:text-peach-400 flex items-center justify-center mb-6 shadow-soft animate-bounce">
        <Store className="w-10 h-10" />
      </div>

      <span className="text-xs font-bold uppercase tracking-widest text-brand-600 dark:text-brand-400 mb-2">
        Error 404 • Page Not Found
      </span>

      <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
        Looks like these crumbs blew away! 🥐
      </h1>

      <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mb-8 leading-relaxed">
        The marketing page or recipe you are looking for doesn't exist or has moved. Let's get you back to your Sweet Crumbs bakery cockpit.
      </p>

      <div className="flex items-center gap-3">
        <Button variant="outline" size="md" onClick={() => navigate(-1)} leftIcon={ArrowLeft}>
          Go Back
        </Button>
        <Button variant="primary" size="md" onClick={() => navigate('/')} leftIcon={Home}>
          Back to Dashboard
        </Button>
      </div>
    </div>
  );
}
