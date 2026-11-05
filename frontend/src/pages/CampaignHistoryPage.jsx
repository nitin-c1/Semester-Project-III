import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  getCampaigns,
  deleteCampaign,
  clearAllCampaigns,
  getWhatsAppUrl
} from '@/services/campaignService';
import { toast } from '@/store/useToastStore';
import {
  History,
  Send,
  Trash2,
  Calendar,
  Users,
  MessageSquare,
  Sparkles,
  ArrowRight,
  ExternalLink,
  RotateCcw
} from 'lucide-react';

export default function CampaignHistoryPage() {
  const navigate = useNavigate();
  const [campaigns, setCampaigns] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadList();
  }, []);

  async function loadList() {
    setIsLoading(true);
    try {
      const list = await getCampaigns();
      setCampaigns(list);
    } finally {
      setIsLoading(false);
    }
  }

  const handleDelete = async (id, title) => {
    if (confirm(`Delete record for "${title || 'this campaign'}"?`)) {
      await deleteCampaign(id);
      loadList();
      toast.info('Deleted', 'Campaign record removed.');
    }
  };

  const handleClearAll = async () => {
    if (confirm('Clear entire campaign history?')) {
      await clearAllCampaigns();
      setCampaigns([]);
      toast.info('Cleared', 'All campaign records cleared.');
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-zinc-200/80 dark:border-zinc-800">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[11px] font-semibold uppercase tracking-wider mb-2 border border-indigo-500/20">
            <History className="w-3.5 h-3.5" /> Dispatch Records
          </div>
          <h1 className="text-xl md:text-2xl font-semibold text-zinc-900 dark:text-white tracking-tight">
            Campaign History
          </h1>
          <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
            Real records of offers and messages you have dispatched to customers
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/create-campaign')}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-100 shadow-sm transition"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            + Create Campaign
          </button>
          {campaigns.length > 0 && (
            <button
              onClick={handleClearAll}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition border border-rose-200 dark:border-rose-900"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear History
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="py-16 text-center text-xs text-zinc-400">Loading campaign history...</div>
      ) : campaigns.length === 0 ? (
        <div className="bg-white dark:bg-[#111319] border border-zinc-200/80 dark:border-zinc-800/80 rounded-2xl p-12 text-center space-y-4 shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto border border-indigo-500/20">
            <Send className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">
              No campaigns sent yet
            </h3>
            <p className="text-xs text-zinc-400 max-w-md mx-auto">
              When you dispatch your first promotional campaign, it will appear here with complete delivery details and customer logs.
            </p>
          </div>
          <div className="pt-2">
            <button
              onClick={() => navigate('/create-campaign')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-medium text-xs hover:bg-zinc-800 dark:hover:bg-zinc-100 shadow-sm transition"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              Create Your First Campaign
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {campaigns.map((camp) => (
            <div
              key={camp.id}
              className="bg-white dark:bg-[#111319] border border-zinc-200/80 dark:border-zinc-800/80 rounded-xl p-5 shadow-sm space-y-3.5 hover:border-zinc-300 dark:hover:border-zinc-700 transition"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-3 border-b border-zinc-100 dark:border-zinc-800/80">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                      {camp.channel || 'WhatsApp'}
                    </span>
                    <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">
                      {camp.title}
                    </h3>
                  </div>
                  {camp.prompt && (
                    <p className="text-xs text-zinc-400 italic">
                      Prompt: "{camp.prompt}"
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-3 text-xs text-zinc-400 shrink-0">
                  <span className="flex items-center gap-1 font-mono text-[11px]">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(camp.createdAt).toLocaleDateString()} at{' '}
                    {new Date(camp.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  <span className="flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                    <Users className="w-3.5 h-3.5" />
                    {camp.totalRecipients} Recipients
                  </span>
                  <button
                    onClick={() => handleDelete(camp.id, camp.title)}
                    className="p-1 text-zinc-400 hover:text-rose-600 transition"
                    title="Delete record"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Message preview */}
              <div className="bg-zinc-50 dark:bg-zinc-900/50 p-3 rounded-lg border border-zinc-200/60 dark:border-zinc-800 text-xs text-zinc-700 dark:text-zinc-300 whitespace-pre-wrap leading-relaxed font-sans">
                {camp.message}
              </div>

              {/* Recipients snapshot */}
              {camp.recipients && camp.recipients.length > 0 && (
                <div className="text-xs space-y-1.5">
                  <span className="font-semibold text-zinc-400 block text-[10px] uppercase tracking-wider">
                    Recipients ({camp.recipients.length}):
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {camp.recipients.slice(0, 8).map((r, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-[11px] flex items-center gap-1.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        {r.name}
                        {r.phone && <span className="text-zinc-400 font-mono text-[10px]">({r.phone})</span>}
                      </span>
                    ))}
                    {camp.recipients.length > 8 && (
                      <span className="text-zinc-400 text-[11px] self-center">
                        +{camp.recipients.length - 8} more
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
