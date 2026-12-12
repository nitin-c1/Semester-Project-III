import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import {
  Sun,
  Moon,
  Menu,
  Sparkles,
  ExternalLink
} from 'lucide-react';

const PAGE_TITLES = {
  '/': { title: 'Workspace Overview', subtitle: 'Promotional marketing co-pilot' },
  '/bulk-messaging': { title: 'Bulk Messaging', subtitle: 'Craft promotional offers with AI & dispatch in bulk to customers' },
  '/create-campaign': { title: 'Create Campaign', subtitle: 'Design structured marketing campaigns with AI copy and multi-channel delivery' },
  '/segmentation': { title: 'Customer Segmentation', subtitle: 'Excel-driven cohort analytics across Age, Gender, Areas, and Value' },
  '/contacts': { title: 'Customer Contacts', subtitle: 'Manage your real contact list for targeted bulk campaigns' },
  '/history': { title: 'Campaign History', subtitle: 'View previously dispatched bulk campaigns' },
  '/settings': { title: 'Business Settings', subtitle: 'Configure sender profile and preferences' },
};

export default function TopBar() {
  const location = useLocation();
  const {
    business,
    theme,
    toggleTheme,
    setMobileDrawerOpen
  } = useAppStore();

  const currentMeta = PAGE_TITLES[location.pathname] || {
    title: 'MarketMate Workspace',
    subtitle: 'Promotional marketing assistant'
  };

  return (
    <header className="h-16 px-4 md:px-6 bg-white/90 dark:bg-[#090A0F]/90 backdrop-blur-md border-b border-zinc-200/80 dark:border-zinc-800/80 flex items-center justify-between z-20 shrink-0 sticky top-0">
      {/* Left: Hamburger & Page Info */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setMobileDrawerOpen(true)}
          className="md:hidden p-1.5 rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-sm md:text-base font-semibold text-zinc-950 dark:text-white tracking-tight flex items-center gap-2">
            {currentMeta.title}
          </h1>
          <p className="hidden sm:block text-[11px] text-zinc-500 dark:text-zinc-400">
            {currentMeta.subtitle}
          </p>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2.5">
        <Link
          to="/"
          className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
          title="Open Landing Page"
        >
          <span>Landing Page</span>
          <ExternalLink className="w-3 h-3" />
        </Link>

        {/* Business Identifier */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-800/80 text-xs font-medium text-zinc-700 dark:text-zinc-300 border border-zinc-200/60 dark:border-zinc-700/60">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span>{business.name || 'Store'}</span>
        </div>

        {/* Dark / Light Toggle */}
        <button
          onClick={toggleTheme}
          className="p-1.5 rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 dark:text-zinc-400 transition"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-zinc-600" />
          )}
        </button>
      </div>
    </header>
  );
}
