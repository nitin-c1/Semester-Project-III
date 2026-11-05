import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Palette, Send, CalendarPlus } from 'lucide-react';

export default function QuickActions() {
  const navigate = useNavigate();

  const actions = [
    {
      title: "Generate Caption",
      desc: "Hinglish, Marathi & festive tones",
      icon: Sparkles,
      color: "from-brand-500 to-indigo-600",
      path: "/ai-studio?tab=content"
    },
    {
      title: "Create Poster",
      desc: "Festive templates & canvas editor",
      icon: Palette,
      color: "from-peach-500 to-amber-500",
      path: "/ai-studio?tab=poster"
    },
    {
      title: "Send Bulk Message",
      desc: "Email & DLT SMS with {{name}} tags",
      icon: Send,
      color: "from-teal-500 to-emerald-600",
      path: "/bulk-messaging?new=1"
    },
    {
      title: "Schedule Post",
      desc: "Instagram auto-publish or reminder",
      icon: CalendarPlus,
      color: "from-indigo-600 to-purple-600",
      path: "/calendar?schedule=1"
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
      {actions.map((act, i) => {
        const Icon = act.icon;
        return (
          <button
            key={i}
            onClick={() => navigate(act.path)}
            className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-soft hover:shadow-soft-lg hover:-translate-y-0.5 transition-all text-left flex flex-col justify-between group"
          >
            <div className={`w-10 h-10 rounded-2xl bg-gradient-to-tr ${act.color} text-white flex items-center justify-center mb-3 shadow-sm group-hover:scale-110 transition-transform`}>
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-sm text-slate-800 dark:text-slate-100 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                {act.title}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                {act.desc}
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
