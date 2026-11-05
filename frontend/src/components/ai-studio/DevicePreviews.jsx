import React from 'react';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Check, Mail, Phone } from 'lucide-react';

export function InstagramPostPreview({ caption = "", hashtags = "", imageUrl = "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop&q=80" }) {
  return (
    <div className="max-w-xs mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-soft text-slate-900 dark:text-slate-100 text-xs">
      {/* IG Header */}
      <div className="flex items-center justify-between p-3 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full p-0.5 bg-gradient-to-tr from-amber-500 to-pink-500">
            <img
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=100&auto=format&fit=crop&q=80"
              alt="Avatar"
              className="w-full h-full rounded-full object-cover border-2 border-white dark:border-slate-900"
            />
          </div>
          <div>
            <div className="font-bold text-[11px] leading-tight">sweetcrumbs_pune</div>
            <div className="text-[9px] text-slate-400">Koregaon Park, Pune</div>
          </div>
        </div>
        <MoreHorizontal className="w-4 h-4 text-slate-400" />
      </div>

      {/* IG Image */}
      <div className="relative aspect-square bg-slate-100 dark:bg-slate-800 overflow-hidden">
        <img
          src={imageUrl}
          alt="Post Preview"
          className="w-full h-full object-cover"
        />
      </div>

      {/* IG Actions */}
      <div className="p-3 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
            <MessageCircle className="w-4 h-4 text-slate-700 dark:text-slate-300" />
            <Send className="w-4 h-4 text-slate-700 dark:text-slate-300" />
          </div>
          <Bookmark className="w-4 h-4 text-slate-700 dark:text-slate-300" />
        </div>

        <div className="font-bold text-[10px]">412 likes</div>

        {/* Caption */}
        <div className="space-y-1">
          <p className="text-[11px] leading-relaxed break-words whitespace-pre-line">
            <strong className="mr-1">sweetcrumbs_pune</strong>
            {caption || "Freshly baked handcrafted treats in Pune!"}
          </p>
          {hashtags && (
            <p className="text-[10px] text-blue-600 dark:text-blue-400 break-words">
              {hashtags}
            </p>
          )}
        </div>

        <div className="text-[9px] text-slate-400 uppercase pt-1">
          2 hours ago • Pune, Maharashtra
        </div>
      </div>
    </div>
  );
}

export function SmsPhonePreview({ message = "Namaste {{name}}! Diwali hampers are live at Sweet Crumbs Pune.", recipientName = "Aarav" }) {
  const renderedMessage = message.replace(/\{\{name\}\}/gi, recipientName);
  const charCount = renderedMessage.length;
  const segments = Math.ceil(charCount / 160) || 1;

  return (
    <div className="max-w-[280px] mx-auto bg-slate-900 rounded-[36px] p-3 shadow-2xl border-4 border-slate-700 text-white">
      {/* Phone speaker & notch */}
      <div className="w-24 h-4 bg-slate-800 rounded-full mx-auto mb-3 flex items-center justify-center">
        <div className="w-10 h-1.5 bg-slate-700 rounded-full" />
      </div>

      {/* Screen */}
      <div className="bg-slate-950 rounded-[24px] p-3 text-xs min-h-[340px] flex flex-col justify-between">
        <div className="text-center pb-2 border-b border-slate-800">
          <div className="w-9 h-9 rounded-full bg-teal-500/20 text-teal-400 mx-auto flex items-center justify-center font-bold text-xs mb-1">
            SC
          </div>
          <div className="font-bold text-[11px]">SWTCRM-Pune</div>
          <div className="text-[9px] text-slate-400">DLT Verified Header</div>
        </div>

        {/* Bubble */}
        <div className="my-auto py-2">
          <div className="p-3 rounded-2xl bg-teal-600 text-white rounded-tr-none text-[11px] leading-relaxed shadow-sm">
            {renderedMessage}
          </div>
          <div className="text-[9px] text-slate-400 text-right mt-1">
            Now • Delivered
          </div>
        </div>

        {/* Counter footer */}
        <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-400 flex items-center justify-between">
          <span>{charCount} chars</span>
          <span className="text-teal-400 font-semibold">{segments} SMS segment ({segments} credit)</span>
        </div>
      </div>
    </div>
  );
}

export function EmailPreview({ subject = "", previewText = "", body = "", sender = "Priya from Sweet Crumbs" }) {
  return (
    <div className="max-w-md mx-auto bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-soft overflow-hidden text-xs">
      <div className="p-3 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 space-y-1.5">
        <div className="flex items-center gap-2">
          <Mail className="w-3.5 h-3.5 text-brand-600" />
          <span className="font-semibold text-slate-700 dark:text-slate-300">From:</span>
          <span className="text-slate-900 dark:text-white font-medium">{sender} &lt;orders@sweetcrumbs.in&gt;</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-semibold text-slate-700 dark:text-slate-300">Subject:</span>
          <span className="text-slate-900 dark:text-white font-bold">{subject || "Exclusive Festive Update from Sweet Crumbs"}</span>
        </div>
        {previewText && (
          <div className="text-[11px] text-slate-400 truncate">
            {previewText}
          </div>
        )}
      </div>

      <div className="p-5 space-y-3 text-slate-700 dark:text-slate-300 text-xs leading-relaxed max-h-72 overflow-y-auto whitespace-pre-line">
        <div className="w-16 h-7 rounded bg-brand-600 text-white font-bold flex items-center justify-center text-[10px] mb-2">
          SWEET CRUMBS
        </div>
        {body || "Hello Aarav,\n\nWe are excited to share our special festive bakery catalog with you!\n\nWarm regards,\nChef Priya"}
      </div>
    </div>
  );
}
