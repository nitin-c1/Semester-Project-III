import React, { useState } from 'react';
import {
  Store,
  Trash2,
  Save,
  Sliders,
  ShieldAlert,
  Building2,
  Mail,
  Phone,
  CheckCircle2
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { clearAllContacts } from '@/services/contactService';
import { clearAllCampaigns } from '@/services/campaignService';
import { toast } from '@/store/useToastStore';

export default function SettingsPage() {
  const { business, updateBusinessSettings } = useAppStore();

  const [businessName, setBusinessName] = useState(business.name || 'My Business');
  const [businessPhone, setBusinessPhone] = useState(business.phone || '');
  const [businessEmail, setBusinessEmail] = useState(business.email || '');
  const [isSaved, setIsSaved] = useState(false);

  const handleSaveBusinessProfile = (e) => {
    e.preventDefault();
    updateBusinessSettings({
      name: businessName.trim(),
      phone: businessPhone.trim(),
      email: businessEmail.trim()
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
    toast.success('Business Profile Saved', 'Sender details updated successfully.');
  };

  const handleResetAllData = () => {
    if (confirm('Are you sure you want to delete all saved contacts and campaign history? This action cannot be undone.')) {
      clearAllContacts();
      clearAllCampaigns();
      toast.info('Data Reset', 'All contacts and campaigns cleared.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-zinc-200/80 dark:border-zinc-800/80 pb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700">
              <Sliders className="w-3 h-3 text-indigo-500" />
              Workspace Configuration
            </span>
          </div>
          <h1 className="text-xl md:text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Business Settings
          </h1>
          <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
            Configure sender identity, promotional signatures, and workspace data
          </p>
        </div>
      </div>

      {/* Business Profile Card */}
      <section className="bg-white dark:bg-[#111319] border border-zinc-200/80 dark:border-zinc-800/80 rounded-2xl p-6 md:p-8 shadow-xs space-y-6">
        <div className="flex items-start justify-between pb-5 border-b border-zinc-100 dark:border-zinc-800/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm md:text-base font-semibold text-zinc-900 dark:text-zinc-100">
                Business & Sender Identity
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Appended automatically to generated marketing messages and customer sign-offs
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSaveBusinessProfile} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                <Building2 className="w-3.5 h-3.5 text-zinc-400" />
                Store or Company Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="e.g. Apex Apparel & Studio"
                className="w-full px-3.5 py-2.5 text-xs font-medium rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition"
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                <Phone className="w-3.5 h-3.5 text-zinc-400" />
                Support Phone / WhatsApp
              </label>
              <input
                type="text"
                value={businessPhone}
                onChange={(e) => setBusinessPhone(e.target.value)}
                placeholder="e.g. +91 98765 43210"
                className="w-full px-3.5 py-2.5 text-xs font-medium rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition"
              />
            </div>
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
              <Mail className="w-3.5 h-3.5 text-zinc-400" />
              Customer Support Email
            </label>
            <input
              type="email"
              value={businessEmail}
              onChange={(e) => setBusinessEmail(e.target.value)}
              placeholder="e.g. support@apexapparel.com"
              className="w-full px-3.5 py-2.5 text-xs font-medium rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="text-[11px] text-zinc-400 dark:text-zinc-500">
              Changes reflect immediately across all message generator drafts.
            </div>
            <button
              type="submit"
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold shadow-xs transition ${
                isSaved
                  ? 'bg-emerald-600 text-white'
                  : 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-white'
              }`}
            >
              {isSaved ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Saved
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5" />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </form>
      </section>

      {/* Storage & Reset Card */}
      <section className="bg-white dark:bg-[#111319] border border-zinc-200/80 dark:border-zinc-800/80 rounded-2xl p-6 md:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-100 dark:border-rose-900/40 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Data Management & Cache Reset
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 max-w-md">
                Clear all saved customer contacts, customer segmentation cohorts, and dispatched campaign records from local storage.
              </p>
            </div>
          </div>
          <button
            onClick={handleResetAllData}
            className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 transition whitespace-nowrap self-start sm:self-auto"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Reset All Contacts & History
          </button>
        </div>
      </section>
    </div>
  );
}
