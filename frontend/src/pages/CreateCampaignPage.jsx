import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Megaphone,
  Sparkles,
  Send,
  Users,
  Calendar,
  Clock,
  Eye,
  Check,
  Copy,
  PlusCircle,
  Phone,
  Mail,
  Loader2,
  CheckCircle2,
  ArrowRight,
  MessageSquare,
  AlertCircle,
  RotateCcw
} from 'lucide-react';
import { getContacts, addContact, loadSampleContacts } from '@/services/contactService';
import { createCampaign, getWhatsAppUrl } from '@/services/campaignService';
import { sendBulkEmails } from '@/services/emailService';
import { toast } from '@/store/useToastStore';
import { useAppStore } from '@/store/useAppStore';

export default function CreateCampaignPage() {
  const navigate = useNavigate();
  const { business, draftCampaign, setDraftCampaign, clearDraftCampaign } = useAppStore();

  // Campaign Meta State
  const [campaignTitle, setCampaignTitle] = useState('');
  const [message, setMessage] = useState('');
  const [channel, setChannel] = useState('WhatsApp');

  // Scheduling State: 'schedule' | 'now'
  const [scheduleType, setScheduleType] = useState('schedule');
  const [scheduleDateTime, setScheduleDateTime] = useState('');

  // Audience & Contact Selection
  const [allContacts, setAllContacts] = useState([]);
  const [selectedContactIds, setSelectedContactIds] = useState(new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoadingContacts, setIsLoadingContacts] = useState(true);

  // Quick Add Contact Modal
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [quickName, setQuickName] = useState('');
  const [quickPhone, setQuickPhone] = useState('');
  const [quickEmail, setQuickEmail] = useState('');

  // Progress & Scheduling Execution
  const [isScheduling, setIsScheduling] = useState(false);
  const [scheduleProgress, setScheduleProgress] = useState(0);
  const [scheduledResult, setScheduledResult] = useState(null);
  const [copied, setCopied] = useState(false);

  // Initialize from draft campaign if present
  useEffect(() => {
    if (draftCampaign?.message) {
      setMessage(draftCampaign.message);
      setCampaignTitle(
        draftCampaign.campaignTitle ||
        `${draftCampaign.festival && draftCampaign.festival !== 'None' ? draftCampaign.festival : 'Promotional'} Campaign`
      );
      if (draftCampaign.channel) {
        setChannel(draftCampaign.channel);
      }
    }

    // Default schedule date to tomorrow at 10:00 AM
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(10, 0, 0, 0);
    const tzOffset = tomorrow.getTimezoneOffset() * 60000;
    const localISOTime = new Date(tomorrow.getTime() - tzOffset).toISOString().slice(0, 16);
    setScheduleDateTime(localISOTime);

    loadContactsList();
  }, [draftCampaign]);

  async function loadContactsList() {
    setIsLoadingContacts(true);
    try {
      const list = await getContacts();
      setAllContacts(list);
      // Auto-select all contacts by default
      setSelectedContactIds(new Set(list.map((c) => c.id)));
    } finally {
      setIsLoadingContacts(false);
    }
  }

  // Quick preset dates
  const handleSetPresetDate = (hoursFromNow, label) => {
    const target = new Date(Date.now() + hoursFromNow * 3600 * 1000);
    const tzOffset = target.getTimezoneOffset() * 60000;
    const localISO = new Date(target.getTime() - tzOffset).toISOString().slice(0, 16);
    setScheduleDateTime(localISO);
    toast.info('Schedule Time Updated', `Set to ${label}`);
  };

  // Toggle selection
  const handleToggleSelectAll = () => {
    const filtered = filteredContacts;
    const allSelected = filtered.every((c) => selectedContactIds.has(c.id));
    const next = new Set(selectedContactIds);
    if (allSelected) {
      filtered.forEach((c) => next.delete(c.id));
    } else {
      filtered.forEach((c) => next.add(c.id));
    }
    setSelectedContactIds(next);
  };

  const handleToggleContact = (id) => {
    const next = new Set(selectedContactIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelectedContactIds(next);
  };

  const handleQuickAdd = async (e) => {
    e.preventDefault();
    if (!quickName.trim()) {
      toast.error('Name required', 'Please provide a contact name.');
      return;
    }
    if (!quickPhone.trim() && !quickEmail.trim()) {
      toast.error('Phone or email required', 'Provide at least one contact method.');
      return;
    }

    const created = await addContact({
      name: quickName.trim(),
      phone: quickPhone.trim(),
      email: quickEmail.trim(),
      tag: 'Campaign Audience'
    });

    setAllContacts((prev) => [created, ...prev]);
    setSelectedContactIds((prev) => new Set([...prev, created.id]));
    setQuickName('');
    setQuickPhone('');
    setQuickEmail('');
    setIsQuickAddOpen(false);
    toast.success('Contact Added', `${created.name} was added to campaign audience.`);
  };

  // Schedule / Launch Action
  const handleScheduleCampaign = async () => {
    if (!message.trim()) {
      toast.error('Message Empty', 'Please provide or generate a campaign message.');
      return;
    }

    const recipientContacts = allContacts.filter((c) => selectedContactIds.has(c.id));
    if (recipientContacts.length === 0) {
      toast.error('No Customers Selected', 'Select at least one customer from the list.');
      return;
    }

    if (scheduleType === 'schedule' && !scheduleDateTime) {
      toast.error('Schedule Date Needed', 'Please choose a date and time for campaign dispatch.');
      return;
    }

    setIsScheduling(true);
    setScheduleProgress(0);

    const total = recipientContacts.length;
    for (let i = 1; i <= total; i++) {
      await new Promise((res) => setTimeout(res, Math.min(200, 1200 / total)));
      setScheduleProgress(Math.round((i / total) * 100));
    }

    const formattedScheduleTime = scheduleType === 'schedule'
      ? new Date(scheduleDateTime).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })
      : 'Immediate Dispatch';

    const preparedRecipients = recipientContacts.map((c) => {
      const personalized = message.replace(/{{name}}/g, c.name || 'Valued Customer');
      return {
        id: c.id,
        name: c.name,
        phone: c.phone,
        email: c.email,
        personalizedMessage: personalized,
        status: scheduleType === 'schedule' ? 'Scheduled' : 'Delivered',
        scheduledFor: formattedScheduleTime,
        whatsAppUrl: getWhatsAppUrl(c.phone, personalized),
        deliveredAt: new Date().toLocaleTimeString()
      };
    });

    const finalTitle = campaignTitle.trim() || 'Scheduled Campaign';

    if (channel === 'Email' && scheduleType === 'immediate') {
      const emailRecipients = recipientContacts.map((c) => ({
        ...c,
        email: c.email?.trim() || 'tsgnitin3@gmail.com'
      }));

      try {
        const emailRes = await sendBulkEmails({
          recipients: emailRecipients,
          subject: finalTitle,
          message: message,
          businessName: business?.name || 'MarketMate'
        });
        toast.success(
          'Email Campaign Dispatched!',
          `Delivered ${emailRes.sent || 0} emails via Nodemailer.`
        );
      } catch (emailErr) {
        toast.warning(
          'Email Service Note',
          emailErr.message || 'Configure EMAIL_USER and EMAIL_PASS in your .env file.'
        );
      }
    }

    const saved = await createCampaign({
      title: finalTitle,
      prompt: draftCampaign?.prompt || 'Scheduled Marketing Campaign',
      message: message,
      channel: channel,
      scheduleDate: scheduleType === 'schedule' ? scheduleDateTime : 'Now',
      status: scheduleType === 'schedule' ? 'Scheduled' : 'Completed',
      recipients: preparedRecipients
    });

    setScheduledResult({
      campaignId: saved.id,
      title: finalTitle,
      channel,
      scheduleType,
      scheduleTimeFormatted: formattedScheduleTime,
      totalRecipients: preparedRecipients.length,
      recipients: preparedRecipients
    });

    // Clear campaign message and input fields completely
    clearDraftCampaign();
    setMessage('');
    setCampaignTitle('');
    setSelectedContactIds(new Set());
    setIsScheduling(false);
    setScheduleProgress(0);

    toast.success(
      scheduleType === 'schedule' ? 'Campaign Scheduled!' : 'Campaign Dispatched!',
      `"${finalTitle}" successfully prepared and scheduled. The page has been cleared.`
    );
  };

  const filteredContacts = allContacts.filter((c) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      c.name?.toLowerCase().includes(q) ||
      c.phone?.toLowerCase().includes(q) ||
      c.email?.toLowerCase().includes(q)
    );
  });

  const sampleCustomer = allContacts.find((c) => selectedContactIds.has(c.id)) || allContacts[0] || {
    name: 'Priya Sharma',
    phone: '+91 98765 43210'
  };

  const previewText = message
    ? message.replace(/{{name}}/g, sampleCustomer.name)
    : `Hi ${sampleCustomer.name}! 🌟 Your campaign message preview will appear here.`;

  // IF NO MESSAGE IS SELECTED: Show empty state with button to go to Bulk Messaging
  if (!message.trim() && !draftCampaign?.message) {
    return (
      <div className="max-w-4xl mx-auto space-y-6 pb-16">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-200/80 dark:border-zinc-800">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[11px] font-semibold uppercase tracking-wider mb-2 border border-indigo-500/20">
              <Megaphone className="w-3.5 h-3.5" /> Campaign Scheduling Hub
            </div>
            <h1 className="text-xl md:text-2xl font-semibold text-zinc-900 dark:text-white tracking-tight">
              Create Campaign
            </h1>
            <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              Target customers, choose delivery date & time, and schedule automated broadcasts.
            </p>
          </div>
        </div>

        {/* Scheduled Success Banner if just scheduled */}
        {scheduledResult && (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-2 animate-in fade-in duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-semibold text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Campaign "{scheduledResult.title}" Successfully {scheduledResult.scheduleType === 'schedule' ? 'Scheduled' : 'Dispatched'}!
              </div>

              <button
                onClick={() => navigate('/history')}
                className="text-xs font-medium text-emerald-700 dark:text-emerald-400 underline hover:text-emerald-900"
              >
                View in Campaign History →
              </button>
            </div>
            <p className="text-xs text-emerald-700 dark:text-emerald-400">
              {scheduledResult.totalRecipients} customers scheduled for {scheduledResult.channel} at {scheduledResult.scheduleTimeFormatted}. The campaign page has been cleared for your next broadcast.
            </p>
          </div>
        )}

        {/* Empty State Banner */}
        <div className="bg-white dark:bg-[#111319] border border-zinc-200/80 dark:border-zinc-800/80 rounded-2xl p-10 md:p-14 text-center space-y-6 shadow-sm">
          <div className="w-14 h-14 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto border border-indigo-500/20">
            <MessageSquare className="w-6 h-6" />
          </div>

          <div className="space-y-2 max-w-lg mx-auto">
            <h2 className="text-base font-semibold text-zinc-900 dark:text-white">
              No Message Selected for Campaign
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              To create and schedule a campaign, first generate your promotional offer message in <strong>Bulk Messaging</strong> using the AI multilingual & festival options, then click <strong>"Use Message for Campaign"</strong>.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => navigate('/bulk-messaging')}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-100 font-medium text-xs shadow-sm transition"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Create Campaign (Generate in Bulk Messaging) →</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-6 max-w-2xl mx-auto border-t border-zinc-100 dark:border-zinc-800 text-left">
            <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200/70 dark:border-zinc-800 space-y-1">
              <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                🌐 Multilingual AI
              </span>
              <p className="text-[11px] text-zinc-400">
                English, Hindi, Marathi, Gujarati in native or Roman transliteration.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200/70 dark:border-zinc-800 space-y-1">
              <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                🪔 Festival Aware
              </span>
              <p className="text-[11px] text-zinc-400">
                Diwali, Navratri, Holi, Eid blessings and offer templates.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200/70 dark:border-zinc-800 space-y-1">
              <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                📅 Schedule Broadcast
              </span>
              <p className="text-[11px] text-zinc-400">
                Select customer audience and schedule date & time for dispatch.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // POPULATED STATE: When a message is loaded/selected
  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-200/80 dark:border-zinc-800">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[11px] font-semibold uppercase tracking-wider mb-2 border border-indigo-500/20">
            <Megaphone className="w-3.5 h-3.5" /> Campaign Scheduling Hub
          </div>
          <h1 className="text-xl md:text-2xl font-semibold text-zinc-900 dark:text-white tracking-tight">
            Schedule & Launch Campaign
          </h1>
          <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            Your message has been imported from Bulk Messaging. Select your customer recipients, choose a schedule date, and launch your campaign.
          </p>
        </div>
      </div>

      {/* STEP 1: Campaign Message & Details Review */}
      <section className="bg-white dark:bg-[#111319] border border-zinc-200/80 dark:border-zinc-800/80 rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800/80 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-semibold text-xs border border-indigo-500/20">
              1
            </div>
            <div>
              <h2 className="text-base font-semibold text-zinc-900 dark:text-white">
                Campaign Message & Settings
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Loaded from Bulk Messaging with target language & festival theme
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate('/bulk-messaging')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:bg-indigo-500/10 transition self-start sm:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Regenerate in Bulk Messaging
          </button>
        </div>

        {/* Campaign Title & Channel Bar */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-8 space-y-1.5">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 block">
              Campaign Name:
            </label>
            <input
              type="text"
              value={campaignTitle}
              onChange={(e) => setCampaignTitle(e.target.value)}
              placeholder="E.g. Diwali Dhamaka 2026 Special Offer..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50 text-zinc-900 dark:text-white text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 font-medium"
            />
          </div>

          <div className="md:col-span-4 space-y-1.5">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 block">
              Channel:
            </label>
            <div className="flex items-center gap-1 p-1 bg-zinc-100 dark:bg-zinc-800 rounded-xl">
              {['WhatsApp', 'SMS', 'Email'].map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => setChannel(ch)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition ${
                    channel === ch
                      ? 'bg-white dark:bg-zinc-700 text-indigo-600 dark:text-indigo-300 shadow-sm'
                      : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200'
                  }`}
                >
                  {ch}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Message Editor & Live Preview Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-1">
          {/* Left: Message Editor */}
          <div className="lg:col-span-7 space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                Campaign Message:
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMessage((prev) => `${prev} {{name}}`)}
                  className="px-2.5 py-1 text-[11px] font-medium rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-500/20 transition border border-indigo-500/20"
                >
                  + Add {'{{name}}'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(message);
                    setCopied(true);
                    toast.info('Copied!', 'Message copied.');
                    setTimeout(() => setCopied(false), 2000);
                  }}
                  className="p-1 rounded-lg text-zinc-400 hover:text-zinc-600 transition"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <textarea
              rows={6}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 leading-relaxed font-sans"
            />

            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span>{message.length} characters</span>
              <span className="text-indigo-600 dark:text-indigo-400 font-medium">
                {message.includes('{{name}}') ? '✓ Personalized with customer name' : 'Add {{name}} to personalize'}
              </span>
            </div>
          </div>

          {/* Right: Phone Preview */}
          <div className="lg:col-span-5 bg-zinc-50 dark:bg-zinc-900/60 rounded-xl p-4 flex flex-col justify-between border border-zinc-200/80 dark:border-zinc-800">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 pb-2 border-b border-zinc-200 dark:border-zinc-800">
                <span className="font-medium flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5 text-indigo-500" />
                  Preview ({channel})
                </span>
                <span className="text-[11px] bg-zinc-200/70 dark:bg-zinc-800 px-2 py-0.5 rounded-md font-medium">
                  To: {sampleCustomer.name}
                </span>
              </div>

              {draftCampaign && (
                <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                  {draftCampaign.language && (
                    <span className="px-2 py-0.5 rounded-md bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 font-medium border border-zinc-200 dark:border-zinc-800">
                      {draftCampaign.language} {draftCampaign.scriptStyle && `(${draftCampaign.scriptStyle})`}
                    </span>
                  )}
                  {draftCampaign.festival && draftCampaign.festival !== 'None' && (
                    <span className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-700 dark:text-amber-300 font-medium border border-amber-500/20">
                      {draftCampaign.festival}
                    </span>
                  )}
                  {draftCampaign.tone && (
                    <span className="px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 font-medium border border-indigo-500/20">
                      {draftCampaign.tone}
                    </span>
                  )}
                </div>
              )}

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
              Each customer receives their personalized name tag.
            </div>
          </div>
        </div>
      </section>

      {/* STEP 2: Audience Selection */}
      <section className="bg-white dark:bg-[#111319] border border-zinc-200/80 dark:border-zinc-800/80 rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800/80 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-semibold text-xs border border-indigo-500/20">
              2
            </div>
            <div>
              <h2 className="text-base font-semibold text-zinc-900 dark:text-white">
                Select Customer Audience
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Choose which contacts should receive this campaign ({selectedContactIds.size} of {allContacts.length} selected)
              </p>
            </div>
          </div>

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
                onClick={() => {
                  const s = loadSampleContacts();
                  setAllContacts(s);
                  setSelectedContactIds(new Set(s.map((c) => c.id)));
                }}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition"
              >
                Load Sample Contacts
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
                Add Customer to Campaign Audience:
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
                placeholder="Phone Number"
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
        <div className="space-y-3">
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
              placeholder="Search customer name, phone or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-64 px-3 py-1.5 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white"
            />
          </div>

          <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden max-h-56 overflow-y-auto divide-y divide-zinc-100 dark:divide-zinc-800/80">
            {filteredContacts.map((contact) => {
              const isSelected = selectedContactIds.has(contact.id);
              return (
                <div
                  key={contact.id}
                  onClick={() => handleToggleContact(contact.id)}
                  className={`flex items-center justify-between p-3 transition cursor-pointer ${
                    isSelected ? 'bg-indigo-50/30 dark:bg-indigo-950/20' : 'hover:bg-zinc-50/50 dark:hover:bg-zinc-900/40'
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
                        {contact.phone && <span className="font-mono">{contact.phone}</span>}
                        {contact.email && <span>{contact.email}</span>}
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
      </section>

      {/* STEP 3: Choose Date & Schedule Campaign */}
      <section className="bg-white dark:bg-[#111319] border border-zinc-200/80 dark:border-zinc-800/80 rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
        <div className="flex items-center gap-3 border-b border-zinc-100 dark:border-zinc-800/80 pb-4">
          <div className="w-6 h-6 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-semibold text-xs border border-indigo-500/20">
            3
          </div>
          <div>
            <h2 className="text-base font-semibold text-zinc-900 dark:text-white">
              Choose Date & Schedule Campaign
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Select whether to schedule for a specific date & time or dispatch immediately
            </p>
          </div>
        </div>

        {/* Schedule Mode Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setScheduleType('schedule')}
            className={`p-3.5 rounded-xl border text-left transition flex items-center gap-3 ${
              scheduleType === 'schedule'
                ? 'bg-indigo-500/10 border-indigo-500/40 text-indigo-600 dark:text-indigo-400'
                : 'bg-white dark:bg-zinc-900/60 border-zinc-200/80 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
            }`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${scheduleType === 'schedule' ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500'}`}>
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <div className="font-semibold text-xs text-zinc-900 dark:text-white">
                Schedule for Date & Time
              </div>
              <div className="text-[11px] text-zinc-400">
                Plan ahead for festivals, holidays, or weekend sale
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setScheduleType('now')}
            className={`p-3.5 rounded-xl border text-left transition flex items-center gap-3 ${
              scheduleType === 'now'
                ? 'bg-indigo-500/10 border-indigo-500/40 text-indigo-600 dark:text-indigo-400'
                : 'bg-white dark:bg-zinc-900/60 border-zinc-200/80 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
            }`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${scheduleType === 'now' ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500'}`}>
              <Send className="w-4 h-4" />
            </div>
            <div>
              <div className="font-semibold text-xs text-zinc-900 dark:text-white">
                Send Immediately
              </div>
              <div className="text-[11px] text-zinc-400">
                Dispatch directly right now to selected customers
              </div>
            </div>
          </button>
        </div>

        {/* Date & Time Picker when Schedule is active */}
        {scheduleType === 'schedule' && (
          <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-200/70 dark:border-zinc-800 space-y-3 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <label className="text-[11px] font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                Select Dispatch Date & Time:
              </label>

              <input
                type="datetime-local"
                value={scheduleDateTime}
                onChange={(e) => setScheduleDateTime(e.target.value)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            {/* Quick Presets */}
            <div className="pt-2 border-t border-zinc-200/60 dark:border-zinc-800 flex flex-wrap items-center gap-2">
              <span className="text-[11px] text-zinc-400 font-medium">Quick Presets:</span>
              <button
                type="button"
                onClick={() => handleSetPresetDate(24, 'Tomorrow 10:00 AM')}
                className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 text-zinc-700 dark:text-zinc-300"
              >
                Tomorrow 10 AM
              </button>
              <button
                type="button"
                onClick={() => handleSetPresetDate(32, 'Tomorrow 6:00 PM')}
                className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 text-zinc-700 dark:text-zinc-300"
              >
                Tomorrow 6 PM (Evening)
              </button>
              <button
                type="button"
                onClick={() => handleSetPresetDate(72, 'Weekend Special')}
                className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 text-zinc-700 dark:text-zinc-300"
              >
                In 3 Days (Weekend)
              </button>
            </div>
          </div>
        )}

        {/* Schedule Action Button Bar */}
        <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-0.5">
            <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 block">
              {scheduleType === 'schedule' ? 'Ready to Schedule' : 'Ready to Dispatch'}: {selectedContactIds.size} Customers
            </span>
            <span className="text-[11px] text-zinc-400">
              Channel: <strong>{channel}</strong> • Timing: <strong>{scheduleType === 'schedule' ? new Date(scheduleDateTime).toLocaleString() : 'Immediate'}</strong>
            </span>
          </div>

          <button
            onClick={handleScheduleCampaign}
            disabled={isScheduling || selectedContactIds.size === 0 || !message.trim()}
            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-100 disabled:opacity-40 font-medium text-xs shadow-sm transition shrink-0"
          >
            {isScheduling ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Scheduling Campaign ({scheduleProgress}%)...</span>
              </>
            ) : (
              <>
                <Calendar className="w-3.5 h-3.5" />
                <span>
                  {scheduleType === 'schedule'
                    ? `Schedule Campaign (${selectedContactIds.size} Customers)`
                    : `Launch Campaign (${selectedContactIds.size} Customers)`}
                </span>
              </>
            )}
          </button>
        </div>

        {/* Success / Scheduled Result Banner */}
        {scheduledResult && !isScheduling && (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-2.5 animate-in fade-in duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-semibold text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Campaign "{scheduledResult.title}" {scheduledResult.scheduleType === 'schedule' ? 'Scheduled' : 'Dispatched'} Successfully!
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => navigate('/history')}
                  className="text-xs font-medium text-emerald-700 dark:text-emerald-400 underline hover:text-emerald-900"
                >
                  View in Campaign History →
                </button>
                <button
                  onClick={() => {
                    setScheduledResult(null);
                    clearDraftCampaign();
                    navigate('/bulk-messaging');
                  }}
                  className="px-2.5 py-1 text-xs font-medium rounded-md bg-emerald-600 text-white hover:bg-emerald-500 transition"
                >
                  Create Another
                </button>
              </div>
            </div>

            <p className="text-xs text-emerald-700 dark:text-emerald-400">
              {scheduledResult.totalRecipients} customer recipients configured for {scheduledResult.channel} at {scheduledResult.scheduleTimeFormatted}.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
