import React from 'react';

export function Badge({ children, variant = "default", size = "sm", className = "" }) {
  const variants = {
    default: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700",
    primary: "bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300 border-brand-200 dark:border-brand-800",
    teal: "bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300 border-teal-200 dark:border-teal-800",
    peach: "bg-peach-50 text-peach-700 dark:bg-peach-950/60 dark:text-peach-300 border-peach-200 dark:border-peach-800",
    success: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
    warning: "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-800",
    danger: "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border-rose-200 dark:border-rose-800",
    outline: "bg-transparent text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-600",
  };

  const sizes = {
    xs: "px-2 py-0.5 text-[10px]",
    sm: "px-2.5 py-0.5 text-xs",
    md: "px-3 py-1 text-xs font-semibold",
  };

  return (
    <span className={`inline-flex items-center gap-1 font-medium rounded-full border ${variants[variant] || variants.default} ${sizes[size] || sizes.sm} ${className}`}>
      {children}
    </span>
  );
}

export function StatusBadge({ status }) {
  switch (status?.toLowerCase()) {
    case 'published':
    case 'completed':
    case 'delivered':
    case 'active':
    case 'clicked':
      return <Badge variant="success" size="sm"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>{status}</Badge>;
    case 'scheduled':
    case 'in progress':
      return <Badge variant="primary" size="sm"><span className="w-1.5 h-1.5 rounded-full bg-brand-500"></span>{status}</Badge>;
    case 'draft':
    case 'queued':
      return <Badge variant="default" size="sm">{status}</Badge>;
    case 'reminder sent':
      return <Badge variant="peach" size="sm"><span className="w-1.5 h-1.5 rounded-full bg-peach-500"></span>{status}</Badge>;
    case 'failed':
      return <Badge variant="danger" size="sm">{status}</Badge>;
    default:
      return <Badge variant="default" size="sm">{status}</Badge>;
  }
}
