import React from 'react';
import {
  Users,
  Calendar,
  HeartHandshake,
  MapPin,
  CircleDollarSign,
  TrendingUp,
  Percent
} from 'lucide-react';

export default function SegmentationKpiCards({ metrics }) {
  if (!metrics || metrics.totalCount === 0) return null;

  const {
    totalCount,
    avgAge,
    dominantAgeGroup,
    dominantGender,
    topArea,
    avgSpend,
    totalSpend,
    genderStats,
  } = metrics;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
      {/* 1. Total Customers */}
      <div className="bg-white dark:bg-[#111319] rounded-xl p-4 sm:p-5 border border-zinc-200/80 dark:border-zinc-800/80 shadow-xs relative overflow-hidden transition-colors hover:border-zinc-300 dark:hover:border-zinc-700">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Total Audience
          </span>
          <div className="w-7 h-7 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 flex items-center justify-center">
            <Users className="w-3.5 h-3.5 text-indigo-500" />
          </div>
        </div>
        <div className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white tracking-tight">
          {totalCount.toLocaleString('en-IN')}
        </div>
        <div className="flex items-center gap-1.5 mt-1.5 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
          <TrendingUp className="w-3 h-3" />
          <span>Active Dataset</span>
        </div>
      </div>

      {/* 2. Dominant Age Cohort */}
      <div className="bg-white dark:bg-[#111319] rounded-xl p-4 sm:p-5 border border-zinc-200/80 dark:border-zinc-800/80 shadow-xs relative overflow-hidden transition-colors hover:border-zinc-300 dark:hover:border-zinc-700">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Core Age Bracket
          </span>
          <div className="w-7 h-7 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 flex items-center justify-center">
            <Calendar className="w-3.5 h-3.5 text-amber-500" />
          </div>
        </div>
        <div className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white tracking-tight">
          {dominantAgeGroup ? `${dominantAgeGroup.ageGroup} yrs` : 'N/A'}
        </div>
        <div className="flex items-center gap-2 mt-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">
          <span className="font-semibold text-zinc-900 dark:text-zinc-200">
            {dominantAgeGroup ? `${dominantAgeGroup.percentage}% share` : ''}
          </span>
          <span>•</span>
          <span>Avg {avgAge}y</span>
        </div>
      </div>

      {/* 3. Gender Split */}
      <div className="bg-white dark:bg-[#111319] rounded-xl p-4 sm:p-5 border border-zinc-200/80 dark:border-zinc-800/80 shadow-xs relative overflow-hidden transition-colors hover:border-zinc-300 dark:hover:border-zinc-700">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Gender Majority
          </span>
          <div className="w-7 h-7 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 flex items-center justify-center">
            <HeartHandshake className="w-3.5 h-3.5 text-rose-500" />
          </div>
        </div>
        <div className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white tracking-tight">
          {dominantGender ? dominantGender.gender : 'N/A'}
        </div>
        <div className="flex items-center gap-1.5 mt-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">
          <Percent className="w-3 h-3 text-rose-500" />
          <span>
            {dominantGender ? `${dominantGender.percentage}%` : ''}
            {genderStats && genderStats[1] ? ` (${genderStats[1].gender} ${genderStats[1].percentage}%)` : ''}
          </span>
        </div>
      </div>

      {/* 4. Top Geographic Area */}
      <div className="bg-white dark:bg-[#111319] rounded-xl p-4 sm:p-5 border border-zinc-200/80 dark:border-zinc-800/80 shadow-xs relative overflow-hidden transition-colors hover:border-zinc-300 dark:hover:border-zinc-700">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Primary Area
          </span>
          <div className="w-7 h-7 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 flex items-center justify-center">
            <MapPin className="w-3.5 h-3.5 text-teal-500" />
          </div>
        </div>
        <div className="text-lg sm:text-xl font-bold text-zinc-950 dark:text-white tracking-tight truncate">
          {topArea ? topArea.area : 'N/A'}
        </div>
        <div className="flex items-center gap-1.5 mt-1.5 text-[11px] text-teal-600 dark:text-teal-400 font-medium truncate">
          <span>{topArea ? `${topArea.count} buyers (${topArea.percentage}%)` : ''}</span>
        </div>
      </div>

      {/* 5. Avg Customer Value */}
      <div className="bg-white dark:bg-[#111319] rounded-xl p-4 sm:p-5 border border-zinc-200/80 dark:border-zinc-800/80 shadow-xs relative overflow-hidden transition-colors hover:border-zinc-300 dark:hover:border-zinc-700">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Avg Customer Spend
          </span>
          <div className="w-7 h-7 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 flex items-center justify-center">
            <CircleDollarSign className="w-3.5 h-3.5 text-emerald-500" />
          </div>
        </div>
        <div className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white tracking-tight">
          ₹{avgSpend.toLocaleString('en-IN')}
        </div>
        <div className="flex items-center gap-1.5 mt-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">
          <span>Total: ₹{(totalSpend / 100000).toFixed(1)}L rev</span>
        </div>
      </div>
    </div>
  );
}
