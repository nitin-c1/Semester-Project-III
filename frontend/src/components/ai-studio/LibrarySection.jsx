import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import { toast } from '@/store/useToastStore';
import Button from '@/components/common/Button';
import { Bookmark, Copy, Calendar, ExternalLink, Download } from 'lucide-react';

export default function LibrarySection() {
  const navigate = useNavigate();
  const { savedLibrary } = useAppStore();

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied from Library!");
  };

  return (
    <div className="space-y-8">
      {/* Saved Captions & Content */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-brand-600" />
            Saved Captions & Copy ({savedLibrary.captions.length})
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {savedLibrary.captions.map((cap) => (
            <div
              key={cap.id}
              className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-soft space-y-3 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-bold text-slate-800 dark:text-slate-200">{cap.title}</span>
                  <span className="text-[10px] text-slate-400">{cap.savedAt}</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 whitespace-pre-line leading-relaxed line-clamp-3">
                  {cap.text}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <Button
                  variant="outline"
                  size="xs"
                  onClick={() => handleCopy(cap.text)}
                  leftIcon={Copy}
                >
                  Copy
                </Button>
                <Button
                  variant="primary"
                  size="xs"
                  onClick={() => navigate(`/calendar?schedule=1&caption=${encodeURIComponent(cap.text)}`)}
                  leftIcon={Calendar}
                >
                  Schedule Post
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Saved Posters & Creatives */}
      <div className="space-y-3">
        <h4 className="font-bold text-base text-slate-900 dark:text-white">
          Saved Posters & Templates ({savedLibrary.posters.length})
        </h4>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {savedLibrary.posters.map((post) => (
            <div
              key={post.id}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 overflow-hidden shadow-soft flex flex-col justify-between group"
            >
              <div className="relative aspect-square overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
              </div>
              <div className="p-2.5 space-y-2">
                <div className="truncate text-xs font-bold text-slate-800 dark:text-slate-200">
                  {post.title}
                </div>
                <Button
                  variant="secondary"
                  size="xs"
                  className="w-full text-[10px]"
                  onClick={() => navigate(`/poster-editor?id=${post.id}&img=${encodeURIComponent(post.imageUrl)}&headline=${encodeURIComponent(post.headline)}`)}
                  leftIcon={ExternalLink}
                >
                  Edit
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
