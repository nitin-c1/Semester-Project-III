import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import {
  Search, LayoutDashboard, Sparkles, Palette, Send, Users,
  Calendar, BarChart3, Settings, Moon, Sun, PlusCircle, X
} from 'lucide-react';

export default function CommandPalette() {
  const { isCommandPaletteOpen, setCommandPaletteOpen, theme, toggleTheme } = useAppStore();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(!isCommandPaletteOpen);
      }
      if (e.key === 'Escape' && isCommandPaletteOpen) {
        setCommandPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCommandPaletteOpen, setCommandPaletteOpen]);

  if (!isCommandPaletteOpen) return null;

  const actions = [
    { title: "Dashboard", category: "Navigation", icon: LayoutDashboard, path: "/" },
    { title: "AI Studio (Captions & Posters)", category: "Navigation", icon: Sparkles, path: "/ai-studio" },
    { title: "Poster Editor Canvas", category: "Navigation", icon: Palette, path: "/poster-editor" },
    { title: "Bulk Messaging (Email & SMS)", category: "Navigation", icon: Send, path: "/bulk-messaging" },
    { title: "Contacts & CSV Upload", category: "Navigation", icon: Users, path: "/contacts" },
    { title: "Calendar & Reminders", category: "Navigation", icon: Calendar, path: "/calendar" },
    { title: "Instagram Analytics", category: "Navigation", icon: BarChart3, path: "/analytics" },
    { title: "Settings & Brand Voice", category: "Navigation", icon: Settings, path: "/settings" },
    { title: "Toggle Theme (Light / Dark)", category: "Preferences", icon: theme === 'dark' ? Sun : Moon, action: toggleTheme },
    { title: "Create New Campaign", category: "Quick Action", icon: PlusCircle, path: "/bulk-messaging?new=1" },
    { title: "Schedule New Post", category: "Quick Action", icon: PlusCircle, path: "/calendar?schedule=1" },
  ];

  const filtered = actions.filter(a =>
    a.title.toLowerCase().includes(query.toLowerCase()) ||
    a.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (item) => {
    setCommandPaletteOpen(false);
    setQuery('');
    if (item.action) {
      item.action();
    } else if (item.path) {
      navigate(item.path);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-xl w-full shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden animate-in zoom-in-95 duration-150">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-100 dark:border-slate-800">
          <Search className="w-5 h-5 text-slate-400" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search pages... (e.g. 'poster', 'campaign', 'calendar')"
            className="flex-1 bg-transparent border-none outline-none text-slate-800 dark:text-slate-100 text-sm placeholder:text-slate-400"
          />
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-semibold text-slate-400 bg-slate-100 dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700">
            ESC
          </kbd>
          <button onClick={() => setCommandPaletteOpen(false)} className="text-slate-400 hover:text-slate-600 sm:hidden">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-400">
              No matching pages or commands found for "{query}"
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(item)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-warm-100 dark:hover:bg-slate-800 text-left transition group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 group-hover:bg-brand-50 group-hover:text-brand-600 dark:group-hover:bg-brand-950/50 dark:group-hover:text-brand-400 text-slate-600 dark:text-slate-400 transition">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-800 dark:text-slate-200">
                        {item.title}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {item.category}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs text-slate-400 group-hover:text-brand-600 dark:group-hover:text-brand-400">
                    Jump →
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2.5 bg-warm-50 dark:bg-slate-950/60 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
          <span>Tip: Press <kbd className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 font-mono">⌘K</kbd> anywhere</span>
          <span>MarketMate AI • Pune SME Suite</span>
        </div>
      </div>
    </div>
  );
}
