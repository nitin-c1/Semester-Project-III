import React from 'react';
import { useToastStore } from '@/store/useToastStore';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

export default function ToastContainer() {
  const { toasts, removeToast } = useToastStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-md w-full pointer-events-none p-4">
      {toasts.map((t) => {
        let Icon = Info;
        let colorClass = "border-sky-200 bg-white text-slate-800 dark:bg-slate-900 dark:text-white dark:border-slate-700";
        let iconColor = "text-sky-500";

        if (t.type === 'success') {
          Icon = CheckCircle2;
          colorClass = "border-emerald-200 bg-emerald-50/95 text-emerald-950 dark:bg-emerald-950/90 dark:text-emerald-100 dark:border-emerald-800";
          iconColor = "text-emerald-500";
        } else if (t.type === 'error') {
          Icon = AlertCircle;
          colorClass = "border-rose-200 bg-rose-50/95 text-rose-950 dark:bg-rose-950/90 dark:text-rose-100 dark:border-rose-800";
          iconColor = "text-rose-500";
        } else if (t.type === 'warning') {
          Icon = AlertTriangle;
          colorClass = "border-amber-200 bg-amber-50/95 text-amber-950 dark:bg-amber-950/90 dark:text-amber-100 dark:border-amber-800";
          iconColor = "text-amber-500";
        }

        return (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-start gap-3 p-4 rounded-2xl border shadow-soft-lg backdrop-blur-md transition-all duration-300 animate-in fade-in slide-in-from-bottom-3 ${colorClass}`}
          >
            <Icon className={`w-5 h-5 mt-0.5 shrink-0 ${iconColor}`} />
            <div className="flex-1 text-sm">
              <div className="font-semibold">{t.title}</div>
              {t.description && <div className="text-xs mt-1 opacity-90 leading-relaxed">{t.description}</div>}
              {t.action && (
                <div className="mt-2.5">
                  <button
                    onClick={() => {
                      t.action.onClick();
                      removeToast(t.id);
                    }}
                    className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition"
                  >
                    {t.action.label}
                  </button>
                </div>
              )}
            </div>
            <button
              onClick={() => removeToast(t.id)}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
