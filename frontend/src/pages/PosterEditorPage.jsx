import React, { useState, useRef, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import { toast } from '@/store/useToastStore';
import { rewriteHeadline, suggestColorPalettes } from '@/services/mock/aiService';
import Button from '@/components/common/Button';
import {
  Type,
  Square,
  Circle,
  Sparkles,
  Download,
  Calendar,
  Bookmark,
  Undo2,
  Redo2,
  Trash2,
  Image as ImageIcon,
  Palette,
  AlignLeft,
  AlignCenter,
  AlignRight,
  ZoomIn,
  ZoomOut,
  Layers,
  Upload
} from 'lucide-react';

export default function PosterEditorPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { savePosterToLibrary } = useAppStore();

  const canvasRef = useRef(null);

  const initialImg = searchParams.get('img') || "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop&q=80";
  const initialHeadline = searchParams.get('headline') || "Diwali Hamper Pre-Orders Open! 🪔";

  // Canvas State & Layers
  const [bgImage, setBgImage] = useState(initialImg);
  const [bgColor, setBgColor] = useState("#FFF8F0");
  const [elements, setElements] = useState([
    {
      id: "el-1",
      type: "text",
      text: initialHeadline,
      x: 50,
      y: 70,
      fontSize: 28,
      fontFamily: "Inter",
      color: "#FFFFFF",
      bgColor: "rgba(0, 0, 0, 0.6)",
      align: "center",
      opacity: 1,
      width: 440
    },
    {
      id: "el-2",
      type: "text",
      text: "Handcrafted Pistachio Mawa & Belgian Truffles • Sweet Crumbs Pune",
      x: 50,
      y: 420,
      fontSize: 14,
      fontFamily: "Inter",
      color: "#F8FAFC",
      bgColor: "rgba(15, 23, 42, 0.75)",
      align: "center",
      opacity: 1,
      width: 440
    },
    {
      id: "el-3",
      type: "badge",
      text: "FLAT 15% OFF",
      x: 340,
      y: 20,
      fontSize: 12,
      fontFamily: "Inter",
      color: "#1E1B4B",
      bgColor: "#F59E0B",
      align: "center",
      opacity: 1,
      width: 130
    }
  ]);

  const [selectedId, setSelectedId] = useState("el-1");
  const [history, setHistory] = useState([]);
  const [historyStep, setHistoryStep] = useState(-1);
  const [isAiRewriting, setIsAiRewriting] = useState(false);
  const [colorPalettesModal, setColorPalettesModal] = useState(false);
  const [suggestedPalettes, setSuggestedPalettes] = useState([]);

  const selectedElement = elements.find(el => el.id === selectedId) || elements[0];

  // Save state to undo history
  const pushHistory = (newElements) => {
    const updated = history.slice(0, historyStep + 1);
    updated.push(JSON.stringify(newElements));
    setHistory(updated);
    setHistoryStep(updated.length - 1);
  };

  const handleUndo = () => {
    if (historyStep > 0) {
      const prev = JSON.parse(history[historyStep - 1]);
      setElements(prev);
      setHistoryStep(historyStep - 1);
    }
  };

  const handleRedo = () => {
    if (historyStep < history.length - 1) {
      const next = JSON.parse(history[historyStep + 1]);
      setElements(next);
      setHistoryStep(historyStep + 1);
    }
  };

  // Add Element
  const addText = () => {
    const newEl = {
      id: `el-${Date.now()}`,
      type: "text",
      text: "New Sweet Crumbs Text",
      x: 60,
      y: 200,
      fontSize: 20,
      fontFamily: "Inter",
      color: "#FFFFFF",
      bgColor: "rgba(0,0,0,0.5)",
      align: "center",
      opacity: 1,
      width: 320
    };
    const updated = [...elements, newEl];
    setElements(updated);
    setSelectedId(newEl.id);
    pushHistory(updated);
  };

  const addShape = (shapeType) => {
    const newEl = {
      id: `el-${Date.now()}`,
      type: shapeType,
      x: 100,
      y: 150,
      width: 140,
      height: 80,
      color: "#F59E0B",
      opacity: 0.85
    };
    const updated = [...elements, newEl];
    setElements(updated);
    setSelectedId(newEl.id);
    pushHistory(updated);
  };

  const deleteSelected = () => {
    if (!selectedId) return;
    const updated = elements.filter(el => el.id !== selectedId);
    setElements(updated);
    setSelectedId(updated[0]?.id || null);
    pushHistory(updated);
    toast.info("Layer removed");
  };

  const updateSelectedProperty = (key, val) => {
    const updated = elements.map(el => {
      if (el.id === selectedId) {
        return { ...el, [key]: val };
      }
      return el;
    });
    setElements(updated);
  };

  // AI Headline Rewriter
  const handleAiRewrite = async () => {
    if (!selectedElement || selectedElement.type !== 'text') {
      toast.warning("Select a text layer first!");
      return;
    }
    setIsAiRewriting(true);
    try {
      const rewritten = await rewriteHeadline(selectedElement.text);
      updateSelectedProperty('text', rewritten);
      toast.success("AI Rewrote Headline!", "Refreshed with Puneri warmth and excitement.");
    } finally {
      setIsAiRewriting(false);
    }
  };

  // AI Colors
  const handleAiColors = async () => {
    const pals = await suggestColorPalettes();
    setSuggestedPalettes(pals);
    setColorPalettesModal(true);
  };

  const applyPalette = (pal) => {
    setBgColor(pal.bg);
    const updated = elements.map(el => {
      if (el.type === 'badge') return { ...el, bgColor: pal.primary, color: pal.text };
      if (el.type === 'text') return { ...el, color: pal.text, bgColor: 'rgba(0,0,0,0.65)' };
      return el;
    });
    setElements(updated);
    setColorPalettesModal(false);
    toast.success(`Applied ${pal.name} Palette`);
  };

  // Export PNG/JPG using native HTML5 Canvas drawing
  const renderCanvasDataUrl = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 540;
    canvas.height = 540;
    const ctx = canvas.getContext('2d');

    // Background color
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, 540, 540);

    // Draw background image
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = bgImage;

    return new Promise((resolve) => {
      img.onload = () => {
        ctx.drawImage(img, 0, 0, 540, 540);

        // Draw elements
        elements.forEach(el => {
          ctx.save();
          ctx.globalAlpha = el.opacity ?? 1;

          if (el.type === 'text' || el.type === 'badge') {
            if (el.bgColor) {
              ctx.fillStyle = el.bgColor;
              ctx.roundRect ? ctx.roundRect(el.x - 10, el.y - 10, el.width + 20, el.fontSize * 2 + 10, 8) : ctx.fillRect(el.x - 10, el.y - 10, el.width + 20, el.fontSize * 2 + 10);
              ctx.fill();
            }

            ctx.fillStyle = el.color;
            ctx.font = `bold ${el.fontSize}px Inter, sans-serif`;
            ctx.textAlign = el.align === 'center' ? 'center' : el.align === 'right' ? 'right' : 'left';
            const drawX = el.align === 'center' ? el.x + el.width / 2 : el.x;
            ctx.fillText(el.text, drawX, el.y + el.fontSize);
          } else if (el.type === 'rect') {
            ctx.fillStyle = el.color;
            ctx.fillRect(el.x, el.y, el.width, el.height);
          } else if (el.type === 'circle') {
            ctx.fillStyle = el.color;
            ctx.beginPath();
            ctx.arc(el.x + el.width / 2, el.y + el.height / 2, el.width / 2, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.restore();
        });

        resolve(canvas.toDataURL('image/png'));
      };
      img.onerror = () => {
        // Fallback without waiting for cross-origin image
        resolve(canvas.toDataURL('image/png'));
      };
    });
  };

  const handleExport = async (format = 'png') => {
    const dataUrl = await renderCanvasDataUrl();
    const link = document.createElement('a');
    link.download = `marketmate_bakery_poster.${format}`;
    link.href = dataUrl;
    link.click();
    toast.success(`Exported as ${format.toUpperCase()}`, "High-res graphic downloaded.");
  };

  const handleSaveToLibrary = async () => {
    savePosterToLibrary({
      title: elements[0]?.text || "Custom Poster",
      category: "Custom Editor",
      ratio: "1:1",
      dimensions: "1080x1080",
      imageUrl: bgImage,
      headline: elements[0]?.text || "Sweet Crumbs Special",
      subtext: elements[1]?.text || "Pune Bakery Special",
      bgColor,
      accentColor: "#F59E0B"
    });
    toast.success("Saved to Library", "Your custom canvas poster is stored!");
  };

  const handleSchedulePost = () => {
    navigate(`/calendar?schedule=1&img=${encodeURIComponent(bgImage)}&caption=${encodeURIComponent(elements[0]?.text || '')}`);
  };

  return (
    <div className="space-y-4 max-w-7xl mx-auto">
      {/* Top Toolbar */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-4 border border-slate-100 dark:border-slate-800 shadow-soft flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 flex-wrap">
          <Button variant="secondary" size="xs" onClick={addText} leftIcon={Type}>
            + Text
          </Button>
          <Button variant="secondary" size="xs" onClick={() => addShape('rect')} leftIcon={Square}>
            Rectangle
          </Button>
          <Button variant="secondary" size="xs" onClick={() => addShape('circle')} leftIcon={Circle}>
            Circle Seal
          </Button>
          <label className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-xl bg-warm-100 hover:bg-warm-200 dark:bg-slate-800 dark:hover:bg-slate-700 cursor-pointer text-slate-700 dark:text-slate-300">
            <Upload className="w-3.5 h-3.5" />
            Background
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.[0]) {
                  const url = URL.createObjectURL(e.target.files[0]);
                  setBgImage(url);
                  toast.info("Background photo updated!");
                }
              }}
            />
          </label>

          <div className="h-5 w-px bg-slate-200 dark:bg-slate-700 mx-1 hidden sm:block" />

          {/* Undo / Redo */}
          <button
            onClick={handleUndo}
            disabled={historyStep <= 0}
            className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40"
            title="Undo"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            onClick={handleRedo}
            disabled={historyStep >= history.length - 1}
            className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40"
            title="Redo"
          >
            <Redo2 className="w-4 h-4" />
          </button>
        </div>

        {/* AI Quick Enhancers & Actions */}
        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant="peach"
            size="xs"
            onClick={handleAiRewrite}
            isLoading={isAiRewriting}
            leftIcon={Sparkles}
          >
            AI Rewrite Headline
          </Button>
          <Button
            variant="secondary"
            size="xs"
            onClick={handleAiColors}
            leftIcon={Palette}
          >
            Suggest Colors
          </Button>

          <div className="h-5 w-px bg-slate-200 dark:bg-slate-700 mx-1 hidden sm:block" />

          <Button variant="outline" size="xs" onClick={() => handleExport('png')} leftIcon={Download}>
            Export PNG
          </Button>
          <Button variant="outline" size="xs" onClick={handleSaveToLibrary} leftIcon={Bookmark}>
            Save
          </Button>
          <Button variant="primary" size="xs" onClick={handleSchedulePost} leftIcon={Calendar}>
            Schedule Post
          </Button>
        </div>
      </div>

      {/* Main Studio: Canvas Center + Right Inspector Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Canvas Workspace Center */}
        <div className="lg:col-span-8 bg-warm-100/60 dark:bg-slate-900/60 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 flex flex-col items-center justify-center min-h-[560px] overflow-hidden">
          <div className="relative w-[340px] sm:w-[460px] md:w-[500px] aspect-square rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800 select-none">
            {/* Background image & overlay */}
            <img
              src={bgImage}
              alt="Poster BG"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
            <div
              className="absolute inset-0 transition-colors pointer-events-none"
              style={{ backgroundColor: bgColor, opacity: 0.15 }}
            />

            {/* Canvas Draggable Elements */}
            {elements.map((el) => {
              const isSelected = el.id === selectedId;

              if (el.type === 'text' || el.type === 'badge') {
                return (
                  <div
                    key={el.id}
                    onClick={() => setSelectedId(el.id)}
                    style={{
                      left: `${(el.x / 540) * 100}%`,
                      top: `${(el.y / 540) * 100}%`,
                      fontSize: `${el.fontSize}px`,
                      color: el.color,
                      backgroundColor: el.bgColor || 'transparent',
                      textAlign: el.align,
                      opacity: el.opacity,
                      width: `${(el.width / 540) * 100}%`,
                    }}
                    className={`absolute p-2 rounded-xl cursor-move transition-shadow font-bold ${
                      isSelected
                        ? "ring-2 ring-brand-500 shadow-glow"
                        : "hover:ring-1 hover:ring-white/60"
                    }`}
                  >
                    {el.text}
                  </div>
                );
              }

              if (el.type === 'rect') {
                return (
                  <div
                    key={el.id}
                    onClick={() => setSelectedId(el.id)}
                    style={{
                      left: `${(el.x / 540) * 100}%`,
                      top: `${(el.y / 540) * 100}%`,
                      width: `${(el.width / 540) * 100}%`,
                      height: `${(el.height / 540) * 100}%`,
                      backgroundColor: el.color,
                      opacity: el.opacity,
                    }}
                    className={`absolute rounded-xl cursor-move ${
                      isSelected ? "ring-2 ring-brand-500 shadow-glow" : ""
                    }`}
                  />
                );
              }

              if (el.type === 'circle') {
                return (
                  <div
                    key={el.id}
                    onClick={() => setSelectedId(el.id)}
                    style={{
                      left: `${(el.x / 540) * 100}%`,
                      top: `${(el.y / 540) * 100}%`,
                      width: `${(el.width / 540) * 100}%`,
                      height: `${(el.width / 540) * 100}%`,
                      backgroundColor: el.color,
                      opacity: el.opacity,
                    }}
                    className={`absolute rounded-full cursor-move ${
                      isSelected ? "ring-2 ring-brand-500 shadow-glow" : ""
                    }`}
                  />
                );
              }

              return null;
            })}
          </div>

          <div className="mt-4 text-xs text-slate-400 flex items-center gap-3">
            <span>Tip: Click any layer to edit or drag</span>
            <span>•</span>
            <span>1080 x 1080 px Square</span>
          </div>
        </div>

        {/* Right Property Inspector & Layers Panel */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-800 shadow-soft space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                Layer Properties
              </h4>
              {selectedElement && (
                <button
                  onClick={deleteSelected}
                  className="text-xs text-rose-500 hover:text-rose-600 flex items-center gap-1 font-medium"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              )}
            </div>

            {selectedElement ? (
              <div className="space-y-4 text-xs">
                {/* Text Content */}
                {(selectedElement.type === 'text' || selectedElement.type === 'badge') && (
                  <div className="space-y-1">
                    <label className="font-semibold uppercase text-slate-500 text-[10px]">Text Content</label>
                    <textarea
                      rows={2}
                      value={selectedElement.text}
                      onChange={(e) => updateSelectedProperty('text', e.target.value)}
                      className="w-full p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-warm-50 dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100"
                    />
                  </div>
                )}

                {/* Font Size Slider */}
                {(selectedElement.type === 'text' || selectedElement.type === 'badge') && (
                  <div className="space-y-1">
                    <div className="flex justify-between font-semibold uppercase text-slate-500 text-[10px]">
                      <span>Font Size</span>
                      <span className="text-brand-600 font-bold">{selectedElement.fontSize}px</span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={48}
                      value={selectedElement.fontSize}
                      onChange={(e) => updateSelectedProperty('fontSize', Number(e.target.value))}
                      className="w-full accent-brand-600"
                    />
                  </div>
                )}

                {/* Colors */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold uppercase text-slate-500 text-[10px] mb-1">Color</label>
                    <input
                      type="color"
                      value={selectedElement.color}
                      onChange={(e) => updateSelectedProperty('color', e.target.value)}
                      className="w-full h-8 rounded-lg cursor-pointer border border-slate-200 dark:border-slate-700 p-0.5 bg-transparent"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold uppercase text-slate-500 text-[10px] mb-1">Background Tint</label>
                    <input
                      type="color"
                      value={bgColor}
                      onChange={(e) => setBgColor(e.target.value)}
                      className="w-full h-8 rounded-lg cursor-pointer border border-slate-200 dark:border-slate-700 p-0.5 bg-transparent"
                    />
                  </div>
                </div>

                {/* Alignment */}
                {(selectedElement.type === 'text' || selectedElement.type === 'badge') && (
                  <div>
                    <label className="block font-semibold uppercase text-slate-500 text-[10px] mb-1">Alignment</label>
                    <div className="flex gap-2">
                      {['left', 'center', 'right'].map((align) => (
                        <button
                          key={align}
                          type="button"
                          onClick={() => updateSelectedProperty('align', align)}
                          className={`flex-1 py-1.5 rounded-lg border text-xs font-semibold capitalize transition ${
                            selectedElement.align === align
                              ? "bg-brand-50 border-brand-500 text-brand-600"
                              : "border-slate-200 dark:border-slate-700 text-slate-500"
                          }`}
                        >
                          {align}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Opacity */}
                <div className="space-y-1">
                  <div className="flex justify-between font-semibold uppercase text-slate-500 text-[10px]">
                    <span>Opacity</span>
                    <span>{Math.round((selectedElement.opacity ?? 1) * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min={0.1}
                    max={1}
                    step={0.05}
                    value={selectedElement.opacity ?? 1}
                    onChange={(e) => updateSelectedProperty('opacity', Number(e.target.value))}
                    className="w-full accent-brand-600"
                  />
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-400">Select a layer to adjust styling.</p>
            )}
          </div>

          {/* Layers List */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-800 shadow-soft space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              Layers Stack ({elements.length})
            </h4>

            <div className="space-y-1.5 max-h-48 overflow-y-auto">
              {elements.map((el, i) => (
                <div
                  key={el.id}
                  onClick={() => setSelectedId(el.id)}
                  className={`flex items-center justify-between p-2 rounded-xl text-xs cursor-pointer transition ${
                    el.id === selectedId
                      ? "bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 font-semibold border border-brand-200 dark:border-brand-800"
                      : "hover:bg-warm-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400"
                  }`}
                >
                  <span className="truncate max-w-[180px]">
                    {el.type === 'text' || el.type === 'badge' ? el.text : `${el.type} shape`}
                  </span>
                  <span className="text-[10px] text-slate-400 uppercase">Layer {i + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Suggested Color Palettes Modal */}
      {colorPalettesModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Palette className="w-4 h-4 text-peach-500" />
                AI Curated Festival Palettes
              </h3>
              <button onClick={() => setColorPalettesModal(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <p className="text-xs text-slate-500">Pick a color scheme tailored for bakery promotions:</p>

            <div className="space-y-2">
              {suggestedPalettes.map((pal, idx) => (
                <button
                  key={idx}
                  onClick={() => applyPalette(pal)}
                  className="w-full flex items-center justify-between p-3 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-peach-400 hover:bg-peach-50/50 dark:hover:bg-slate-800 transition text-left"
                >
                  <div>
                    <div className="text-xs font-bold text-slate-800 dark:text-slate-100">{pal.name}</div>
                    <div className="text-[10px] text-slate-400">1-click harmonize</div>
                  </div>
                  <div className="flex -space-x-1.5">
                    {[pal.bg, pal.primary, pal.accent, pal.text].map((c, i) => (
                      <span
                        key={i}
                        className="w-5 h-5 rounded-full border border-white dark:border-slate-900 shadow-sm"
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
