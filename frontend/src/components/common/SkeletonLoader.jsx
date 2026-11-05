import React from 'react';

export function SkeletonLoader({ className = "", count = 1 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`animate-shimmer rounded-xl bg-slate-200 dark:bg-slate-800 ${className}`}
        />
      ))}
    </>
  );
}

export function CardSkeleton() {
  return (
    <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-soft space-y-4">
      <div className="flex justify-between items-center">
        <SkeletonLoader className="h-4 w-28" />
        <SkeletonLoader className="h-8 w-8 rounded-full" />
      </div>
      <SkeletonLoader className="h-8 w-36" />
      <SkeletonLoader className="h-3 w-48" />
    </div>
  );
}
