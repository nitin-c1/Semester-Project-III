import React from 'react';
import { useNavigate } from 'react-router-dom';
import { StatusBadge } from '@/components/common/Badge';
import { Send, Mail, MessageSquare, ChevronRight } from 'lucide-react';

export default function RecentCampaigns({ campaigns = [] }) {
  const navigate = useNavigate();

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-soft">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <Send className="w-4 h-4 text-teal-600" />
            Recent Bulk Campaigns
          </h3>
          <p className="text-xs text-slate-400">Email & SMS promotions to Pune customers</p>
        </div>
        <button
          onClick={() => navigate('/bulk-messaging')}
          className="text-xs text-brand-600 hover:text-brand-700 font-semibold flex items-center gap-0.5"
        >
          View all <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="space-y-3">
        {campaigns.length === 0 ? (
          <div className="p-6 text-center rounded-2xl bg-warm-50 dark:bg-slate-800/40 border border-dashed border-slate-200 dark:border-slate-800">
            <p className="text-xs text-slate-500">No campaigns created yet</p>
            <button
              onClick={() => navigate('/bulk-messaging?new=1')}
              className="mt-2 text-xs font-semibold text-brand-600 hover:text-brand-700"
            >
              + Create your first campaign
            </button>
          </div>
        ) : (
          campaigns.slice(0, 3).map((cmp) => {
            const isEmail = cmp.channel === 'Email';
            const deliveryRate =
              cmp.stats.sent > 0
                ? Math.round((cmp.stats.delivered / cmp.stats.sent) * 100)
                : 0;

          return (
            <div
              key={cmp.id}
              onClick={() => navigate(`/bulk-messaging?id=${cmp.id}`)}
              className="p-4 rounded-2xl bg-warm-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:border-teal-200 cursor-pointer transition"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div className={`p-2 rounded-xl shrink-0 ${isEmail ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300' : 'bg-teal-100 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300'}`}>
                    {isEmail ? <Mail className="w-4 h-4" /> : <MessageSquare className="w-4 h-4" />}
                  </div>
                  <div className="truncate">
                    <h4 className="font-semibold text-xs text-slate-800 dark:text-slate-200 truncate">
                      {cmp.name}
                    </h4>
                    <p className="text-[11px] text-slate-400">
                      {cmp.totalRecipients} recipients • {cmp.cost}
                    </p>
                  </div>
                </div>
                <StatusBadge status={cmp.status} />
              </div>

              {/* Progress Bar */}
              {cmp.stats.sent > 0 && (
                <div className="mt-3">
                  <div className="flex justify-between text-[11px] text-slate-500 mb-1">
                    <span>Delivered ({cmp.stats.delivered})</span>
                    <span className="font-semibold text-teal-600">{deliveryRate}%</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-teal-500 h-full rounded-full transition-all duration-300"
                      style={{ width: `${deliveryRate}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          );
        }))}
      </div>
    </div>
  );
}
