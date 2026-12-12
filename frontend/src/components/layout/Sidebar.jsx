import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import {
  Send,
  Megaphone,
  Users,
  History,
  Settings,
  ChevronLeft,
  ChevronRight,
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
  { name: 'Business Settings', path: '/settings', icon: Settings },
];

export default function Sidebar() {
  const { isSidebarCollapsed, toggleSidebar, business } = useAppStore();

  return (
    <aside
      className={`hidden md:flex flex-col border-r border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-[#0B0C10] transition-all duration-200 z-30 shrink-0 select-none ${
        isSidebarCollapsed ? 'w-18' : 'w-64'
      }`}
    >
      {/* Brand Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-zinc-200/80 dark:border-zinc-800/80">
        <Link
          to="/"
          className={`flex items-center gap-3 overflow-hidden group ${
            isSidebarCollapsed ? 'justify-center w-full' : ''
          }`}
          title="Return to Landing Page"
        >
          <div className="w-8 h-8 rounded-lg bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 flex items-center justify-center font-bold shadow-xs shrink-0 transition-transform group-hover:scale-105">
            <Sparkles className="w-4 h-4 text-indigo-400 dark:text-indigo-600" />
          </div>
          {!isSidebarCollapsed && (
            <div className="truncate min-w-0">
              <span className="font-semibold text-sm tracking-tight text-zinc-950 dark:text-white block truncate">
                MarketMate<span className="text-indigo-600 dark:text-indigo-400 font-bold"> AI</span>
              </span>
              <span className="text-[11px] text-zinc-400 dark:text-zinc-500 truncate block">
                {business.name || 'Marketing Workspace'}
              </span>
            </div>
          )}
        </Link>

        {!isSidebarCollapsed && (
          <button
            onClick={toggleSidebar}
            className="p-1 rounded-md text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
            title="Collapse sidebar"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Navigation Links */}
      <div className="flex-1 py-4 px-2.5 space-y-1 overflow-y-auto">
        {/* Home / Landing link */}
        <Link
          to="/"
          className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800/60 transition ${
            isSidebarCollapsed ? 'justify-center px-0' : ''
          }`}
          title="Landing Page / Home"
        >
          <Home className="w-4 h-4 shrink-0 text-zinc-400" />
          {!isSidebarCollapsed && <span>Overview / Home</span>}
        </Link>

        <div className="pt-2 pb-1 px-3">
          {!isSidebarCollapsed && (
            <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-400 dark:text-zinc-600">
              Workspace
            </span>
          )}
        </div>

        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition group ${
                  isActive
                    ? 'bg-zinc-100 dark:bg-zinc-800/90 text-zinc-950 dark:text-white font-semibold'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 hover:text-zinc-900 dark:hover:text-white'
                } ${isSidebarCollapsed ? 'justify-center px-0' : ''}`
              }
              title={isSidebarCollapsed ? item.name : undefined}
            >
              <Icon className="w-4 h-4 shrink-0 transition-transform group-hover:scale-105" />
              {!isSidebarCollapsed && (
                <span className="truncate flex-1">{item.name}</span>
              )}
              {!isSidebarCollapsed && item.badge && (
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-200/60 dark:bg-zinc-700/60 text-zinc-600 dark:text-zinc-300">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </div>

      {/* Expand Button for Collapsed Mode */}
      {isSidebarCollapsed && (
        <div className="p-3 border-t border-zinc-200/80 dark:border-zinc-800/80 flex justify-center">
          <button
            onClick={toggleSidebar}
            className="p-1.5 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-600 transition"
            title="Expand sidebar"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </aside>
  );
}
