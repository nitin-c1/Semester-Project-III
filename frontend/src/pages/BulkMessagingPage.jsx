import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Send,
  Users,
  CheckCircle2,
  AlertCircle,
  Copy,
  MessageSquare,
  Eye,
  PlusCircle,
  Check,
  Phone,
  Mail,
  Loader2,
  Languages,
  Calendar,
  Flame,
  Volume2,
  Wand2,
  Megaphone,
  ArrowRight
} from 'lucide-react';
import { generateOfferMessage } from '@/services/aiService';
import { getContacts, addContact, loadSampleContacts } from '@/services/contactService';
import { createCampaign, getWhatsAppUrl } from '@/services/campaignService';
import { sendBulkEmails } from '@/services/emailService';
import { toast } from '@/store/useToastStore';
import { useAppStore } from '@/store/useAppStore';

const LANGUAGE_OPTIONS = [
  { id: 'English', label: 'English', sub: 'Global' },
  { id: 'Hindi', label: 'Hindi', sub: 'हिंदी' },
  { id: 'Marathi', label: 'Marathi', sub: 'मराठी' },
  { id: 'Gujarati', label: 'Gujarati', sub: 'ગુજરાતી' },
  { id: 'Tamil', label: 'Tamil', sub: 'தமிழ்' },
  { id: 'Telugu', label: 'Telugu', sub: 'తెలుగు' },
  { id: 'Bengali', label: 'Bengali', sub: 'বাংলা' }
];

const FESTIVAL_OPTIONS = [
  { id: 'None', label: 'General Promo', icon: '🏷️', desc: 'Everyday offers' },
  { id: 'Diwali', label: 'Diwali', icon: '🪔', desc: 'Festival of Lights' },
  { id: 'Navratri', label: 'Navratri / Dussehra', icon: '✨', desc: 'Festive Season' },
  { id: 'Ganesh Chaturthi', label: 'Ganesh Chaturthi', icon: '🌺', desc: 'Festive Auspicious' },
  { id: 'Holi', label: 'Holi', icon: '🎨', desc: 'Festival of Colors' },
  { id: 'Eid', label: 'Eid ul-Fitr', icon: '🌙', desc: 'Celebratory Festive' },
  { id: 'Christmas & New Year', label: 'Christmas & New Year', icon: '❄️', desc: 'Holiday Shopping' }
];

const TONE_OPTIONS = [
  { id: 'Friendly & Warm', label: 'Friendly & Warm', desc: 'Welcoming & personal' },
  { id: 'Premium & Luxury', label: 'Premium & Luxury', desc: 'Sophisticated & exclusive' },
  { id: 'Urgent & FOMO', label: 'Urgent & FOMO', desc: 'Limited-time countdown' },
  { id: 'Professional & Crisp', label: 'Professional & Crisp', desc: 'Direct, clear & polished' },
  { id: 'Celebratory & Festive', label: 'Celebratory & Festive', desc: 'Bursting with joyful spirit' }
];

const GENERAL_PROMPT_SUGGESTIONS = [
  {
    label: 'Weekend Flash Sale ⚡',
    prompt: 'Flash weekend sale! Flat 30% off on all items for Saturday and Sunday only. Use promo code WEEKEND30 at checkout or show this message in store.'
  },
  {
    label: 'Buy 1 Get 1 Free 🎉',
    prompt: 'Exclusive BOGO offer: Buy any item and get a second one completely free today only! Drop by our store or reply to this message to claim your voucher.'
  },
  {
    label: 'VIP Exclusive Perk 🌟',
    prompt: 'Special thank you for being a VIP customer! Enjoy an exclusive $15 gift card on your next visit with coupon code VIPTHANKYOU. Valid for 7 days.'
  }
];

const FESTIVE_PROMPTS = {
  Diwali: 'Diwali Dhamaka Offer: Flat 25% off on all festive gift hampers, sweets, and premium collections. Wishing you and your family immense prosperity! Use code DIWALI25.',
  Navratri: 'Navratri Garba Celebration: Flat 30% off on all ethnic & festive wear + Free VIP entry pass on purchases above $50. Show this message at store!',
  'Ganesh Chaturthi': 'Ganeshotsav Blessings Special: Get 20% off on modak hampers, decor items, and festive purchases with code BAPPA20. Home delivery available!',
  Holi: 'Holi Rang Barse Sale: Up to 40% off on organic herbal gulal, festive snacks, and hampers. Celebrate safely with code HOLI40!',
  Eid: 'Eid Mubarak Special: Special 25% discount on celebratory platters and luxury gift boxes with code EIDMUBARAK. Valid this week only!',
  'Christmas & New Year': 'Year-End Grand Clearance: Flat 35% off storewide to ring in Christmas & the New Year! Limited stock available with code NEWYEAR35.'
};

