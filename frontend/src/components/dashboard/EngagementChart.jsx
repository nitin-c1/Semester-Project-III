import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';

export default function EngagementChart({ data = [] }) {
  const [metric, setMetric] = useState('reach');

  // Format data for Recharts
  const chartData = data.slice(-14).map((d) => ({
    name: d.formattedDate,
    reach: d.reach,
    engagementRate: d.engagementRate,
    likes: d.likes,
    saves: d.saves,
  }));

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-soft">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h3 className="font-bold text-base text-slate-900 dark:text-white">
            Audience Reach & Momentum
          </h3>
          <p className="text-xs text-slate-400">
            Daily impressions and interactions across Pune followers
          </p>
        </div>

        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-warm-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 self-start sm:self-auto">
          <button
            onClick={() => setMetric('reach')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
              metric === 'reach'
                ? 'bg-white dark:bg-slate-900 text-brand-600 shadow-sm'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            Reach
          </button>
          <button
            onClick={() => setMetric('engagementRate')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
              metric === 'engagementRate'
                ? 'bg-white dark:bg-slate-900 text-teal-600 shadow-sm'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            Engagement %
          </button>
          <button
            onClick={() => setMetric('saves')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
              metric === 'saves'
                ? 'bg-white dark:bg-slate-900 text-peach-500 shadow-sm'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            Saves
          </button>
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorReach" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366F1" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorEngage" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#14B8A6" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#14B8A6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorSaves" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F97316" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#F97316" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148, 163, 184, 0.2)" />
            <XAxis
              dataKey="name"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11, fill: '#94A3B8' }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11, fill: '#94A3B8' }}
              tickFormatter={(val) => (metric === 'reach' ? `${(val / 1000).toFixed(0)}k` : val)}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(15, 23, 42, 0.9)',
                borderRadius: '16px',
                border: 'none',
                color: '#fff',
                fontSize: '12px',
                padding: '8px 12px'
              }}
              formatter={(value) => [
                metric === 'engagementRate' ? `${value}%` : value.toLocaleString('en-IN'),
                metric.toUpperCase()
              ]}
            />
            <Area
              type="monotone"
              dataKey={metric}
              stroke={
                metric === 'reach' ? '#6366F1' : metric === 'engagementRate' ? '#14B8A6' : '#F97316'
              }
              strokeWidth={3}
              fillOpacity={1}
              fill={`url(#${
                metric === 'reach' ? 'colorReach' : metric === 'engagementRate' ? 'colorEngage' : 'colorSaves'
              })`}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
