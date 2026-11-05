import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  CartesianGrid
} from 'recharts';
import { MapPin, ArrowRight } from 'lucide-react';

export default function AreaSegmentationSection({
  areaStats = [],
  selectedArea,
  onSelectArea,
}) {
  if (!areaStats || areaStats.length === 0) return null;

  // Take top 8 areas for clean visual display
  const topAreas = areaStats.slice(0, 8);

  return (
    <div className="bg-white dark:bg-[#111319] rounded-2xl p-6 border border-zinc-200/80 dark:border-zinc-800/80 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center">
              <MapPin className="w-4 h-4" />
            </div>
            <h3 className="font-semibold text-base text-zinc-900 dark:text-white tracking-tight">
              Geographic & Area Distribution
            </h3>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Top customer hubs ranked by buyer concentration and local sales
          </p>
        </div>

        {selectedArea && (
          <button
            type="button"
            onClick={() => onSelectArea(null)}
            className="text-xs font-semibold text-teal-600 dark:text-teal-400 hover:underline self-start sm:self-auto"
          >
            Clear Area Filter ({selectedArea})
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Horizontal Bar Chart (7 cols) */}
        <div className="lg:col-span-7 h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              layout="vertical"
              data={topAreas}
              margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(148, 163, 184, 0.15)" />
              <XAxis
                type="number"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 11, fill: '#94A3B8' }}
              />
              <YAxis
                type="category"
                dataKey="area"
                tickLine={false}
                axisLine={false}
                width={120}
                tick={{ fontSize: 11, fill: '#64748B', fontWeight: 500 }}
              />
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
                  `${val} customers (${item.payload.percentage}%) • Total ₹${item.payload.totalSpend.toLocaleString('en-IN')}`,
                  'Buyers'
                ]}
              />
              <Bar
                dataKey="count"
                radius={[0, 8, 8, 0]}
                cursor="pointer"
                onClick={(entry) => {
                  if (entry && entry.area) {
                    onSelectArea(selectedArea === entry.area ? null : entry.area);
                  }
                }}
              >
                {topAreas.map((entry, index) => {
                  const isSelected = selectedArea === entry.area;
                  const isDimmed = selectedArea && !isSelected;
                  return (
                    <Cell
                      key={`area-bar-${index}`}
                      fill="#0D9488"
                      fillOpacity={isDimmed ? 0.35 : 0.85}
                      stroke={isSelected ? '#134E4A' : 'transparent'}
                      strokeWidth={isSelected ? 2 : 0}
                    />
                  );
                })}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top 4 Ranked Cards (5 cols) */}
        <div className="lg:col-span-5 space-y-2">
          <div className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider mb-2">
            Highest Buyer Density Markets
          </div>
          {topAreas.slice(0, 4).map((areaItem, rank) => {
            const isSelected = selectedArea === areaItem.area;
            return (
              <button
                key={areaItem.area}
                type="button"
                onClick={() => onSelectArea(isSelected ? null : areaItem.area)}
                className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                  isSelected
                    ? 'bg-teal-500/10 border-teal-500/40 text-teal-600 dark:text-teal-400'
                    : 'bg-zinc-50/60 dark:bg-zinc-900/40 border-zinc-200/70 dark:border-zinc-800 hover:bg-zinc-100/60 dark:hover:bg-zinc-800/60'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-6 h-6 rounded-md flex items-center justify-center text-[10px] font-bold shrink-0 ${
                    rank === 0
                      ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
                      : rank === 1
                      ? 'bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                      : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800/60 dark:text-zinc-400'
                  }`}>
                    #{rank + 1}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                      {areaItem.area}
                    </div>
                    <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                      {areaItem.count} customers ({areaItem.percentage}% market share)
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-xs font-bold text-zinc-900 dark:text-white">
                    ₹{(areaItem.totalSpend / 1000).toFixed(0)}k
                  </div>
                  <div className="text-[10px] text-zinc-400">Total Spend</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
