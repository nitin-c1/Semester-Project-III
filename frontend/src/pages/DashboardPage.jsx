import React, { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { useAppStore } from '@/store/useAppStore';
import { getInstagramAnalytics } from '@/services/mock/analyticsService';
import { getScheduledPosts } from '@/services/mock/postService';
import { getCampaigns } from '@/services/campaignService';
import KpiCard from '@/components/dashboard/KpiCard';
import EngagementChart from '@/components/dashboard/EngagementChart';
import UpcomingPosts from '@/components/dashboard/UpcomingPosts';
import RecentCampaigns from '@/components/dashboard/RecentCampaigns';
import AiTipCard from '@/components/dashboard/AiTipCard';
import QuickActions from '@/components/dashboard/QuickActions';
import { CardSkeleton } from '@/components/common/SkeletonLoader';
import {
  Users,
  Eye,
  TrendingUp,
  Image,
  Send,
  Sparkles,
  Calendar,
  Share2
} from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuthStore();
  const { business } = useAppStore();

  const [isLoading, setIsLoading] = useState(true);
  const [analytics, setAnalytics] = useState(null);
  const [scheduledPosts, setScheduledPosts] = useState([]);
  const [campaigns, setCampaigns] = useState([]);

  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        const [anData, postsData, campsData] = await Promise.all([
          getInstagramAnalytics(14),
          getScheduledPosts(),
          getCampaigns()
        ]);
        setAnalytics(anData);
        setScheduledPosts(postsData);
        setCampaigns(campsData);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Friendly Greeting Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-warm-100 via-white to-warm-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 p-6 md:p-8 rounded-3xl border border-warm-200/60 dark:border-slate-800 shadow-soft">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-peach-100 dark:bg-peach-950/60 text-peach-700 dark:text-peach-300 text-xs font-bold uppercase tracking-wider mb-1">
            <Sparkles className="w-3.5 h-3.5" /> Pune Foodie Co-Pilot
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Good morning, {user.name}! 🥐
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Your bakery reached <strong className="text-brand-600 dark:text-brand-400 font-semibold">12,400 people</strong> across Pune this week. Diwali hamper campaign is pacing 28% ahead of target.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <div className="text-xs text-slate-400">Current Season</div>
            <div className="text-sm font-bold text-slate-800 dark:text-slate-200">Diwali & Festive Q4 🪔</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-300 flex items-center justify-center font-bold text-lg border border-brand-200 dark:border-brand-800">
            ₹
          </div>
        </div>
      </div>

      {/* Quick Action Buttons */}
      <QuickActions />

      {/* KPI Cards Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <KpiCard
            title="Followers"
            value="18,420"
            change="+14.8%"
            isPositive={true}
            icon={Users}
            sparklineData={[14, 15, 15.5, 16, 16.8, 17.2, 17.8, 18.1, 18.3, 18.42]}
            colorClass="text-brand-600 bg-brand-50 dark:bg-brand-950/60 dark:text-brand-300"
          />
          <KpiCard
            title="Total Reach"
            value="142.8K"
            change="+28.4%"
            isPositive={true}
            icon={Eye}
            sparklineData={[30, 45, 38, 55, 78, 62, 90, 85, 110, 142.8]}
            colorClass="text-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 dark:text-indigo-300"
          />
          <KpiCard
            title="Engagement Rate"
            value="11.4%"
            change="+1.9%"
            isPositive={true}
            icon={TrendingUp}
            sparklineData={[8.2, 8.5, 9.1, 8.8, 10.2, 9.8, 10.9, 11.1, 11.2, 11.4]}
            colorClass="text-teal-600 bg-teal-50 dark:bg-teal-950/60 dark:text-teal-300"
          />
          <KpiCard
            title="Posts This Month"
            value="25"
            change="+6 posts"
            isPositive={true}
            icon={Image}
            sparklineData={[4, 7, 9, 12, 15, 18, 20, 22, 24, 25]}
            colorClass="text-peach-600 bg-peach-50 dark:bg-peach-950/60 dark:text-peach-300"
          />
          <KpiCard
            title="Messages Sent"
            value="3,450"
            change="+420"
            isPositive={true}
            icon={Send}
            sparklineData={[120, 300, 650, 980, 1400, 1900, 2400, 2900, 3100, 3450]}
            colorClass="text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-300"
          />
        </div>
      )}

      {/* Main Grid: Engagement Chart + AI Tip */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <EngagementChart data={analytics?.timeseries || []} />
        </div>
        <div className="lg:col-span-1">
          <AiTipCard />
        </div>
      </div>

      {/* Secondary Grid: Upcoming Posts & Reminders + Recent Campaigns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <UpcomingPosts posts={scheduledPosts} />
        <RecentCampaigns campaigns={campaigns} />
      </div>
    </div>
  );
}
