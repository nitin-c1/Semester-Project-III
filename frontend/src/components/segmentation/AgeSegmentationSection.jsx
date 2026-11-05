import React, { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell
} from 'recharts';
import { Calendar, TrendingUp, Users, ArrowUpRight } from 'lucide-react';

const BAR_COLORS = [
  '#6366F1', // indigo
  '#8B5CF6', // violet
  '#EC4899', // pink
  '#F59E0B', // amber
  '#10B981', // emerald
  '#06B6D4', // cyan
];

export default function AgeSegmentationSection({
  ageStats = [],
  selectedAgeGroup,
  onSelectAgeGroup,
}) {
  const [metric, setMetric] = useState('count'); // 'count' | 'avgSpend'

  if (!ageStats || ageStats.length === 0) return null;

  return (
    <div className="bg-white dark:bg-[#111319] rounded-2xl p-6 border border-zinc-200/80 dark:border-zinc-800/80 shadow-xs">
      {/* Header & Metric toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 flex items-center justify-center">
              <Calendar className="w-3.5 h-3.5 text-indigo-500" />
            </div>
            <h3 className="font-semibold text-base text-zinc-950 dark:text-white tracking-tight">
              Age Demographics Segmentation
            </h3>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Audience distribution and spending power across age brackets
          </p>
        </div>

        {/* Metric Switch */}
        <div className="flex items-center gap-1 p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200/60 dark:border-zinc-700/60 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setMetric('count')}
            className={`px-2.5 py-1 rounded-md text-xs font-medium transition ${
              metric === 'count'
                ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white shadow-xs'
                : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
            }`}
          >
            Customer Count
          </button>
          <button
            type="button"
            onClick={() => setMetric('avgSpend')}
            className={`px-2.5 py-1 rounded-md text-xs font-medium transition ${
              metric === 'avgSpend'
                ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white shadow-xs'
                : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
            }`}
          >
            Avg Spend (₹)
          </button>
        </div>
      </div>

      {/* Recharts Bar Chart */}
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={ageStats} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148, 163, 184, 0.15)" />
            <XAxis
              dataKey="ageGroup"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 12, fill: '#64748B', fontWeight: 500 }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11, fill: '#94A3B8' }}
              tickFormatter={(val) => (metric === 'avgSpend' ? `₹${(val / 1000).toFixed(0)}k` : val)}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(15, 23, 42, 0.95)',
                borderRadius: '16px',
                border: 'none',
                color: '#fff',
                fontSize: '12px',
                padding: '10px 14px',
                boxShadow: '0 10px 25px -5px rgba(0,0,0,0.3)',
              }}
              formatter={(val, name, item) => {
                if (metric === 'avgSpend') {
                  return [`₹${val.toLocaleString('en-IN')}`, 'Avg Spend'];
                }
                return [`${val} customers (${item.payload.percentage}%)`, 'Audience Size'];
              }}
            />
            <Bar
              dataKey={metric}
              radius={[8, 8, 0, 0]}
              cursor="pointer"
              onClick={(data) => {
                if (data && data.ageGroup) {
                  onSelectAgeGroup(selectedAgeGroup === data.ageGroup ? null : data.ageGroup);
                }
              }}
            >
              {ageStats.map((entry, index) => {
                const isSelected = selectedAgeGroup === entry.ageGroup;
                const isDimmed = selectedAgeGroup && !isSelected;
                return (
                  <Cell
                    key={`cell-${index}`}
                    fill={BAR_COLORS[index % BAR_COLORS.length]}
                    fillOpacity={isDimmed ? 0.35 : 0.9}
                    stroke={isSelected ? '#1E1B4B' : 'transparent'}
                    strokeWidth={isSelected ? 2 : 0}
                  />
                );
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Age Cohort Interactive Badges */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-6 pt-5 border-t border-slate-100 dark:border-slate-800">
        {ageStats.map((item, idx) => {
          const isSelected = selectedAgeGroup === item.ageGroup;
          return (
            <button
              key={item.ageGroup}
              type="button"
              onClick={() => onSelectAgeGroup(isSelected ? null : item.ageGroup)}
              className={`p-3 rounded-2xl border text-left transition-all group ${
                isSelected
                  ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-500 shadow-sm'
                  : 'bg-slate-50/60 dark:bg-slate-800/40 border-slate-200/70 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 hover:bg-white dark:hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                  {item.ageGroup}
                </span>
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: BAR_COLORS[idx % BAR_COLORS.length] }}
                />
              </div>

              <div className="mt-2">
                <div className="text-lg font-black text-slate-900 dark:text-white">
                  {item.count}
                  <span className="text-[11px] font-normal text-slate-400 ml-1">({item.percentage}%)</span>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Avg: ₹{item.avgSpend.toLocaleString('en-IN')}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
