import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import {
  Send,
  Megaphone,
  Users,
  History,
  Settings,
  X,
  Sparkles,
  PieChart,
  Home,
  Ticket
} from 'lucide-react';

const NAV_ITEMS = [
  { name: 'Bulk Messaging', path: '/bulk-messaging', icon: Send, badge: 'Direct' },
  { name: 'Create Campaign', path: '/create-campaign', icon: Megaphone, badge: 'AI' },
  { name: 'Create Offer', path: '/offers', icon: Ticket, badge: 'QR' },
  { name: 'Customer Segmentation', path: '/segmentation', icon: PieChart, badge: 'Excel' },
  { name: 'Campaign History', path: '/history', icon: History },
  { name: 'Contacts List', path: '/contacts', icon: Users },
  { name: 'API & Settings', path: '/settings', icon: Settings },
];

export default function MobileDrawer() {
  const { isMobileDrawerOpen, setMobileDrawerOpen, business } = useAppStore();

  if (!isMobileDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden flex animate-in fade-in duration-200">
      <div
        className="fixed inset-0 bg-zinc-950/60 backdrop-blur-sm"
        onClick={() => setMobileDrawerOpen(false)}
      />

      <div className="relative w-72 max-w-full bg-white dark:bg-[#0B0C10] h-full flex flex-col shadow-2xl z-10 animate-in slide-in-from-left duration-200 border-r border-zinc-200/80 dark:border-zinc-800/80">
        <div className="h-16 px-4 border-b border-zinc-200/80 dark:border-zinc-800/80 flex items-center justify-between">
          <Link
            to="/"
            onClick={() => setMobileDrawerOpen(false)}
            className="flex items-center gap-2.5"
          >
            <div className="w-7 h-7 rounded-lg bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 flex items-center justify-center font-bold">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400 dark:text-indigo-600" />
            </div>
            <div>
              <span className="font-semibold text-sm tracking-tight text-zinc-900 dark:text-white">
                MarketMate AI
              </span>
              <span className="text-[10px] text-zinc-400 block">{business.name || 'Workspace'}</span>
            </div>
          </Link>
          <button
            onClick={() => setMobileDrawerOpen(false)}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            aria-label="Close navigation menu"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          <Link
            to="/"
            onClick={() => setMobileDrawerOpen(false)}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/60 transition"
          >
            <Home className="w-4 h-4 shrink-0 text-zinc-400" />
            <span>Landing Page / Home</span>
          </Link>

          <div className="pt-3 pb-1 px-3">
            <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-400 dark:text-zinc-600">
              Workspace
            </span>
          </div>

          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMobileDrawerOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition ${
                    isActive
                      ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-950 dark:text-white font-semibold'
                      : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800/60'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="flex-1">{item.name}</span>
                {item.badge && (
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-200/60 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </div>
      </div>
    </div>
  );
}
