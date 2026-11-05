import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ContentTab from '@/components/ai-studio/ContentTab';
import PosterTab from '@/components/ai-studio/PosterTab';
import LibrarySection from '@/components/ai-studio/LibrarySection';
import { Sparkles, Palette, Bookmark } from 'lucide-react';

export default function AiStudioPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'content';
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam && ['content', 'poster', 'library'].includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Banner & Tab Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            AI Content & Poster Studio
          </h2>
          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400">
            Generate culturally nuanced Hinglish captions, festive SMS, and bakery creatives
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft">
          <button
            onClick={() => handleTabChange('content')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition ${
              activeTab === 'content'
                ? 'bg-brand-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Content & Copy
          </button>
          <button
            onClick={() => handleTabChange('poster')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition ${
              activeTab === 'poster'
                ? 'bg-peach-500 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Palette className="w-3.5 h-3.5" />
            Poster Generator
          </button>
          <button
            onClick={() => handleTabChange('library')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition ${
              activeTab === 'library'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            Saved Library
          </button>
        </div>
      </div>

      {/* Tab Panels */}
      {activeTab === 'content' && <ContentTab />}
      {activeTab === 'poster' && <PosterTab />}
      {activeTab === 'library' && <LibrarySection />}
    </div>
  );
}
