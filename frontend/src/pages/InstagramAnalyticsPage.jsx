import React, { useState, useEffect } from 'react';
import {
  getInstagramAnalytics,
  syncInstagramAccount,
  exportAnalyticsCsv
} from '@/services/mock/analyticsService';
import { useAppStore } from '@/store/useAppStore';
import { toast } from '@/store/useToastStore';
import Button from '@/components/common/Button';
import { Badge } from '@/components/common/Badge';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import {
  Instagram,
  RefreshCw,
  Calendar,
  Sparkles,
  Download,
  Heart,
  MessageCircle,
  Bookmark,
  Share2,
  TrendingUp,
  Eye,
  Users,
  ShieldCheck,
  ArrowUpRight,
  ArrowDownRight,
  Clock
} from 'lucide-react';

export default function InstagramAnalyticsPage() {
  const { business } = useAppStore();
  const [timeframe, setTimeframe] = useState(30); // 7, 30, 90
  const [comparePrevious, setComparePrevious] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [analytics, setAnalytics] = useState(null);
  const [lastSyncedTime, setLastSyncedTime] = useState(business.instagram.lastSynced);
  const [sortBy, setSortBy] = useState('likes'); // 'likes', 'reach', 'saves', 'date'

  useEffect(() => {
    async function load() {
      setIsLoading(true);
      const data = await getInstagramAnalytics(timeframe, comparePrevious);
      setAnalytics(data);
      setIsLoading(false);
    }
    load();
  }, [timeframe, comparePrevious]);

  const handleSync = async () => {
    setIsSyncing(true);
    try {
      const res = await syncInstagramAccount();
      setLastSyncedTime(res.syncedAt);
      toast.success("Account Synced!", "Imported 2 new Reels and refreshed engagement graph.");
    } finally {
      setIsSyncing(false);
    }
  };

  const handleExport = () => {
    if (!analytics) return;
    exportAnalyticsCsv(analytics);
    toast.success("Exported CSV", `Saved ${timeframe}-day Instagram dataset.`);
  };

  if (isLoading || !analytics) {
    return <div className="p-12 text-center text-slate-400">Loading Instagram metrics...</div>;
  }

  // Sorted posts
  const sortedPosts = [...analytics.allPosts].sort((a, b) => {
    if (sortBy === 'likes') return b.likes - a.likes;
    if (sortBy === 'reach') return b.reach - a.reach;
    if (sortBy === 'saves') return b.saves - a.saves;
    return new Date(b.postedAt) - new Date(a.postedAt);
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Connected Account Header Banner */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="relative">
            <img
              src={business.instagram.avatar}
              alt="Avatar"
              className="w-16 h-16 rounded-2xl object-cover ring-2 ring-pink-500 shadow-sm"
            />
            <div className="absolute -bottom-1 -right-1 p-1 rounded-full bg-pink-600 text-white">
              <Instagram className="w-3.5 h-3.5" />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h2 className="text-lg md:text-xl font-extrabold text-slate-900 dark:text-white">
                {business.instagram.handle}
              </h2>
              <Badge variant="teal" size="xs">
                Live / Demo Mode
              </Badge>
              <Badge variant="success" size="xs">
                {business.instagram.tokenHealth}
              </Badge>
            </div>
            <p className="text-xs text-slate-400 flex items-center gap-2">
              <span>{business.instagram.followers.toLocaleString()} Followers</span>
              <span>•</span>
              <span>{business.instagram.postsCount} Posts</span>
              <span>•</span>
              <span>Last synced: {lastSyncedTime}</span>
            </p>
          </div>
        </div>

        {/* Sync & Date Range Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant="outline"
            size="sm"
            onClick={handleSync}
            isLoading={isSyncing}
            leftIcon={RefreshCw}
          >
            Sync Now
          </Button>

          {/* Timeframe selector */}
          <div className="flex items-center p-1 rounded-2xl bg-warm-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            {[7, 30, 90].map((days) => (
              <button
                key={days}
                onClick={() => setTimeframe(days)}
                className={`px-3 py-1 rounded-xl text-xs font-semibold transition ${
                  timeframe === days
                    ? "bg-white dark:bg-slate-900 text-brand-600 shadow-sm"
                    : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                }`}
              >
                {days}d
              </button>
            ))}
          </div>

          {/* Compare Toggle */}
          <button
            onClick={() => setComparePrevious(!comparePrevious)}
            className={`px-3 py-2 rounded-2xl border text-xs font-medium transition ${
              comparePrevious
                ? "bg-brand-50 border-brand-500 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300"
                : "border-slate-200 text-slate-500 dark:border-slate-800"
            }`}
          >
            {comparePrevious ? "✓ Comparing Prev" : "Compare"}
          </button>

          <Button variant="outline" size="sm" onClick={handleExport} leftIcon={Download}>
            Export CSV
          </Button>
        </div>
      </div>

      {/* Weekly AI Summary Card in Plain Language */}
      <div className="rounded-3xl p-6 bg-gradient-to-r from-brand-900 via-indigo-950 to-slate-900 text-white shadow-soft-lg space-y-3 border border-brand-800/40">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-bold text-peach-300 border border-white/10">
            <Sparkles className="w-3.5 h-3.5 text-peach-400" /> Weekly AI Intelligence Report
          </div>
          <span className="text-xs text-white/60">Generated from 90-day Instagram velocity</span>
        </div>
        <p className="text-sm md:text-base font-medium leading-relaxed text-white/95">
          "{analytics.aiWeeklyInsight.summary}"
        </p>
        <div className="flex items-center gap-2 pt-1 text-xs text-peach-200">
          <strong className="text-white">Actionable Next Step:</strong>
          <span>{analytics.aiWeeklyInsight.actionItem}</span>
        </div>
      </div>

      {/* High-level KPI Spark Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-soft">
          <span className="text-xs uppercase font-semibold text-slate-400">Total Followers</span>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            {analytics.metricsSummary.followers.toLocaleString()}
          </div>
          <div className="text-xs text-emerald-600 font-bold mt-1 flex items-center gap-0.5">
            <ArrowUpRight className="w-3.5 h-3.5" /> {analytics.metricsSummary.followerGrowthPercent}
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-soft">
          <span className="text-xs uppercase font-semibold text-slate-400">Audience Reach</span>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            {(analytics.metricsSummary.totalReach / 1000).toFixed(1)}K
          </div>
          <div className="text-xs text-emerald-600 font-bold mt-1 flex items-center gap-0.5">
            <ArrowUpRight className="w-3.5 h-3.5" /> {analytics.metricsSummary.reachGrowthPercent}
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-soft">
          <span className="text-xs uppercase font-semibold text-slate-400">Avg Engagement Rate</span>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            {analytics.metricsSummary.avgEngagementRate}
          </div>
          <div className="text-xs text-emerald-600 font-bold mt-1 flex items-center gap-0.5">
            <ArrowUpRight className="w-3.5 h-3.5" /> {analytics.metricsSummary.engagementChange}
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-soft">
          <span className="text-xs uppercase font-semibold text-slate-400">Posts Published</span>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            {analytics.metricsSummary.postsCount}
          </div>
          <div className="text-xs text-slate-400 mt-1">Reels & Carousels</div>
        </div>
      </div>

      {/* Main Charts Row: Follower Growth (Area) + Reach & Views (Line) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Follower Growth Area Chart */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-soft space-y-4">
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Follower Trajectory ({timeframe} Days)
            </h3>
            <p className="text-xs text-slate-400">Consistent organic net gain across Pune</p>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analytics.timeseries} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="followerArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148, 163, 184, 0.2)" />
                <XAxis dataKey="formattedDate" tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: '#94A3B8' }} />
                <YAxis domain={['auto', 'auto']} tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: '#94A3B8' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '11px' }}
                />
                <Area type="monotone" dataKey="followers" stroke="#6366F1" strokeWidth={2.5} fill="url(#followerArea)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Reach and Views Line Chart */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-soft space-y-4">
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Daily Reach & Impressions
            </h3>
            <p className="text-xs text-slate-400">Weekend viral spikes during Ganesh Chaturthi & Diwali lead-up</p>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analytics.timeseries} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148, 163, 184, 0.2)" />
                <XAxis dataKey="formattedDate" tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: '#94A3B8' }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: '#94A3B8' }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '11px' }}
                />
                <Line type="monotone" dataKey="reach" stroke="#14B8A6" strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="impressions" stroke="#F97316" strokeWidth={2} strokeDasharray="4 4" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Post Type Breakdown & Best Time Heatmap Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Post Type Breakdown Bar Chart */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-soft space-y-4">
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Engagement Rate by Format
            </h3>
            <p className="text-xs text-slate-400">Reels outperform static images by 2.6x in Pune</p>
          </div>

          <div className="space-y-4 pt-2">
            {analytics.postTypeBreakdown.map((item) => (
              <div key={item.type} className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    {item.type} ({item.count} posts)
                  </span>
                  <span className="font-extrabold text-brand-600 dark:text-brand-400">
                    {item.avgEngagement}% avg engagement
                  </span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${(item.avgEngagement / 14) * 100}%`,
                      backgroundColor: item.color
                    }}
                  />
                </div>
                <div className="text-[10px] text-slate-400">
                  Avg Reach: {(item.avgReach / 1000).toFixed(1)}k food lovers
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Best Day & Hour Heatmap */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-soft space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-500" />
                Best Day & Hour Heatmap
              </h3>
              <p className="text-xs text-slate-400">Active follower intensity in Pune (Darker = Higher Activity)</p>
            </div>
            <span className="text-[11px] font-bold text-brand-600 bg-brand-50 px-2.5 py-1 rounded-full">
              Peak: Sat 7 PM
            </span>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[440px] space-y-2 text-xs">
              <div className="grid grid-cols-7 text-[10px] uppercase font-bold text-slate-400 text-center">
                <span>8-11am</span>
                <span>11-2pm</span>
                <span>2-5pm</span>
                <span>5-8pm</span>
                <span>8-10pm</span>
                <span>10-12am</span>
                <span className="text-brand-600">Day Peak</span>
              </div>

              {analytics.heatmap.map((row) => (
                <div key={row.day} className="flex items-center gap-2">
                  <span className="w-8 font-bold text-slate-700 dark:text-slate-300 text-[11px]">
                    {row.day}
                  </span>
                  <div className="flex-1 grid grid-cols-6 gap-1.5">
                    {row.slots.map((val, idx) => {
                      let bgIntensity = "bg-brand-50 text-brand-900";
                      if (val > 85) bgIntensity = "bg-brand-600 text-white font-bold";
                      else if (val > 65) bgIntensity = "bg-brand-400 text-white";
                      else if (val > 40) bgIntensity = "bg-brand-200 text-slate-800";
                      else if (val > 20) bgIntensity = "bg-brand-100 text-slate-700";

                      return (
                        <div
                          key={idx}
                          className={`h-7 rounded-lg flex items-center justify-center text-[10px] transition-all hover:scale-105 cursor-pointer ${bgIntensity}`}
                          title={`${row.day} slot: ${val}% intensity`}
                        >
                          {val}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Top Posts Grid & Posts Table with Sorting */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-soft space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              All Instagram Posts Performance
            </h3>
            <p className="text-xs text-slate-400">Sort by likes, reach, saves, or recency</p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-400">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-warm-50 dark:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              <option value="likes">Most Likes</option>
              <option value="reach">Highest Reach</option>
              <option value="saves">Most Saves</option>
              <option value="date">Most Recent</option>
            </select>
          </div>
        </div>

        {/* Table of posts */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-warm-100/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300 uppercase font-semibold text-[10px]">
              <tr>
                <th className="p-3">Creative</th>
                <th className="p-3">Caption Snapshot</th>
                <th className="p-3">Type</th>
                <th className="p-3 text-right">Likes</th>
                <th className="p-3 text-right">Comments</th>
                <th className="p-3 text-right">Saves</th>
                <th className="p-3 text-right">Reach</th>
                <th className="p-3 text-right">Engagement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {sortedPosts.slice(0, 10).map((p) => (
                <tr key={p.id} className="hover:bg-warm-50 dark:hover:bg-slate-800/40">
                  <td className="p-3">
                    <img
                      src={p.imageUrl}
                      alt=""
                      className="w-12 h-12 rounded-xl object-cover shadow-sm"
                    />
                  </td>
                  <td className="p-3 max-w-xs truncate text-slate-700 dark:text-slate-300">
                    {p.caption}
                  </td>
                  <td className="p-3">
                    <Badge variant={p.type === 'Reel' ? 'peach' : p.type === 'Carousel' ? 'primary' : 'teal'} size="xs">
                      {p.type}
                    </Badge>
                  </td>
                  <td className="p-3 text-right font-bold text-slate-800 dark:text-slate-100">
                    {p.likes.toLocaleString()}
                  </td>
                  <td className="p-3 text-right text-slate-500">
                    {p.comments}
                  </td>
                  <td className="p-3 text-right font-semibold text-brand-600 dark:text-brand-400">
                    {p.saves}
                  </td>
                  <td className="p-3 text-right text-slate-500">
                    {(p.reach / 1000).toFixed(1)}k
                  </td>
                  <td className="p-3 text-right font-bold text-emerald-600">
                    {p.engagementRate}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
