import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  Send,
  PieChart,
  Users,
  ShieldCheck,
  Zap,
  Globe2,
  FileSpreadsheet,
  CheckCircle2,
  ChevronRight,
  Sun,
  Moon,
  MessageSquare,
  TrendingUp,
  MapPin,
  Calendar,
  Layers,
  HelpCircle,
  ExternalLink
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

export default function LandingPage() {
  const navigate = useNavigate();
  const { theme, toggleTheme, business } = useAppStore();

  const [activeTab, setActiveTab] = useState('messaging');
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      q: 'What types of Excel customer files can I upload?',
      a: 'MarketMate supports standard .xlsx, .xls, and .csv files. The system automatically detects and maps column headers like Age, Gender, Area/City, Customer Name, Phone, and Total Spend, even if column names vary.'
    },
    {
      q: 'Is customer data kept private and secure?',
      a: 'Yes. Customer data uploaded via Excel and your contacts list are parsed and processed locally in your browser session. Your customer contact lists and phone numbers are never stored on third-party servers.'
    },
    {
      q: 'Which languages are supported for AI offer generation?',
      a: 'MarketMate currently supports 7 languages: English, Hindi, Marathi, Gujarati, Tamil, Telugu, and Bengali, with native script and Roman transliteration options, plus cultural and festive context (Diwali, Navratri, Eid, New Year).'
    },
    {
      q: 'How does WhatsApp message dispatch work?',
      a: 'MarketMate builds direct click-to-chat links formatted for WhatsApp Web and WhatsApp Desktop. Each recipient receives a pre-filled, personalized message including their name and specific offer variables.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFC] dark:bg-[#090A0F] text-zinc-900 dark:text-zinc-100 font-sans selection:bg-indigo-600 selection:text-white transition-colors duration-200">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-50 bg-[#FAFAFC]/90 dark:bg-[#090A0F]/90 backdrop-blur-md border-b border-zinc-200/80 dark:border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 flex items-center justify-center font-bold shadow-sm transition-transform group-hover:scale-105">
              <Sparkles className="w-4 h-4 text-indigo-400 dark:text-indigo-600" />
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-base tracking-tight text-zinc-900 dark:text-white">
                MarketMate<span className="text-indigo-600 dark:text-indigo-400"> AI</span>
              </span>
              <span className="hidden sm:inline-flex text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200/60 dark:border-zinc-700/60">
                v1.4
              </span>
            </div>
          </Link>

          {/* Nav links (Desktop) */}
          <div className="hidden md:flex items-center gap-7 text-xs font-medium text-zinc-600 dark:text-zinc-400">
            <a href="#features" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
              Platform Features
            </a>
            <a href="#segmentation" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
              Demographics Engine
            </a>
            <a href="#how-it-works" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
              Workflow
            </a>
            <a href="#faq" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
              FAQ
            </a>
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
              aria-label="Toggle color theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <Link
              to="/bulk-messaging"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100 transition shadow-sm"
            >
              <span>Launch App</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 md:pt-24 md:pb-28 overflow-hidden">
        {/* Subtle background ambient lighting */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-indigo-500/5 dark:bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 border border-zinc-200/80 dark:border-zinc-700/60 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>AI Marketing Co-Pilot & Customer Demographics Intelligence</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-950 dark:text-white leading-[1.12]">
            High-converting promotional campaigns.<br className="hidden sm:inline" />
            <span className="text-zinc-400 dark:text-zinc-500 font-normal"> Driven by real customer data.</span>
          </h1>

          {/* Subtitle */}
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed font-normal">
            Upload your customer Excel sheet, uncover demographic cohorts across <strong className="text-zinc-900 dark:text-zinc-200 font-medium">Age, Gender & Regional Areas</strong>, and dispatch personalized, multilingual WhatsApp & SMS offers in seconds.
          </p>

          {/* Action CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
            <Link
              to="/bulk-messaging"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-zinc-950 hover:bg-zinc-800 text-white dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100 shadow-sm transition"
            >
              <span>Start Bulk Messaging</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/segmentation"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800/80 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 shadow-xs transition"
            >
              <PieChart className="w-4 h-4 text-indigo-500" />
              <span>Explore Demographics Engine</span>
            </Link>
          </div>

          {/* Architecture Trust Highlights */}
          <div className="pt-8 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-zinc-500 dark:text-zinc-400">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>100% Client-Side Privacy</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe2 className="w-4 h-4 text-indigo-500" />
              <span>7 Indian Languages & Scripts</span>
            </div>
            <div className="flex items-center gap-2">
              <FileSpreadsheet className="w-4 h-4 text-teal-500" />
              <span>Excel (.xlsx, .csv) Instant Parse</span>
            </div>
          </div>
        </div>

        {/* Realistic Product Interface Mockup Showcase */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16">
          <div className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 shadow-card overflow-hidden">
            {/* Window Topbar */}
            <div className="h-11 px-4 bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200/80 dark:border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                <span className="w-3 h-3 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                <span className="w-3 h-3 rounded-full bg-zinc-300 dark:bg-zinc-700" />
              </div>

              {/* Tabs */}
              <div className="flex items-center gap-1 p-0.5 rounded-lg bg-zinc-200/60 dark:bg-zinc-800 text-xs font-medium">
                <button
                  onClick={() => setActiveTab('messaging')}
                  className={`px-3 py-1 rounded-md transition ${
                    activeTab === 'messaging'
                      ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white shadow-xs'
                      : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300'
                  }`}
                >
                  Bulk Messaging Studio
                </button>
                <button
                  onClick={() => setActiveTab('segmentation')}
                  className={`px-3 py-1 rounded-md transition ${
                    activeTab === 'segmentation'
                      ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white shadow-xs'
                      : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300'
                  }`}
                >
                  Customer Demographics
                </button>
              </div>

              <div className="text-[11px] font-mono text-zinc-400 hidden sm:block">
                app.marketmate.ai
              </div>
            </div>

            {/* Mockup Body Content */}
            <div className="p-6 md:p-8">
              {activeTab === 'messaging' ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Left Column: Form Controls */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="space-y-1">
                      <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                        Campaign Prompt & Parameters
                      </div>
                      <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 text-xs text-zinc-700 dark:text-zinc-200 font-mono">
                        "Festive Diwali Flash Sale: Flat 30% off on all gift boxes & hampers this weekend. Use promo code DIWALI30."
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                        <span className="text-[10px] text-zinc-400 block font-medium">Channel</span>
                        <span className="font-semibold text-zinc-800 dark:text-zinc-100 flex items-center gap-1 mt-0.5">
                          <MessageSquare className="w-3 h-3 text-emerald-500" /> WhatsApp
                        </span>
                      </div>
                      <div className="p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                        <span className="text-[10px] text-zinc-400 block font-medium">Language</span>
                        <span className="font-semibold text-zinc-800 dark:text-zinc-100 mt-0.5 block">
                          English & Hindi
                        </span>
                      </div>
                      <div className="p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                        <span className="text-[10px] text-zinc-400 block font-medium">Tone</span>
                        <span className="font-semibold text-zinc-800 dark:text-zinc-100 mt-0.5 block">
                          Festive & Warm
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-2">
                      <Link
                        to="/bulk-messaging"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white shadow-xs hover:bg-indigo-700 transition"
                      >
                        <Zap className="w-3.5 h-3.5" />
                        Generate AI Copy
                      </Link>
                      <span className="text-xs text-zinc-400">Powered by Mistral LLM</span>
                    </div>
                  </div>

                  {/* Right Column: Realistic WhatsApp Phone Bubble */}
                  <div className="lg:col-span-5 bg-zinc-100 dark:bg-zinc-800/60 rounded-xl p-4 border border-zinc-200/80 dark:border-zinc-700/60">
                    <div className="text-[11px] font-semibold text-zinc-400 mb-2 flex items-center justify-between">
                      <span>WhatsApp Preview</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold">● Active</span>
                    </div>
                    <div className="bg-[#EFEAE2] dark:bg-zinc-950 p-4 rounded-xl border border-zinc-300 dark:border-zinc-800 text-xs text-zinc-900 dark:text-zinc-100 space-y-2 font-sans shadow-xs">
                      <div className="font-bold text-emerald-700 dark:text-emerald-400">
                        ✨ Shubh Diwali from MarketMate Bakery! 🪔
                      </div>
                      <p className="leading-relaxed">
                        Namaste <strong>Aarav</strong>! Make your celebrations extra sweet with our signature festive hampers.
                      </p>
                      <div className="p-2 bg-white/80 dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 text-[11px] font-mono">
                        PROMO CODE: <strong>DIWALI30</strong> (Flat 30% Off)
                      </div>
                      <div className="text-[10px] text-zinc-400 text-right">10:45 AM ✓✓</div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Demographics Card 1 */}
                  <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/40">
                    <div className="text-[11px] font-medium text-zinc-400 uppercase tracking-wider">
                      Core Age Bracket
                    </div>
                    <div className="text-2xl font-bold text-zinc-900 dark:text-white mt-1">
                      25 - 34 yrs
                    </div>
                    <div className="text-xs text-indigo-600 dark:text-indigo-400 font-medium mt-1">
                      44% of customer base
                    </div>
                  </div>

                  {/* Demographics Card 2 */}
                  <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/40">
                    <div className="text-[11px] font-medium text-zinc-400 uppercase tracking-wider">
                      Gender Ratio
                    </div>
                    <div className="text-2xl font-bold text-zinc-900 dark:text-white mt-1">
                      52% Female / 45% Male
                    </div>
                    <div className="text-xs text-rose-600 dark:text-rose-400 font-medium mt-1">
                      ₹24,500 avg cart size
                    </div>
                  </div>

                  {/* Demographics Card 3 */}
                  <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/40">
                    <div className="text-[11px] font-medium text-zinc-400 uppercase tracking-wider">
                      Top Geographic Area
                    </div>
                    <div className="text-2xl font-bold text-zinc-900 dark:text-white mt-1">
                      Pune - Kothrud
                    </div>
                    <div className="text-xs text-teal-600 dark:text-teal-400 font-medium mt-1">
                      Highest buyer density
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Bento Section */}
      <section id="features" className="py-20 border-t border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
              Core Capabilities
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Everything required to run targeted marketing campaigns
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Built specifically for modern retailers, local merchants, and e-commerce stores wanting enterprise-level targeting without the complexity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Bento Card 1 */}
            <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[#FAFAFC] dark:bg-zinc-900 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-base text-zinc-900 dark:text-white">
                  Generative Offer Copywriter
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  Generate promotional copy with custom discount variables, seasonal festival hooks (Diwali, Holi, Eid, Christmas), and adjustable tone parameters.
                </p>
              </div>
              <div className="pt-5 mt-4 border-t border-zinc-200/60 dark:border-zinc-800 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                <Link to="/bulk-messaging" className="inline-flex items-center gap-1 hover:underline">
                  Launch Studio <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Bento Card 2 */}
            <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[#FAFAFC] dark:bg-zinc-900 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                  <PieChart className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-base text-zinc-900 dark:text-white">
                  Excel Demographics Segmentation
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  Drop your customer Excel or CSV spreadsheet to instantly map age brackets, gender distribution, and geographic areas with Recharts analytics.
                </p>
              </div>
              <div className="pt-5 mt-4 border-t border-zinc-200/60 dark:border-zinc-800 text-xs font-medium text-teal-600 dark:text-teal-400">
                <Link to="/segmentation" className="inline-flex items-center gap-1 hover:underline">
                  View Segmentation <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Bento Card 3 */}
            <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[#FAFAFC] dark:bg-zinc-900 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <Send className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-base text-zinc-900 dark:text-white">
                  WhatsApp & SMS Direct Dispatch
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  Dispatch offers in bulk with automated customer name variables (`&#123;&#123;name&#125;&#125;`) directly into WhatsApp Web and standard phone SMS clients.
                </p>
              </div>
              <div className="pt-5 mt-4 border-t border-zinc-200/60 dark:border-zinc-800 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                <Link to="/create-campaign" className="inline-flex items-center gap-1 hover:underline">
                  Create Campaign <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-20 border-t border-zinc-200/80 dark:border-zinc-800/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-2">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
              Workflow
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Launch targeted offers in three simple steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-3">
              <span className="text-xs font-mono font-bold text-zinc-400">01</span>
              <h3 className="font-bold text-base text-zinc-900 dark:text-white">
                Upload Customer Dataset
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Import customer lists using our formatted Excel template or your existing CSV records. All parsing occurs securely in your browser.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-3">
              <span className="text-xs font-mono font-bold text-zinc-400">02</span>
              <h3 className="font-bold text-base text-zinc-900 dark:text-white">
                Filter by Demographics
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Analyze your audience by Age bracket, Gender split, or City/Area. Select specific customer cohorts with 1 click.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-3">
              <span className="text-xs font-mono font-bold text-zinc-400">03</span>
              <h3 className="font-bold text-base text-zinc-900 dark:text-white">
                Generate & Dispatch
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Let Mistral AI write customized promotional copy in English or regional languages, then dispatch directly to customer devices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 border-t border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
              Questions & Answers
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-y border-zinc-200 dark:border-zinc-800">
            {faqs.map((faq, i) => (
              <div key={i} className="py-4">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between text-left text-sm font-semibold text-zinc-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                >
                  <span>{faq.q}</span>
                  <span className="text-zinc-400 text-lg leading-none ml-4">
                    {openFaq === i ? '−' : '+'}
                  </span>
                </button>
                {openFaq === i && (
                  <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed pr-6">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-20 border-t border-zinc-200/80 dark:border-zinc-800/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Ready to enhance your promotional campaigns?
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
            Experience generative marketing copy and Excel customer segmentation designed for modern businesses.
          </p>
          <div className="pt-2">
            <Link
              to="/bulk-messaging"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-zinc-950 hover:bg-zinc-800 text-white dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100 shadow-sm transition"
            >
              <span>Open MarketMate Studio</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200/80 dark:border-zinc-800/80 py-8 text-xs text-zinc-500 dark:text-zinc-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 flex items-center justify-center text-xs font-bold">
              M
            </div>
            <span className="font-semibold text-zinc-800 dark:text-zinc-200">
              MarketMate AI
            </span>
            <span>• Promotional Marketing Platform</span>
          </div>

          <div className="flex items-center gap-6">
            <Link to="/bulk-messaging" className="hover:text-zinc-900 dark:hover:text-white">
              Bulk Messaging
            </Link>
            <Link to="/segmentation" className="hover:text-zinc-900 dark:hover:text-white">
              Customer Segmentation
            </Link>
            <Link to="/contacts" className="hover:text-zinc-900 dark:hover:text-white">
              Contacts CRM
            </Link>
            <Link to="/settings" className="hover:text-zinc-900 dark:hover:text-white">
              Settings
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
