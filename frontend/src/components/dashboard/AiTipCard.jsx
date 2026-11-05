import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Calendar, ArrowRight } from 'lucide-react';
import Button from '@/components/common/Button';

export default function AiTipCard() {
  const navigate = useNavigate();

  return (
    <div className="rounded-3xl p-6 bg-gradient-to-br from-brand-600 via-indigo-600 to-peach-500 text-white shadow-soft-lg relative overflow-hidden">
      {/* Decorative background circle */}
      <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 flex flex-col justify-between h-full space-y-4">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider text-white">
            <Sparkles className="w-3.5 h-3.5 text-peach-300" />
            MarketMate AI Smart Tip
          </span>
          <span className="text-xs text-white/80 font-medium">Pune Foodie Cycle</span>
        </div>

        <div>
          <h3 className="text-lg md:text-xl font-extrabold leading-snug">
            "Post on Saturday 7:00 PM for +38% higher festive reach"
          </h3>
          <p className="text-xs md:text-sm text-white/90 mt-2 leading-relaxed">
            Your audience in Koregaon Park and FC Road is 3.2x more active during Saturday evening dessert strolls. We've drafted a Diwali Mawa cake creative ready for you.
          </p>
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => navigate('/calendar?schedule=1')}
            className="bg-white text-brand-700 hover:bg-warm-100 font-bold border-none"
            leftIcon={Calendar}
          >
            Schedule for Saturday 7 PM
          </Button>
          <button
            onClick={() => navigate('/ai-studio')}
            className="text-xs font-semibold text-white/90 hover:text-white flex items-center gap-1 hover:underline"
          >
            Review AI Draft <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
