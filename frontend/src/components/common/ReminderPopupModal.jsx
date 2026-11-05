import React, { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { toast } from '@/store/useToastStore';
import Button from './Button';
import { X, Copy, Download, Check, BellRing, Sparkles } from 'lucide-react';

export default function ReminderPopupModal() {
  const { activeReminderModal, setActiveReminderModal } = useAppStore();
  const [copied, setCopied] = useState(false);

  if (!activeReminderModal) return null;

  const handleCopyCaption = () => {
    navigator.clipboard.writeText(activeReminderModal.caption || '');
    setCopied(true);
    toast.success("Caption Copied!", "Ready to paste directly into Instagram app.");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPoster = () => {
    const link = document.createElement('a');
    link.href = activeReminderModal.imageUrl;
    link.download = `marketmate_post_${activeReminderModal.id}.jpg`;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Poster Downloaded", "High-res creative ready for Instagram!");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800 animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-brand-600 via-indigo-600 to-peach-500 p-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-2xl bg-white/20 backdrop-blur-md">
              <BellRing className="w-5 h-5 animate-bounce" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase tracking-wider font-bold bg-white/25 px-2 py-0.5 rounded-full">
                  Time to Post!
                </span>
                <span className="text-xs text-white/80">Pune Prime Slot</span>
              </div>
              <h3 className="font-bold text-lg leading-tight mt-0.5">{activeReminderModal.title || "Instagram Post Reminder"}</h3>
            </div>
          </div>
          <button
            onClick={() => setActiveReminderModal(null)}
            className="p-1 rounded-full hover:bg-white/20 transition text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Poster Preview */}
          <div className="relative rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm max-h-64 flex justify-center">
            <img
              src={activeReminderModal.imageUrl}
              alt="Scheduled Post Poster"
              className="w-full object-cover max-h-64"
            />
            <div className="absolute bottom-2 right-2 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md text-white text-xs font-medium flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-peach-400" />
              Ready to Publish
            </div>
          </div>

          {/* Caption Box */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center justify-between">
              <span>Caption & Hashtags</span>
              <span className="text-[11px] text-brand-600 dark:text-brand-400 font-normal">Tone: Warm & Artisanal</span>
            </label>
            <div className="p-3.5 rounded-2xl bg-warm-50 dark:bg-slate-800/60 border border-warm-200 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-300 max-h-36 overflow-y-auto whitespace-pre-line font-normal leading-relaxed">
              {activeReminderModal.caption || "No caption added yet."}
            </div>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <Button
              variant="outline"
              onClick={handleCopyCaption}
              leftIcon={copied ? Check : Copy}
              className={copied ? "text-emerald-600 border-emerald-300" : ""}
            >
              {copied ? "Copied!" : "Copy Caption"}
            </Button>
            <Button
              variant="primary"
              onClick={handleDownloadPoster}
              leftIcon={Download}
            >
              Download Poster
            </Button>
          </div>

          <div className="text-center">
            <button
              onClick={() => {
                setActiveReminderModal(null);
                toast.info("Marked as Published", "Post status updated in calendar.");
              }}
              className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 underline"
            >
              Dismiss or mark as posted manually
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
