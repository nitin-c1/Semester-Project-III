import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, Zap, Target, TrendingUp } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { toast } from '@/store/useToastStore';

export default function AiInsightsCard({ insights = [], onFilterCohort }) {
  const navigate = useNavigate();
  const { setDraftCampaign } = useAppStore();

  if (!insights || insights.length === 0) return null;

  const handleLaunchCampaign = (insight) => {
    // Save draft campaign targeted at this segment
    setDraftCampaign({
      goal: `Targeted promotion for ${insight.title}`,
      targetAudience: insight.recommendedAction || insight.title,
      offerDetails: `Exclusive promotional deal tailored for this segment.`,
      channel: 'whatsapp',
    });
    toast.success(`Generated campaign prompt for "${insight.title}". Redirecting to AI Campaign Studio...`);
    navigate('/create-campaign');
  };

  return (
    <div className="bg-[#0c0e14] text-white rounded-2xl p-6 border border-zinc-800 shadow-sm relative overflow-hidden">
      {/* Subtle top indicator */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 relative z-10">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-indigo-500/10 text-indigo-400 text-[11px] font-semibold uppercase tracking-wider mb-2 border border-indigo-500/20">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> MarketMate AI Demographics Intelligence
          </div>
          <h3 className="font-semibold text-base tracking-tight text-white">
            Smart Segmentation Recommendations
          </h3>
          <p className="text-xs text-zinc-400 mt-0.5">
            Automated recommendations calculated directly from your uploaded customer Excel dataset
          </p>
        </div>
      </div>

      {/* Insight Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 relative z-10">
        {insights.map((item, idx) => (
          <div
            key={idx}
            className="p-4 rounded-xl bg-zinc-900/60 hover:bg-zinc-900 border border-zinc-800/80 hover:border-zinc-700/80 flex flex-col justify-between transition-all group"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                  <Zap className="w-3 h-3 text-indigo-400" />
                  {item.badge}
                </span>
                <span className="text-[10px] text-zinc-500 font-mono tracking-wider">
                  #{idx + 1}
                </span>
              </div>

              <h4 className="font-semibold text-xs text-zinc-100 group-hover:text-white transition">
                {item.title}
              </h4>

              <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => handleLaunchCampaign(item)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition"
              >
                <span>Launch AI Campaign</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
