import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import { toast } from '@/store/useToastStore';
import { generatePosterIdeas } from '@/services/mock/aiService';
import Button from '@/components/common/Button';
import {
  Palette,
  Sparkles,
  Download,
  ExternalLink,
  RefreshCw,
  Upload,
  Check,
  Layers,
  Layout
} from 'lucide-react';

const STYLES = ["Festive", "Minimal", "Bold", "Elegant"];
const SIZES = [
  { name: "Post 1:1", label: "Instagram Square (1080x1080)" },
  { name: "Story 9:16", label: "Story / Reel (1080x1920)" },
  { name: "A4", label: "In-Store Standee (Print)" },
];
const PALETTES = [
  { name: "Royal Gold", hexes: ["#1A102F", "#F59E0B", "#FCD34D", "#FFFFFF"] },
  { name: "Pune Monsoon", hexes: ["#0F172A", "#0284C7", "#38BDF8", "#F8FAFC"] },
  { name: "Bakery Warmth", hexes: ["#FAF8F5", "#FB923C", "#EA580C", "#292524"] },
  { name: "Pistachio Garden", hexes: ["#F4F7F2", "#15803D", "#86EFAC", "#14532D"] },
];

export default function PosterTab() {
  const navigate = useNavigate();
  const { useAiCredits, savePosterToLibrary } = useAppStore();

  const [prompt, setPrompt] = useState("Diwali Luxury Hamper Pre-orders with Pistachio Mawa & Truffles");
  const [style, setStyle] = useState("Festive");
  const [size, setSize] = useState("Post 1:1");
  const [selectedPalette, setSelectedPalette] = useState(PALETTES[0]);
  const [logoFile, setLogoFile] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [posters, setPosters] = useState([]);

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const results = await generatePosterIdeas({ prompt, style, size });
      setPosters(results);
      useAiCredits(15);
      toast.success("4 Posters Created!", "Generated custom high-resolution creative concepts.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleOpenInEditor = (poster) => {
    navigate(`/poster-editor?id=${poster.id}&img=${encodeURIComponent(poster.imageUrl)}&headline=${encodeURIComponent(poster.headline)}`);
  };

  const handleDownload = (poster) => {
    const link = document.createElement('a');
    link.href = poster.imageUrl;
    link.download = `marketmate_poster_${poster.id}.jpg`;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Poster Downloaded", "Ready for social media or print!");
  };

  const handleSaveToLib = (poster) => {
    savePosterToLibrary(poster);
    toast.success("Saved to Poster Library", "Access from the Library tab anytime.");
  };

  return (
    <div className="space-y-6">
      {/* Controls Card */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-soft space-y-6">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Palette className="w-4 h-4 text-peach-500" />
            AI Poster Concept Creator
          </h3>
          <p className="text-xs text-slate-400">
            Generate 4 festive marketing poster variations ready for editing and download
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Prompt */}
          <div className="lg:col-span-2 space-y-1">
            <label className="text-xs font-semibold uppercase text-slate-500">Creative Theme & Offer</label>
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. Diwali Hamper Pre-orders, Weekend Sourdough, Bun Maska..."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-warm-50 dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-peach-500 focus:outline-none"
            />
          </div>

          {/* Style Chips */}
          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase text-slate-500">Visual Aesthetic</label>
            <div className="grid grid-cols-2 gap-1.5">
              {STYLES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStyle(s)}
                  className={`py-2 text-xs font-medium rounded-xl border transition ${
                    style === s
                      ? "bg-peach-500 text-white border-peach-500 shadow-sm"
                      : "bg-warm-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Size Preset */}
          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase text-slate-500">Size Preset</label>
            <select
              value={size}
              onChange={(e) => setSize(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-warm-50 dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-peach-500 focus:outline-none"
            >
              {SIZES.map(s => <option key={s.name} value={s.name}>{s.name} ({s.label})</option>)}
            </select>
          </div>
        </div>

        {/* Color Palette & Logo Upload Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-500 mb-2">Color Palette Swatches</label>
            <div className="flex flex-wrap gap-2">
              {PALETTES.map((pal, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedPalette(pal)}
                  className={`p-2 rounded-xl border flex items-center gap-2 transition ${
                    selectedPalette.name === pal.name
                      ? "border-peach-500 bg-peach-50 dark:bg-peach-950/40 ring-1 ring-peach-500"
                      : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
                  }`}
                >
                  <div className="flex -space-x-1">
                    {pal.hexes.map((hex, i) => (
                      <span
                        key={i}
                        className="w-3.5 h-3.5 rounded-full border border-white dark:border-slate-900"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-slate-700 dark:text-slate-300">{pal.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-500 mb-2">Optional Bakery Logo Watermark</label>
            <label className="flex items-center justify-center gap-2 p-2.5 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl cursor-pointer hover:border-peach-400 bg-warm-50 dark:bg-slate-800/40 transition">
              <Upload className="w-4 h-4 text-slate-400" />
              <span className="text-xs text-slate-500">
                {logoFile ? logoFile.name : "Upload bakery logo PNG / SVG"}
              </span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files?.[0]) {
                    setLogoFile(e.target.files[0]);
                    toast.info("Logo attached to poster design!");
                  }
                }}
              />
            </label>
          </div>
        </div>

        <div className="flex justify-end">
          <Button
            variant="peach"
            size="lg"
            isLoading={isGenerating}
            onClick={handleGenerate}
            leftIcon={Sparkles}
          >
            {isGenerating ? "Designing 4 Posters..." : "Generate 4 Poster Options (15 Credits)"}
          </Button>
        </div>
      </div>

      {/* Grid of 4 Poster Options */}
      {posters.length > 0 ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-base text-slate-800 dark:text-white">
              Generated Poster Concepts
            </h4>
            <button
              onClick={handleGenerate}
              className="text-xs text-peach-600 hover:text-peach-700 font-semibold flex items-center gap-1"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Regenerate Grid
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {posters.map((poster) => (
              <div
                key={poster.id}
                className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-soft hover:shadow-soft-lg transition-all flex flex-col justify-between group"
              >
                <div className="relative aspect-square overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={poster.imageUrl}
                    alt={poster.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider">
                    {poster.style}
                  </div>
                </div>

                <div className="p-4 space-y-3">
                  <div>
                    <h5 className="font-bold text-xs text-slate-800 dark:text-slate-100 truncate">
                      {poster.headline}
                    </h5>
                    <p className="text-[11px] text-slate-400 truncate mt-0.5">
                      {poster.subtext}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-100 dark:border-slate-800">
                    <Button
                      variant="primary"
                      size="xs"
                      onClick={() => handleOpenInEditor(poster)}
                      leftIcon={ExternalLink}
                    >
                      Open Editor
                    </Button>
                    <Button
                      variant="outline"
                      size="xs"
                      onClick={() => handleDownload(poster)}
                      leftIcon={Download}
                    >
                      Download
                    </Button>
                  </div>

                  <button
                    onClick={() => handleSaveToLib(poster)}
                    className="w-full text-center text-[10px] text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 font-medium"
                  >
                    + Save to Library
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center p-8 bg-warm-100/50 dark:bg-slate-900/40 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800">
          <p className="text-xs text-slate-400">
            Click <strong>Generate 4 Poster Options</strong> to render initial concepts, or pick a ready design below.
          </p>
          <div className="mt-4 flex justify-center">
            <Button variant="peach" size="sm" onClick={handleGenerate} leftIcon={Sparkles}>
              Generate Festive Diwali Posters
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
