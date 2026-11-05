import React from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend
} from 'recharts';
import { HeartHandshake, Percent, Sparkles, CircleDollarSign } from 'lucide-react';

const GENDER_COLORS = {
  Female: '#F43F5E', // Rose 500
  Male: '#6366F1',   // Indigo 500
  'Non-Binary': '#8B5CF6', // Violet 500
  Other: '#14B8A6',  // Teal 500
};

export default function GenderSegmentationSection({
  genderStats = [],
  selectedGender,
  onSelectGender,
}) {
  if (!genderStats || genderStats.length === 0) return null;

  return (
    <div className="bg-white dark:bg-[#111319] rounded-2xl p-6 border border-zinc-200/80 dark:border-zinc-800/80 shadow-xs h-full flex flex-col justify-between">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 flex items-center justify-center">
              <HeartHandshake className="w-3.5 h-3.5 text-rose-500" />
            </div>
            <div>
              <h3 className="font-semibold text-base text-zinc-950 dark:text-white tracking-tight">
                Gender Demographics
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Audience distribution & purchase value
              </p>
            </div>
          </div>
        </div>

        {/* Recharts Pie / Donut Chart */}
        <div className="h-56 w-full relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(15, 23, 42, 0.95)',
                  borderRadius: '16px',
                  border: 'none',
                  color: '#fff',
                  fontSize: '12px',
                  padding: '10px 14px',
                }}
                formatter={(val, name, item) => [
                  `${val} customers (${item.payload.percentage}%) • Avg ₹${item.payload.avgSpend.toLocaleString('en-IN')}`,
                  item.payload.gender
                ]}
              />
              <Pie
                data={genderStats}
                dataKey="count"
                nameKey="gender"
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={4}
                cursor="pointer"
                onClick={(entry) => {
                  if (entry && entry.gender) {
                    onSelectGender(selectedGender === entry.gender ? null : entry.gender);
                  }
                }}
              >
                {genderStats.map((entry) => {
                  const isSelected = selectedGender === entry.gender;
                  const isDimmed = selectedGender && !isSelected;
                  return (
                    <Cell
                      key={`gender-${entry.gender}`}
                      fill={GENDER_COLORS[entry.gender] || '#94A3B8'}
                      fillOpacity={isDimmed ? 0.35 : 0.9}
                      stroke={isSelected ? '#1E1B4B' : 'transparent'}
                      strokeWidth={isSelected ? 2 : 0}
                    />
                  );
                })}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          {/* Central Donut Highlight */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
              Ratio
            </span>
            <span className="text-xl font-black text-slate-800 dark:text-slate-100">
              {genderStats[0]?.percentage || 0}%
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Gender Cards */}
      <div className="space-y-2 mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
        {genderStats.map((item) => {
          const isSelected = selectedGender === item.gender;
          const color = GENDER_COLORS[item.gender] || '#94A3B8';
          return (
            <button
              key={item.gender}
              type="button"
              onClick={() => onSelectGender(isSelected ? null : item.gender)}
              className={`w-full flex items-center justify-between p-3 rounded-2xl border text-left transition-all ${
                isSelected
                  ? 'bg-rose-50/70 dark:bg-rose-950/40 border-rose-400 shadow-sm'
                  : 'bg-slate-50/60 dark:bg-slate-800/40 border-slate-200/70 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="w-3 h-3 rounded-full shrink-0 shadow-sm"
                  style={{ backgroundColor: color }}
                />
                <div>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                    {item.gender}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {item.count} customers ({item.percentage}%)
                  </div>
                </div>
              </div>

              <div className="text-right">
                <div className="text-xs font-bold text-slate-900 dark:text-white">
                  ₹{item.avgSpend.toLocaleString('en-IN')}
                </div>
                <div className="text-[10px] text-slate-400">Avg Spend</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
