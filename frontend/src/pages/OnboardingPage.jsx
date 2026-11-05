import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/useAuthStore';
import { useAppStore } from '@/store/useAppStore';
import { toast } from '@/store/useToastStore';
import Button from '@/components/common/Button';
import {
  Store,
  Sparkles,
  Instagram,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Building2,
  Mic,
  ShieldCheck,
  Check,
  Loader2
} from 'lucide-react';

export default function OnboardingPage() {
  const navigate = useNavigate();
  const { completeOnboarding } = useAuthStore();
  const { business, updateBusinessSettings } = useAppStore();

  const [step, setStep] = useState(1);

  // Step 1: Business details
  const [bName, setBName] = useState(business.name);
  const [bCategory, setBCategory] = useState(business.category);
  const [bCity, setBCity] = useState("Pune");
  const [bLocality, setBLocality] = useState("Koregaon Park & FC Road");
  const [bPhone, setBPhone] = useState(business.phone);

  // Step 2: Brand voice
  const [tone, setTone] = useState("Warm, Artisanal, Celebratory, and Friendly");
  const [audience, setAudience] = useState("Pune foodies, festive gift buyers, families & tech professionals");
  const [language, setLanguage] = useState("Hinglish (English with cheerful Hindi/Marathi warmth)");
  const [keywords, setKeywords] = useState("Eggless, Sourdough, Pure Ghee Mawa, Koregaon Park, Diwali Hampers");

  // Step 3: Instagram Fake OAuth
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  const TONES = [
    "Warm & Artisanal",
    "Playful & Fun",
    "Festive & Celebratory",
    "Bold & Direct",
    "Sophisticated & Luxury"
  ];

  const handleConnectInstagram = () => {
    setIsConnecting(true);
    setTimeout(() => {
      setIsConnecting(false);
      setIsConnected(true);
      toast.success("Instagram Connected!", "Linked to @sweetcrumbs_pune with token valid for 60 days.");
    }, 1200);
  };

  const handleFinish = () => {
    updateBusinessSettings({
      name: bName,
      category: bCategory,
      location: `${bLocality}, ${bCity}`,
      phone: bPhone,
      brandVoice: {
        ...business.brandVoice,
        tone,
        targetAudience: audience,
        primaryLanguage: language,
        keywords: keywords.split(',').map(k => k.trim()),
      }
    });

    completeOnboarding();
    toast.success("All Set, Priya!", "Welcome to your MarketMate AI cockpit.");
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-warm-50 dark:bg-slate-950 flex flex-col justify-between p-4 md:p-8">
      {/* Top Header */}
      <div className="max-w-3xl w-full mx-auto flex items-center justify-between py-4">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-brand-600 flex items-center justify-center text-white shadow-soft">
            <Store className="w-5 h-5" />
          </div>
          <div>
            <span className="font-extrabold text-base text-slate-900 dark:text-white">MarketMate AI</span>
            <span className="text-xs text-slate-400 block">Fast Setup Wizard</span>
          </div>
        </div>

        {/* Stepper indicator */}
        <div className="flex items-center gap-2 text-xs font-semibold">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full border transition ${
                s === step
                  ? "bg-brand-600 text-white border-brand-600 shadow-sm"
                  : s < step
                  ? "bg-emerald-50 text-emerald-700 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300"
                  : "bg-white text-slate-400 border-slate-200 dark:bg-slate-900 dark:border-slate-800"
              }`}
            >
              {s < step ? <Check className="w-3 h-3 text-emerald-600" /> : <span>{s}</span>}
              <span className="hidden sm:inline">
                {s === 1 ? "Business" : s === 2 ? "Brand Voice" : "Instagram"}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Wizard Card */}
      <div className="max-w-2xl w-full mx-auto bg-white dark:bg-slate-900 rounded-3xl p-6 md:p-10 shadow-soft-lg border border-slate-100 dark:border-slate-800 my-auto animate-in fade-in">
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300 text-xs font-semibold mb-2">
                <Building2 className="w-3.5 h-3.5" /> Step 1: Tell us about your bakery
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Business Details</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                MarketMate AI uses this to localize your promotions for Pune neighborhoods.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Business Name</label>
                <input
                  type="text"
                  value={bName}
                  onChange={(e) => setBName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-warm-50 dark:bg-slate-800 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Category</label>
                <input
                  type="text"
                  value={bCategory}
                  onChange={(e) => setBCategory(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-warm-50 dark:bg-slate-800 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">City</label>
                <input
                  type="text"
                  value={bCity}
                  onChange={(e) => setBCity(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-warm-50 dark:bg-slate-800 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Localities / Branches</label>
                <input
                  type="text"
                  value={bLocality}
                  onChange={(e) => setBLocality(e.target.value)}
                  placeholder="e.g. Koregaon Park, FC Road, Kothrud"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-warm-50 dark:bg-slate-800 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Official WhatsApp / Order Phone</label>
                <input
                  type="text"
                  value={bPhone}
                  onChange={(e) => setBPhone(e.target.value)}
                  placeholder="+91 98230 45890"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-warm-50 dark:bg-slate-800 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <Button variant="primary" onClick={() => setStep(2)} rightIcon={ArrowRight}>
                Continue to Brand Voice
              </Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-peach-50 text-peach-700 dark:bg-peach-950 dark:text-peach-300 text-xs font-semibold mb-2">
                <Mic className="w-3.5 h-3.5" /> Step 2: Define your AI Tone
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Brand Voice & Personality</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Your AI captions and SMS will sound authentically handcrafted, never generic or robotic.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-2">Tone Preset</label>
                <div className="flex flex-wrap gap-2">
                  {TONES.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTone(t)}
                      className={`text-xs px-3.5 py-2 rounded-xl border font-medium transition ${
                        tone.includes(t)
                          ? "bg-brand-600 text-white border-brand-600 shadow-sm"
                          : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Target Audience</label>
                <input
                  type="text"
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-warm-50 dark:bg-slate-800 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Language Style</label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-warm-50 dark:bg-slate-800 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
                >
                  <option value="Hinglish (English with cheerful Hindi/Marathi warmth)">Hinglish (English + Hindi/Marathi warmth)</option>
                  <option value="Modern English (Polished & Artisanal)">Modern English (Polished & Artisanal)</option>
                  <option value="Pure Marathi (Local Heritage & Puneri Pride)">Pure Marathi (Local Heritage & Puneri Pride)</option>
                  <option value="Casual & Gen-Z (Trendy & Emoji Rich)">Casual & Gen-Z (Trendy & Emoji Rich)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Signature Keywords (comma separated)</label>
                <input
                  type="text"
                  value={keywords}
                  onChange={(e) => setKeywords(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-warm-50 dark:bg-slate-800 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={() => setStep(1)} leftIcon={ArrowLeft}>
                Back
              </Button>
              <Button variant="primary" onClick={() => setStep(3)} rightIcon={ArrowRight}>
                Next: Connect Instagram
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-pink-50 text-pink-700 dark:bg-pink-950 dark:text-pink-300 text-xs font-semibold mb-2">
                <Instagram className="w-3.5 h-3.5" /> Step 3: Social Integration
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Connect Instagram Account</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Grant read & scheduling permissions to enable AI analytics and 1-click publishing.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-warm-50 to-pink-50/30 dark:from-slate-800/50 dark:to-slate-900 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 via-pink-600 to-purple-600 flex items-center justify-center text-white shadow-soft">
                  <Instagram className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-bold text-base text-slate-900 dark:text-white">Instagram Professional Account</h4>
                  <p className="text-xs text-slate-500">Sync @sweetcrumbs_pune for reach & reel insights</p>
                </div>
              </div>

              <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Fetch 90 days follower velocity and top Reel performance</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Recommend optimal Pune posting windows (Saturday 7 PM)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Secure Meta Graph API Token (Simulated Sandbox)</span>
                </div>
              </div>

              <div className="pt-2">
                {isConnected ? (
                  <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=100&auto=format&fit=crop&q=80"
                        alt="Sweet Crumbs"
                        className="w-10 h-10 rounded-full object-cover ring-2 ring-emerald-500"
                      />
                      <div>
                        <div className="font-bold text-xs text-emerald-900 dark:text-emerald-100">@sweetcrumbs_pune</div>
                        <div className="text-[11px] text-emerald-700 dark:text-emerald-300">18,420 Followers • Connected</div>
                      </div>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-600 text-white">
                      Active
                    </span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handleConnectInstagram}
                    disabled={isConnecting}
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 text-white font-semibold text-sm shadow-md hover:opacity-95 transition"
                  >
                    {isConnecting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Simulating Meta OAuth Dialog...
                      </>
                    ) : (
                      <>
                        <Instagram className="w-4 h-4" />
                        Authorize with Instagram (Fake OAuth)
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={() => setStep(2)} leftIcon={ArrowLeft}>
                Back
              </Button>
              <Button
                variant="primary"
                onClick={handleFinish}
                rightIcon={Sparkles}
              >
                Launch MarketMate AI 🚀
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-slate-400 py-2">
        MarketMate AI • Automated Marketing Copilot for Pune Small Businesses
      </div>
    </div>
  );
}
