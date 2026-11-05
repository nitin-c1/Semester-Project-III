import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid
} from 'recharts';
import { Layers, Sparkles, Award } from 'lucide-react';

export default function CrossTabInsightsSection({
  crossTabData = [],
  personaStats = [],
  selectedPersona,
  onSelectPersona,
}) {
  return (
    <div className="bg-white dark:bg-[#111319] rounded-2xl p-6 border border-zinc-200/80 dark:border-zinc-800/80 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
            <h3 className="font-semibold text-base text-zinc-900 dark:text-white tracking-tight">
              Cross Demographics (Age × Gender) & Personas
            </h3>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Correlation between age brackets and gender representation, plus behavioral persona tiers
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Grouped Bar Chart (8 cols) */}
        <div className="lg:col-span-8 h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={crossTabData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148, 163, 184, 0.15)" />
              <XAxis
                dataKey="ageGroup"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 11, fill: '#64748B' }}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 11, fill: '#94A3B8' }}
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
              />
              <Legend
                iconType="circle"
                wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }}
              />
              <Bar dataKey="Female" fill="#F43F5E" radius={[6, 6, 0, 0]} />
              <Bar dataKey="Male" fill="#6366F1" radius={[6, 6, 0, 0]} />
              <Bar dataKey="Other" fill="#14B8A6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Behavioral Personas (4 cols) */}
        <div className="lg:col-span-4 space-y-2">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider">
              Identified Personas
            </span>
            {selectedPersona && (
              <button
                type="button"
                onClick={() => onSelectPersona(null)}
                className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                Clear
              </button>
            )}
          </div>

          {personaStats.slice(0, 5).map((p) => {
            const isSelected = selectedPersona === p.persona;
            return (
              <button
                key={p.persona}
                type="button"
                onClick={() => onSelectPersona(isSelected ? null : p.persona)}
                className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-left transition-all ${
                  isSelected
                    ? 'bg-indigo-500/10 border-indigo-500/40 text-indigo-600 dark:text-indigo-400'
                    : 'bg-zinc-50/60 dark:bg-zinc-900/40 border-zinc-200/70 dark:border-zinc-800 hover:bg-zinc-100/60 dark:hover:bg-zinc-800/60'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xs shrink-0 font-bold">
                    <Award className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                      {p.persona}
                    </div>
                    <div className="text-[10px] text-zinc-500 dark:text-zinc-400">
                      {p.count} customers ({p.percentage}%)
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs font-bold text-zinc-900 dark:text-white">
                    ₹{p.avgSpend.toLocaleString('en-IN')}
                  </div>
                  <div className="text-[9px] text-zinc-400">Avg Spend</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
