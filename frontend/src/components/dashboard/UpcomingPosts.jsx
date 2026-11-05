import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import { StatusBadge } from '@/components/common/Badge';
import { Calendar, BellRing, Sparkles, ChevronRight } from 'lucide-react';

export default function UpcomingPosts({ posts = [] }) {
  const navigate = useNavigate();
  const { setActiveReminderModal } = useAppStore();

  const handleOpenReminder = (post) => {
    setActiveReminderModal(post);
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-soft flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <Calendar className="w-4 h-4 text-brand-600" />
            Upcoming Posts & Reminders
          </h3>
          <p className="text-xs text-slate-400">Next scheduled bakes & stories</p>
        </div>
        <button
          onClick={() => navigate('/calendar')}
          className="text-xs text-brand-600 hover:text-brand-700 font-semibold flex items-center gap-0.5"
        >
          View all <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="space-y-3">
        {posts.slice(0, 4).map((post) => (
          <div
            key={post.id}
            className="flex items-center gap-3 p-3 rounded-2xl bg-warm-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:border-brand-200 transition group"
          >
            <img
              src={post.imageUrl}
              alt={post.title}
              className="w-12 h-12 rounded-xl object-cover shrink-0 shadow-sm"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <StatusBadge status={post.status} />
                {post.bestTimeRecommended && (
                  <span className="text-[10px] text-amber-600 dark:text-amber-400 font-semibold flex items-center gap-0.5">
                    <Sparkles className="w-3 h-3" /> Best Time
                  </span>
                )}
              </div>
              <h4 className="font-semibold text-xs text-slate-800 dark:text-slate-200 truncate mt-1">
                {post.title}
              </h4>
              <p className="text-[11px] text-slate-400 truncate">
                {new Date(post.scheduledFor).toLocaleDateString('en-IN', {
                  weekday: 'short',
                  day: 'numeric',
                  month: 'short',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>

            <button
              onClick={() => handleOpenReminder(post)}
              className="p-2 rounded-xl bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-500 hover:text-brand-600 hover:border-brand-300 dark:hover:text-brand-400 transition shrink-0"
              title="Preview / Trigger reminder"
            >
              <BellRing className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