export default function BulkMessagingPage() {
  const navigate = useNavigate();
  const { business, setDraftCampaign } = useAppStore();

  // Campaign & Generator Configuration
  const [campaignTitle, setCampaignTitle] = useState('');
  const [prompt, setPrompt] = useState('');
  const [channel, setChannel] = useState('WhatsApp');
  const [language, setLanguage] = useState('English');
  const [scriptStyle, setScriptStyle] = useState('Native'); // 'Native' | 'Roman'
  const [festival, setFestival] = useState('None');
  const [tone, setTone] = useState('Friendly & Warm');

  // AI Generation state
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedMessage, setGeneratedMessage] = useState('');
  const [copied, setCopied] = useState(false);

  // Contacts & Recipient state
  const [allContacts, setAllContacts] = useState([]);
  const [selectedContactIds, setSelectedContactIds] = useState(new Set());
  const [searchContactQuery, setSearchContactQuery] = useState('');
  const [isLoadingContacts, setIsLoadingContacts] = useState(true);

  // Quick Add Contact Modal state
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [quickName, setQuickName] = useState('');
  const [quickPhone, setQuickPhone] = useState('');
  const [quickEmail, setQuickEmail] = useState('');

  // Bulk Dispatch state
  const [isSending, setIsSending] = useState(false);
  const [sendProgress, setSendProgress] = useState(0);
  const [sentResults, setSentResults] = useState(null);

  // Load contacts on mount
  useEffect(() => {
    loadContactsList();
  }, []);

  async function loadContactsList() {
    setIsLoadingContacts(true);
    try {
      const list = await getContacts();
      setAllContacts(list);
      // Auto-select all contacts if any exist
      setSelectedContactIds(new Set(list.map((c) => c.id)));
    } finally {
      setIsLoadingContacts(false);
    }
  }

  // Handle Festival Selection and offer quick prompt suggestion
  const handleSelectFestival = (festId) => {
    setFestival(festId);
    if (festId !== 'None') {
      if (!campaignTitle.trim()) {
        setCampaignTitle(`${festId} Festive Offer Campaign`);
      }
      if (FESTIVE_PROMPTS[festId] && !prompt.trim()) {
        setPrompt(FESTIVE_PROMPTS[festId]);
      }
    }
  };

  // Generate Message using Backend API
  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error('Offer Details Needed', 'Please describe your offer prompt before generating.');
      return;
    }

    setIsGenerating(true);
    setSentResults(null);

    try {
      const result = await generateOfferMessage({
        prompt: prompt.trim(),
        tone,
        channel,
        businessName: business.name || 'Our Store',
        language,
        scriptStyle,
        festival
      });

      setGeneratedMessage(result);
      toast.success('Offer Message Generated!', 'Review and customize the message below before sending.');
      return result;
    } catch (err) {
      toast.error('Generation Failed', err.message);
      return null;
    } finally {
      setIsGenerating(false);
    }
  };

  // Bridge: Use Message for Campaign (generate if needed & navigate to Create Campaign)
  const handleUseMessageForCampaign = async () => {
    let msg = generatedMessage;

    if (!msg || !msg.trim()) {
      if (!prompt.trim()) {
        toast.error('Offer Details Needed', 'Please provide offer details or generate a message first.');
        return;
      }

      setIsGenerating(true);
      try {
        msg = await generateOfferMessage({
          prompt: prompt.trim(),
          tone,
          channel,
          businessName: business.name || 'Our Store',
          language,
          scriptStyle,
          festival
        });
        setGeneratedMessage(msg);
      } catch (err) {
        toast.error('Generation Failed', err.message);
        setIsGenerating(false);
        return;
      } finally {
        setIsGenerating(false);
      }
    }

    // Save message and campaign config in store
    setDraftCampaign({
      message: msg,
      prompt: prompt.trim(),
      language,
      scriptStyle,
      festival,
      tone,
      channel,
      campaignTitle: campaignTitle.trim() || `${festival !== 'None' ? festival : 'Special Offer'} Campaign`
    });

    toast.success('Campaign Message Loaded!', 'Now select customer audience and choose schedule date.');
    navigate('/create-campaign');
  };

  // Transliteration badge helper
  const getTransliterationHint = () => {
    if (language === 'English') return 'Standard English Script';
    if (scriptStyle === 'Native') {
      if (language === 'Hindi' || language === 'Marathi') return 'Devanagari script (e.g., नमस्ते / नमस्कार)';
      if (language === 'Gujarati') return 'Gujarati script (e.g., નમસ્તે)';
      return `${language} native script`;
    }
    if (language === 'Hindi') return 'Hinglish (e.g., "Namaste {{name}}! Diwali offers aa gaye...")';
    if (language === 'Marathi') return 'Minglish (e.g., "Namaskar {{name}}! Diwali chya hardik shubheccha...")';
    if (language === 'Gujarati') return 'Gujlish (e.g., "Namaste {{name}}! Diwali ni hardik shubhechha...")';
    return `Roman / English letters transliteration`;
  };

  // Toggle selection for all filtered contacts
  const handleToggleSelectAll = () => {
    const filtered = filteredContacts;
    const allFilteredSelected = filtered.every((c) => selectedContactIds.has(c.id));

    const next = new Set(selectedContactIds);
    if (allFilteredSelected) {
      filtered.forEach((c) => next.delete(c.id));
    } else {
      filtered.forEach((c) => next.add(c.id));
    }
    setSelectedContactIds(next);
  };

  const handleToggleContact = (id) => {
    const next = new Set(selectedContactIds);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    setSelectedContactIds(next);
  };

  // Insert {{name}} personalization tag into text
  const handleInsertNameTag = () => {
    setGeneratedMessage((prev) => `${prev} {{name}}`);
  };

  // Copy message to clipboard
  const handleCopyMessage = () => {
    if (!generatedMessage) return;
    navigator.clipboard.writeText(generatedMessage);
    setCopied(true);
    toast.info('Copied!', 'Message copied to clipboard.');
    setTimeout(() => setCopied(false), 2000);
  };

  // Quick Add Contact
  const handleQuickAdd = async (e) => {
    e.preventDefault();
    if (!quickName.trim()) {
      toast.error('Name required', 'Please provide a customer name.');
      return;
    }
    if (!quickPhone.trim() && !quickEmail.trim()) {
      toast.error('Contact details required', 'Please provide a phone number or email.');
      return;
    }

    const created = await addContact({
      name: quickName.trim(),
      phone: quickPhone.trim(),
      email: quickEmail.trim(),
      tag: 'Direct Added'
    });

    setAllContacts((prev) => [created, ...prev]);
    setSelectedContactIds((prev) => new Set([...prev, created.id]));
    setQuickName('');
    setQuickPhone('');
    setQuickEmail('');
    setIsQuickAddOpen(false);
    toast.success('Contact Added', `${created.name} was added to your list.`);
  };

  // Load sample test contacts helper
  const handleLoadSampleContacts = () => {
    const samples = loadSampleContacts();
    setAllContacts(samples);
    setSelectedContactIds(new Set(samples.map((c) => c.id)));
    toast.info('Sample Contacts Loaded', '3 sample contacts loaded for testing.');
  };

  // Bulk Dispatch action
  const handleSendBulk = async () => {
    if (!generatedMessage.trim()) {
      toast.error('Message Empty', 'Please generate or write an offer message first.');
      return;
    }

    const recipientContacts = allContacts.filter((c) => selectedContactIds.has(c.id));

    if (recipientContacts.length === 0) {
      toast.error('No Recipients Selected', 'Please select at least one customer from your contact list.');
      return;
    }

    setIsSending(true);
    setSendProgress(0);

    const total = recipientContacts.length;

    for (let i = 1; i <= total; i++) {
      await new Promise((res) => setTimeout(res, Math.min(300, 1500 / total)));
      setSendProgress(Math.round((i / total) * 100));
    }

    const preparedRecipients = recipientContacts.map((c) => {
      const personalized = generatedMessage.replace(/{{name}}/g, c.name || 'Valued Customer');
      return {
        id: c.id,
        name: c.name,
        phone: c.phone,
        email: c.email?.trim() || 'tsgnitin3@gmail.com',
        personalizedMessage: personalized,
        status: 'Delivered',
        whatsAppUrl: getWhatsAppUrl(c.phone, personalized),
        deliveredAt: new Date().toLocaleTimeString()
      };
    });

    if (channel === 'Email') {
      const emailRecipients = recipientContacts.map((c) => ({
        ...c,
        email: c.email?.trim() || 'tsgnitin3@gmail.com'
      }));

      try {
        const emailRes = await sendBulkEmails({
          recipients: emailRecipients,
          subject: campaignTitle.trim() || prompt.slice(0, 40) || 'Special Promotional Offer',
          message: generatedMessage,
          businessName: business?.name || 'MarketMate'
        });
        toast.success(
          'Emails Dispatched via Nodemailer!',
          `Sent: ${emailRes.sent || 0}, Failed: ${emailRes.failed || 0}`
        );
      } catch (emailErr) {
        toast.warning(
          'Email Service Note',
          emailErr.message || 'Configure EMAIL_USER and EMAIL_PASS in your .env file to send live emails.'
        );
      }
    }

    const savedCampaign = await createCampaign({
      title: campaignTitle.trim() || prompt.slice(0, 40) || 'Promotional Offer',
      prompt: prompt,
      message: generatedMessage,
      channel: channel,
      recipients: preparedRecipients
    });

    setSentResults({
      campaignId: savedCampaign.id,
      totalSent: preparedRecipients.length,
      channel: channel,
      recipients: preparedRecipients
    });

    setIsSending(false);
    toast.success(
      'Bulk Campaign Dispatched!',
      `Successfully dispatched ${preparedRecipients.length} personalized messages via ${channel}.`
    );
  };

  // Filter contacts by search query
  const filteredContacts = allContacts.filter((c) => {
    if (!searchContactQuery) return true;
    const q = searchContactQuery.toLowerCase();
    return (
      c.name?.toLowerCase().includes(q) ||
      c.phone?.toLowerCase().includes(q) ||
      c.email?.toLowerCase().includes(q) ||
      c.tag?.toLowerCase().includes(q)
    );
  });

  const sampleCustomer = allContacts.find((c) => selectedContactIds.has(c.id)) || allContacts[0] || {
    name: 'Alex Johnson',
    phone: '+1 555-0199'
  };

  const previewText = generatedMessage
    ? generatedMessage.replace(/{{name}}/g, sampleCustomer.name)
    : `Hi ${sampleCustomer.name}! 🌟 Generate an offer above to see your live preview here.`;

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-200/80 dark:border-zinc-800">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[11px] font-semibold uppercase tracking-wider mb-2 border border-indigo-500/20">
            <Sparkles className="w-3.5 h-3.5" /> Bulk Dispatch Engine
          </div>
          <h1 className="text-xl md:text-2xl font-semibold text-zinc-900 dark:text-white tracking-tight">
            Multi-Channel Bulk Messaging
          </h1>
          <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            Generate promotional messages with AI in English, Hindi, Marathi, Gujarati & more, preview personalization, and send directly to customer lists.
          </p>
        </div>
      </div>

      {/* STEP 1: Campaign Configuration & AI Prompt Input */}
      <section className="bg-white dark:bg-[#111319] border border-zinc-200/80 dark:border-zinc-800/80 rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800/80 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-semibold text-xs border border-indigo-500/20">
              1
            </div>
            <div>
              <h2 className="text-base font-semibold text-zinc-900 dark:text-white">
                Describe Your Promotional Message
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Choose language, script, festival theme, tone, and enter offer prompt details
              </p>
            </div>
          </div>

          {/* Channel selector badge */}
          <div className="flex items-center gap-1 p-1 bg-zinc-100 dark:bg-zinc-800 rounded-xl self-start sm:self-auto">
            {['WhatsApp', 'SMS', 'Email'].map((ch) => (
              <button
                key={ch}
                onClick={() => setChannel(ch)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                  channel === ch
                    ? 'bg-white dark:bg-zinc-700 text-indigo-600 dark:text-indigo-300 shadow-sm'
                    : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
                }`}
              >
                {ch}
              </button>
            ))}
          </div>
        </div>

        {/* Campaign Name Field */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 block">
            Campaign Name:
          </label>
          <input
            type="text"
            value={campaignTitle}
            onChange={(e) => setCampaignTitle(e.target.value)}
            placeholder="E.g. Diwali Dhamaka 2026 Special Offer, Weekend BOGO 30% Off..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50 text-zinc-900 dark:text-white placeholder:text-zinc-400 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 transition"
          />
        </div>

        {/* SECTION 1: Language & Script Transliteration */}
        <div className="space-y-3.5 p-4 rounded-xl bg-zinc-50/70 dark:bg-zinc-900/40 border border-zinc-200/70 dark:border-zinc-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Languages className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <label className="text-[11px] font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
                Target Language:
              </label>
            </div>
            <span className="text-[11px] font-medium text-zinc-400">
              Selected: <strong className="text-indigo-600 dark:text-indigo-400">{language}</strong>
            </span>
          </div>

          {/* Language Selector Pills */}
          <div className="flex flex-wrap gap-2">
            {LANGUAGE_OPTIONS.map((lang) => {
              const isSelected = language === lang.id;
              return (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => setLanguage(lang.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center gap-1.5 border ${
                    isSelected
                      ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 border-zinc-900 dark:border-white shadow-sm'
                      : 'bg-white dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                  }`}
                >
                  <span>{lang.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded ${
                      isSelected
                        ? 'bg-white/20 dark:bg-black/10 text-white dark:text-zinc-900'
                        : 'bg-zinc-100 dark:bg-zinc-700 text-zinc-500 dark:text-zinc-400'
                    }`}
                  >
                    {lang.sub}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Script Transliteration Toggle (for non-English languages) */}
          {language !== 'English' && (
            <div className="pt-2 border-t border-zinc-200/60 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 block">
                  Script & Transliteration:
                </span>
                <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  {getTransliterationHint()}
                </span>
              </div>

              <div className="inline-flex p-0.5 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 shadow-sm">
                <button
                  type="button"
                  onClick={() => setScriptStyle('Native')}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition ${
                    scriptStyle === 'Native'
                      ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 shadow-sm'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                  }`}
                >
                  Native Script ({language === 'Hindi' || language === 'Marathi' ? 'देवनागरी' : language === 'Gujarati' ? 'ગુજરાતી' : 'Native'})
                </button>
                <button
                  type="button"
                  onClick={() => setScriptStyle('Roman')}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition ${
                    scriptStyle === 'Roman'
                      ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 shadow-sm'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                  }`}
                >
                  Roman Transliteration ({language === 'Hindi' ? 'Hinglish' : language === 'Marathi' ? 'Minglish' : language === 'Gujarati' ? 'Gujlish' : 'Roman Script'})
                </button>
              </div>
            </div>
          )}
        </div>

        {/* SECTION 2: Festival-Aware Campaigns */}
        <div className="space-y-3 p-4 rounded-xl bg-amber-500/5 dark:bg-amber-500/5 border border-amber-500/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <label className="text-[11px] font-semibold uppercase tracking-wider text-amber-900 dark:text-amber-300">
                Festival-Aware Campaign:
              </label>
            </div>
            {festival !== 'None' && (
              <span className="text-[10px] font-medium text-amber-700 dark:text-amber-300 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-md">
                Active Festival: {festival}
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
            {FESTIVAL_OPTIONS.map((f) => {
              const isSelected = festival === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => handleSelectFestival(f.id)}
                  className={`p-2.5 rounded-lg text-left transition border text-xs flex items-center gap-2.5 ${
                    isSelected
                      ? 'bg-amber-500/15 text-amber-950 dark:text-amber-100 border-amber-500/40 font-semibold'
                      : 'bg-white dark:bg-zinc-900/60 text-zinc-700 dark:text-zinc-300 border-zinc-200/80 dark:border-zinc-800 hover:border-amber-500/30'
                  }`}
                >
                  <span className="text-sm shrink-0">{f.icon}</span>
                  <div className="truncate">
                    <div className="font-medium leading-tight">{f.label}</div>
                    <div className={`text-[10px] truncate ${isSelected ? 'text-amber-700 dark:text-amber-300' : 'text-zinc-400'}`}>
                      {f.desc}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {festival !== 'None' && FESTIVE_PROMPTS[festival] && (
            <div className="pt-2 flex items-center justify-between text-xs text-amber-800 dark:text-amber-300">
              <span className="text-[11px] italic">
                Tip: Click to auto-fill sample prompt for {festival}
              </span>
              <button
                type="button"
                onClick={() => setPrompt(FESTIVE_PROMPTS[festival])}
                className="text-xs font-semibold underline hover:text-amber-900 dark:hover:text-amber-200"
              >
                Insert {festival} Template
              </button>
            </div>
          )}
        </div>

        {/* SECTION 3: Tone Options */}
        <div className="space-y-2.5">
          <label className="text-[11px] font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            Message Tone:
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
            {TONE_OPTIONS.map((t) => {
              const isSelected = tone === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTone(t.id)}
                  className={`p-3 rounded-xl text-left border transition text-xs flex flex-col justify-between ${
                    isSelected
                      ? 'bg-indigo-500/10 border-indigo-500/40 text-indigo-600 dark:text-indigo-400'
                      : 'bg-white dark:bg-zinc-900/60 border-zinc-200/80 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                  }`}
                >
                  <span className={`font-semibold ${isSelected ? 'text-indigo-600 dark:text-indigo-400' : 'text-zinc-800 dark:text-zinc-200'}`}>
                    {t.label}
                  </span>
                  <span className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-1 leading-snug">
                    {t.desc}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* SECTION 4: Offer Prompt Input */}
        <div className="space-y-3">
          {/* Quick Starter Prompts */}
          <div className="space-y-2">
            <span className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider block">
              Quick Starter Ideas:
            </span>
            <div className="flex flex-wrap gap-2">
              {GENERAL_PROMPT_SUGGESTIONS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setPrompt(item.prompt)}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-indigo-500/10 hover:text-indigo-600 dark:hover:text-indigo-400 transition border border-transparent hover:border-indigo-500/20"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 block">
            Your Offer Details:
          </label>
          <textarea
            rows={4}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="E.g. Flash 48-hour weekend offer: 25% off all orders with code WEEKEND25. Free delivery on orders over $40. Hurry before stock finishes!"
            className="w-full p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50 text-zinc-900 dark:text-white placeholder:text-zinc-400 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 leading-relaxed resize-y"
          />
        </div>

        {/* Active Configuration Summary & Generate Button */}
        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-zinc-100 dark:border-zinc-800/80">
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-zinc-500 dark:text-zinc-400">
            <span className="px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 font-medium">
              🌐 {language} {language !== 'English' && `(${scriptStyle})`}
            </span>
            {festival !== 'None' && (
              <span className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20 font-medium">
                {festival}
              </span>
            )}
            <span className="px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20 font-medium">
              {tone}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleGenerate}
              disabled={isGenerating}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-100 disabled:opacity-50 font-medium text-xs shadow-sm transition"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Generating {language} Offer...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Generate Message with AI</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleUseMessageForCampaign}
              disabled={isGenerating}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-medium text-xs shadow-sm transition"
              title="Generate message and transfer to Create Campaign to select customers & schedule"
            >
              <Megaphone className="w-3.5 h-3.5" />
              <span>Use Message for Campaign →</span>
            </button>
          </div>
        </div>
      </section>

      {/* STEP 2: Review, Edit & Live Customer Preview */}
      {(generatedMessage || isGenerating) && (
        <section className="bg-white dark:bg-[#111319] border border-zinc-200/80 dark:border-zinc-800/80 rounded-2xl p-6 md:p-8 shadow-sm space-y-6 animate-in fade-in duration-300">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800/80 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-semibold text-xs border border-indigo-500/20">
                2
              </div>
              <div>
                <h2 className="text-base font-semibold text-zinc-900 dark:text-white">
                  Review & Customize Message
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Edit the AI message and preview how it will appear to each customer
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleUseMessageForCampaign}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm transition"
                title="Transfer this message to Create Campaign to select customers & schedule"
              >
                <Megaphone className="w-3.5 h-3.5" />
                <span>Use Message for Campaign →</span>
              </button>
              <button
                onClick={handleInsertNameTag}
                className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-500/20 transition border border-indigo-500/20"
                title="Insert {{name}} token for automatic personalization"
              >
                + Insert {'{{name}}'} Tag
              </button>
              <button
                onClick={handleCopyMessage}
                className="p-1.5 rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
                title="Copy message"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Message Editor */}
            <div className="lg:col-span-7 space-y-2.5">
              <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 block">
                Message Content (Supports {'{{name}}'} personalization):
              </label>
              <textarea
                rows={8}
                value={generatedMessage}
                onChange={(e) => setGeneratedMessage(e.target.value)}
                className="w-full p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 leading-relaxed font-sans"
              />
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>{generatedMessage.length} characters</span>
                <span className="text-indigo-600 dark:text-indigo-400 font-medium">
                  {generatedMessage.includes('{{name}}') ? '✓ Personalized with customer name' : 'Add {{name}} to personalize'}
                </span>
              </div>
            </div>

            {/* Right: Phone Preview */}
            <div className="lg:col-span-5 bg-zinc-50 dark:bg-zinc-900/60 rounded-xl p-4 flex flex-col justify-between border border-zinc-200/80 dark:border-zinc-800">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 pb-2 border-b border-zinc-200 dark:border-zinc-800">
                  <span className="font-medium flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5 text-indigo-500" />
                    Customer Preview ({channel})
                  </span>
                  <span className="text-[11px] bg-zinc-200/70 dark:bg-zinc-800 px-2 py-0.5 rounded-md font-medium">
                    To: {sampleCustomer.name}
                  </span>
                </div>

                {/* Campaign Config Tags */}
                <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                  <span className="px-2 py-0.5 rounded-md bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 font-medium border border-zinc-200 dark:border-zinc-800">
                    {language} {language !== 'English' && `(${scriptStyle})`}
                  </span>
                  {festival !== 'None' && (
                    <span className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-700 dark:text-amber-300 font-medium border border-amber-500/20">
                      {festival}
                    </span>
                  )}
                  <span className="px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 font-medium border border-indigo-500/20">
                    {tone}
                  </span>
                </div>

                {/* Simulated Chat Bubble */}
                <div className="bg-white dark:bg-zinc-950 rounded-xl rounded-tl-sm p-3.5 shadow-sm border border-zinc-200/70 dark:border-zinc-800 space-y-2">
                  <div className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
                    {business.name || 'Store Notification'}
                  </div>
                  <p className="text-xs text-zinc-800 dark:text-zinc-200 whitespace-pre-wrap leading-relaxed">
                    {previewText}
                  </p>
                  <div className="text-[10px] text-right text-zinc-400 font-mono">
                    {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>

              <div className="text-[11px] text-zinc-400 text-center mt-3 pt-2 border-t border-zinc-200 dark:border-zinc-800">
                Each contact will automatically receive their own name in place of {'{{name}}'}.
              </div>
            </div>
          </div>
        </section>
      )}

      {/* STEP 3: Select Customers from Contact List */}
      <section className="bg-white dark:bg-[#111319] border border-zinc-200/80 dark:border-zinc-800/80 rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800/80 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-semibold text-xs border border-indigo-500/20">
              3
            </div>
            <div>
              <h2 className="text-base font-semibold text-zinc-900 dark:text-white">
                Select Customers to Receive Offer
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Choose recipients from your contact list ({selectedContactIds.size} of {allContacts.length} selected)
              </p>
            </div>
          </div>

          {/* Quick Contact Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsQuickAddOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-500/20 transition border border-indigo-500/20"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              Add Customer
            </button>
            {allContacts.length === 0 && (
              <button
                onClick={handleLoadSampleContacts}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition"
              >
                Load 3 Test Contacts
              </button>
            )}
          </div>
        </div>

        {/* Quick Add Form Drawer */}
        {isQuickAddOpen && (
          <form
            onSubmit={handleQuickAdd}
            className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 space-y-3 animate-in fade-in duration-200"
          >
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-semibold text-zinc-900 dark:text-zinc-200">
                Add New Customer Contact:
              </h4>
              <button
                type="button"
                onClick={() => setIsQuickAddOpen(false)}
                className="text-xs text-zinc-400 hover:text-zinc-600"
              >
                Cancel
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <input
                type="text"
                placeholder="Full Name *"
                value={quickName}
                onChange={(e) => setQuickName(e.target.value)}
                required
                className="px-3 py-2 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white"
              />
              <input
                type="text"
                placeholder="Phone / WhatsApp Number"
                value={quickPhone}
                onChange={(e) => setQuickPhone(e.target.value)}
                className="px-3 py-2 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={quickEmail}
                onChange={(e) => setQuickEmail(e.target.value)}
                className="px-3 py-2 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white"
              />
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                className="px-3.5 py-1.5 text-xs font-medium rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition"
              >
                Save Contact
              </button>
            </div>
          </form>
        )}

        {/* Contacts Filter & List */}
        {isLoadingContacts ? (
          <div className="py-8 text-center text-xs text-zinc-400">Loading contacts...</div>
        ) : allContacts.length === 0 ? (
          <div className="text-center py-12 px-4 rounded-xl border border-dashed border-zinc-200 dark:border-zinc-800 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-400 flex items-center justify-center mx-auto">
              <Users className="w-5 h-5" />
            </div>
            <h4 className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              No contacts in your list yet
            </h4>
            <p className="text-xs text-zinc-400 max-w-sm mx-auto">
              Add your customers or load test contacts to begin bulk sending.
            </p>
            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                onClick={() => setIsQuickAddOpen(true)}
                className="px-3.5 py-1.5 text-xs font-medium rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition"
              >
                + Add Customer
              </button>
              <button
                onClick={handleLoadSampleContacts}
                className="px-3.5 py-1.5 text-xs font-medium rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition"
              >
                Load 3 Test Contacts
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {/* Filter & Select All bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <label className="flex items-center gap-2 cursor-pointer select-none text-xs font-medium text-zinc-700 dark:text-zinc-300">
                <input
                  type="checkbox"
                  checked={
                    filteredContacts.length > 0 &&
                    filteredContacts.every((c) => selectedContactIds.has(c.id))
                  }
                  onChange={handleToggleSelectAll}
                  className="rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500 w-3.5 h-3.5 cursor-pointer"
                />
                <span>Select All Filtered ({filteredContacts.length})</span>
              </label>

              <input
                type="text"
                placeholder="Search contact name, phone or email..."
                value={searchContactQuery}
                onChange={(e) => setSearchContactQuery(e.target.value)}
                className="w-full sm:w-64 px-3 py-1.5 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white"
              />
            </div>

            {/* Recipient Cards Table */}
            <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden max-h-72 overflow-y-auto divide-y divide-zinc-100 dark:divide-zinc-800/80">
              {filteredContacts.map((contact) => {
                const isSelected = selectedContactIds.has(contact.id);
                return (
                  <div
                    key={contact.id}
                    onClick={() => handleToggleContact(contact.id)}
                    className={`flex items-center justify-between p-3 transition cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-50/30 dark:bg-indigo-950/20'
                        : 'hover:bg-zinc-50/50 dark:hover:bg-zinc-900/40'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => {}}
                        className="rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500 w-3.5 h-3.5 cursor-pointer"
                      />
                      <div>
                        <div className="text-xs font-medium text-zinc-900 dark:text-white flex items-center gap-2">
                          {contact.name}
                          {contact.tag && (
                            <span className="text-[10px] font-normal px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400">
                              {contact.tag}
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-zinc-400 flex items-center gap-3 mt-0.5">
                          {contact.phone && (
                            <span className="flex items-center gap-1 font-mono">
                              <Phone className="w-3 h-3 text-zinc-400" />
                              {contact.phone}
                            </span>
                          )}
                          {contact.email && (
                            <span className="flex items-center gap-1">
                              <Mail className="w-3 h-3 text-zinc-400" />
                              {contact.email}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <span
                      className={`text-[10px] font-medium px-2 py-0.5 rounded-md ${
                        isSelected
                          ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 border border-indigo-500/20'
                          : 'text-zinc-400'
                      }`}
                    >
                      {isSelected ? 'Selected' : 'Skipped'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* STEP 4: Bulk Dispatch Button & Live Sending Progress */}
      <section className="bg-white dark:bg-[#111319] border border-zinc-200/80 dark:border-zinc-800/80 rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-semibold text-xs border border-indigo-500/20">
              4
            </div>
            <div>
              <h2 className="text-base font-semibold text-zinc-900 dark:text-white">
                Dispatch Bulk Campaign
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Send to {selectedContactIds.size} recipient customers via {channel}
              </p>
            </div>
          </div>

          <button
            onClick={handleSendBulk}
            disabled={isSending || selectedContactIds.size === 0 || !generatedMessage.trim()}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white font-medium text-xs shadow-sm transition"
          >
            {isSending ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Sending ({sendProgress}%)...</span>
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                <span>Send Bulk Message ({selectedContactIds.size} Customers)</span>
              </>
            )}
          </button>
        </div>

        {/* Live Progress Bar when Sending */}
        {isSending && (
          <div className="space-y-2 pt-2 animate-in fade-in duration-200">
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span>Dispatched to queue...</span>
              <span className="font-semibold text-emerald-600">{sendProgress}%</span>
            </div>
            <div className="w-full h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                style={{ width: `${sendProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Dispatched Results & Customer Delivery Log */}
        {sentResults && !isSending && (
          <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-3 animate-in fade-in duration-300">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span className="font-semibold text-xs">
                  Bulk Message Dispatched Successfully!
                </span>
              </div>
              <span className="text-[10px] bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 font-medium px-2 py-0.5 rounded-md">
                {sentResults.totalSent} Recipients Reached
              </span>
            </div>

            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Each customer was personalized with their individual name:
            </p>

            <div className="divide-y divide-emerald-500/10 max-h-60 overflow-y-auto">
              {sentResults.recipients.map((rec) => (
                <div key={rec.id} className="py-2 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="font-medium text-zinc-900 dark:text-zinc-100">
                      {rec.name}
                    </span>
                    <span className="text-zinc-400 ml-2 font-mono text-[11px]">
                      ({rec.phone || rec.email})
                    </span>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400 italic line-clamp-1 mt-0.5">
                      "{rec.personalizedMessage}"
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1">
                      <Check className="w-3 h-3" /> Delivered
                    </span>
                    {rec.whatsAppUrl && (
                      <a
                        href={rec.whatsAppUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-2 py-1 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-[10px] flex items-center gap-1 transition"
                        title="Open WhatsApp chat with prefilled offer message"
                      >
                        <MessageSquare className="w-3 h-3" />
                        Chat
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
