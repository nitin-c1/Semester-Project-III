import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import { toast } from '@/store/useToastStore';
import { generateContentVariations } from '@/services/mock/aiService';
import Button from '@/components/common/Button';
import { InstagramPostPreview, SmsPhonePreview, EmailPreview } from './DevicePreviews';
import {
  Sparkles,
  Copy,
  Check,
  RefreshCw,
  Edit3,
  Bookmark,
  Calendar,
  Send,
  Sliders,
  Type,
  CheckCircle2
} from 'lucide-react';

const CONTENT_TYPES = [
  "Instagram caption",
  "Hashtags",
  "Email",
  "SMS",
  "Ad copy"
];

const TONES = [
  "Warm & Artisanal",
  "Playful & Fun",
  "Festive & Celebratory",
  "Bold & Direct",
  "Luxury & Gourmet"
];

const LANGUAGES = [
  "Hinglish (English + Hindi/Marathi)",
  "English (Modern & Artisanal)",
  "Marathi (Pune Heritage Tone)",
];

export default function ContentTab() {
  const navigate = useNavigate();
  const { useAiCredits, saveCaptionToLibrary } = useAppStore();

  const [contentType, setContentType] = useState("Instagram caption");
  const [topic, setTopic] = useState("Diwali Luxury Hamper Pre-orders with 15% Early Bird Discount");
  const [tone, setTone] = useState("Warm & Artisanal");
  const [language, setLanguage] = useState("Hinglish (English + Hindi/Marathi)");
  const [length, setLength] = useState("Medium");
  const [isGenerating, setIsGenerating] = useState(false);
  const [variations, setVariations] = useState([]);
  const [selectedVariationIndex, setSelectedVariationIndex] = useState(0);
  const [copiedId, setCopiedId] = useState(null);
  const [savedId, setSavedId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const results = await generateContentVariations({
        contentType,
        topic,
        tone,
        language,
        length
      });
      setVariations(results);
      setSelectedVariationIndex(0);
      useAiCredits(10);
      toast.success("Content Generated!", "Created 3 custom variations tailored to Pune foodies.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = (varItem) => {
    navigator.clipboard.writeText(varItem.text);
    setCopiedId(varItem.id);
    toast.success("Copied to Clipboard", "Ready to paste!");
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSaveToLibrary = (varItem) => {
    saveCaptionToLibrary({
      title: `${contentType} - ${topic.slice(0, 30)}...`,
      type: contentType,
      text: varItem.text,
      hashtags: varItem.hashtags || ""
    });
    setSavedId(varItem.id);
    toast.success("Saved to Library", "Access anytime from your Library tab.");
    setTimeout(() => setSavedId(null), 2000);
  };

  const handleStartEdit = (varItem) => {
    setEditingId(varItem.id);
    setEditText(varItem.text);
  };

  const handleSaveEdit = (varItem) => {
    setVariations(prev => prev.map(v => v.id === varItem.id ? { ...v, text: editText } : v));
    setEditingId(null);
    toast.info("Variation updated!");
  };

  const activeVariation = variations[selectedVariationIndex];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left Form: Controls */}
      <div className="lg:col-span-5 space-y-5">
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-soft space-y-5">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-600" />
              Content Configuration
            </h3>
            <p className="text-xs text-slate-400">
              Customize topic, tone and language for Sweet Crumbs Bakery
            </p>
          </div>

          {/* Content Type Chips */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase text-slate-500">Content Format</label>
            <div className="flex flex-wrap gap-1.5">
              {CONTENT_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setContentType(type)}
                  className={`text-xs px-3 py-1.5 rounded-xl font-medium transition ${
                    contentType === type
                      ? "bg-brand-600 text-white shadow-sm"
                      : "bg-warm-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-warm-200"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Topic */}
          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase text-slate-500">Topic or Offer</label>
            <textarea
              rows={3}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Diwali Hampers with 15% early bird off, Weekend Sourdough drop..."
              className="w-full p-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-warm-50 dark:bg-slate-800/60 text-xs text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-brand-500 focus:outline-none"
            />
          </div>

          {/* Tone */}
          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase text-slate-500">Tone of Voice</label>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-warm-50 dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-brand-500 focus:outline-none"
            >
              {TONES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          {/* Language */}
          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase text-slate-500">Language Style</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-warm-50 dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-brand-500 focus:outline-none"
            >
              {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>

          {/* Length Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold uppercase text-slate-500">Length</span>
              <span className="font-bold text-brand-600 dark:text-brand-400">{length}</span>
            </div>
            <div className="flex gap-2">
              {["Short", "Medium", "Detailed"].map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLength(l)}
                  className={`flex-1 py-1.5 text-xs rounded-xl font-medium border transition ${
                    length === l
                      ? "bg-brand-50 border-brand-500 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300"
                      : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          <Button
            variant="primary"
            size="lg"
            isLoading={isGenerating}
            onClick={handleGenerate}
            className="w-full"
            leftIcon={Sparkles}
          >
            {isGenerating ? "Crafting Variations..." : "Generate 3 Variations"}
          </Button>
        </div>
      </div>

      {/* Right Column: 3 Variations & Live Device Mockup */}
      <div className="lg:col-span-7 space-y-6">
        {variations.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-12 border border-slate-100 dark:border-slate-800 shadow-soft text-center space-y-4">
            <div className="w-16 h-16 rounded-3xl bg-brand-50 dark:bg-brand-950/60 text-brand-600 mx-auto flex items-center justify-center">
              <Sparkles className="w-8 h-8" />
            </div>
            <h4 className="font-bold text-lg text-slate-800 dark:text-slate-200">
              Ready to create captivating Pune bakery content?
            </h4>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Configure your topic and click <strong>Generate</strong>. MarketMate AI will produce 3 variations with real-time phone and email device previews.
            </p>
            <Button variant="primary" onClick={handleGenerate} leftIcon={Sparkles}>
              Try Demo Preset: Diwali Hamper
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Variations Cards */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Select a Variation ({variations.length} ready)
                </span>
                <button
                  onClick={handleGenerate}
                  className="text-xs text-brand-600 hover:text-brand-700 font-semibold flex items-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" /> Regenerate All
                </button>
              </div>

              {variations.map((v, idx) => (
                <div
                  key={v.id}
                  onClick={() => setSelectedVariationIndex(idx)}
                  className={`p-4 rounded-3xl border transition-all cursor-pointer ${
                    selectedVariationIndex === idx
                      ? "bg-white dark:bg-slate-900 border-brand-500 shadow-soft-lg ring-1 ring-brand-500"
                      : "bg-white/80 dark:bg-slate-900/80 border-slate-200/80 dark:border-slate-800 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-brand-100 dark:bg-brand-950 text-brand-600 font-bold text-xs flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <h4 className="font-bold text-xs text-slate-800 dark:text-slate-200">{v.title}</h4>
                    </div>
                    {v.engagementScore && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 font-semibold">
                        {v.engagementScore}
                      </span>
                    )}
                  </div>

                  {editingId === v.id ? (
                    <div className="space-y-2">
                      <textarea
                        rows={4}
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        className="w-full p-2.5 rounded-xl border border-brand-400 bg-warm-50 dark:bg-slate-800 text-xs"
                      />
                      <div className="flex gap-2 justify-end">
                        <Button variant="outline" size="xs" onClick={() => setEditingId(null)}>Cancel</Button>
                        <Button variant="primary" size="xs" onClick={() => handleSaveEdit(v)}>Save Edit</Button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-600 dark:text-slate-300 whitespace-pre-line leading-relaxed line-clamp-3">
                      {v.text}
                    </p>
                  )}

                  {/* Variation Action bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-1.5">
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={(e) => { e.stopPropagation(); handleCopy(v); }}
                        leftIcon={copiedId === v.id ? Check : Copy}
                      >
                        {copiedId === v.id ? "Copied" : "Copy"}
                      </Button>
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={(e) => { e.stopPropagation(); handleStartEdit(v); }}
                        leftIcon={Edit3}
                      >
                        Edit inline
                      </Button>
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={(e) => { e.stopPropagation(); handleSaveToLibrary(v); }}
                        leftIcon={savedId === v.id ? CheckCircle2 : Bookmark}
                      >
                        {savedId === v.id ? "Saved" : "Save to Library"}
                      </Button>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Button
                        variant="secondary"
                        size="xs"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/calendar?schedule=1&caption=${encodeURIComponent(v.text)}`);
                        }}
                        leftIcon={Calendar}
                      >
                        Schedule this
                      </Button>
                      <Button
                        variant="teal"
                        size="xs"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/bulk-messaging?new=1&body=${encodeURIComponent(v.text)}`);
                        }}
                        leftIcon={Send}
                      >
                        Use in campaign
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Live Interactive Preview Box */}
            {activeVariation && (
              <div className="bg-warm-100/60 dark:bg-slate-900/60 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500">
                      Live Channel Preview
                    </h4>
                    <p className="text-[11px] text-slate-400">
                      Showing Variation #{selectedVariationIndex + 1} inside native UI
                    </p>
                  </div>
                </div>

                {contentType === 'SMS' ? (
                  <SmsPhonePreview message={activeVariation.text} recipientName="Aarav" />
                ) : contentType === 'Email' ? (
                  <EmailPreview
                    subject={activeVariation.subject || topic}
                    previewText={activeVariation.previewText || ""}
                    body={activeVariation.text}
                  />
                ) : (
                  <InstagramPostPreview
                    caption={activeVariation.text}
                    hashtags={activeVariation.hashtags || ""}
                  />
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
