import React, { useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import {
  X,
  Calendar,
  Building2,
  Tag,
  Copy,
  Check,
  Download,
  Edit3,
  Trash2,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  Layers,
  PauseCircle,
  PlayCircle
} from 'lucide-react';
import { getRedemptionUrl } from '@/services/offerService';
import { toast } from '@/store/useToastStore';

export default function OfferDetailsModal({
  campaign,
  isOpen,
  onClose,
  onEdit,
  onToggleStatus,
  onDelete
}) {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !campaign) return null;

  const redemptionUrl = getRedemptionUrl(campaign);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(redemptionUrl);
      setCopied(true);
      toast.success('Link Copied', 'Redemption link copied to clipboard.');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Copy Failed', 'Please copy manually.');
    }
  };

  const handleDownloadPNG = () => {
    try {
      const canvas = document.getElementById(`details-qr-${campaign.id}`);
      if (!canvas) return;
      const pngUrl = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.href = pngUrl;
      downloadLink.download = `${campaign.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-qr.png`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
      toast.success('Downloaded', 'High-res QR code saved.');
    } catch (e) {
      toast.error('Download Failed', e.message);
    }
  };

  const statusColor =
    campaign.status === 'Active'
      ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800'
      : campaign.status === 'Paused'
      ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800'
      : campaign.status === 'Expired'
      ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-800'
      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-700';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-zinc-950/70 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="relative w-full max-w-3xl bg-white dark:bg-[#111319] border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-100 dark:border-zinc-800/80">
          <div className="flex items-center gap-3">
            <span className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold border ${statusColor}`}>
              {campaign.status}
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-zinc-50">
                {campaign.name}
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {campaign.businessName || 'Business Campaign'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Main info & QR Side-by-Side */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="md:col-span-2 space-y-4">
              {campaign.description && (
                <div className="text-xs text-zinc-600 dark:text-zinc-300 bg-zinc-50 dark:bg-zinc-900/60 p-3.5 rounded-xl border border-zinc-200/70 dark:border-zinc-800/70 leading-relaxed">
                  {campaign.description}
                </div>
              )}

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/40">
                  <span className="text-[11px] font-medium text-zinc-400 block mb-0.5">Campaign Validity</span>
                  <div className="font-semibold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                    {campaign.startDate ? campaign.startDate : 'Immediate'} →{' '}
                    {campaign.expiryDate ? campaign.expiryDate : 'No Expiry'}
                  </div>
                </div>

                <div className="p-3 rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/40">
                  <span className="text-[11px] font-medium text-zinc-400 block mb-0.5">Claim Limit</span>
                  <div className="font-semibold text-zinc-800 dark:text-zinc-200">
                    {campaign.maxTotalClaims ? `${campaign.maxTotalClaims} Total Redemptions` : 'Unlimited Redemptions'}
                  </div>
                </div>
              </div>

              {/* Redemption Link Box */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Campaign Redemption URL
                </span>
                <div className="flex items-center gap-2 p-2 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl">
                  <input
                    type="text"
                    readOnly
                    value={redemptionUrl}
                    className="bg-transparent flex-1 text-xs text-zinc-700 dark:text-zinc-300 font-mono focus:outline-none select-all truncate px-2"
                  />
                  <button
                    onClick={handleCopyLink}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700 shadow-2xs transition shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* QR Code Column */}
            <div className="flex flex-col items-center justify-center p-4 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200/80 dark:border-zinc-800/80 rounded-2xl text-center">
              <div className="p-3 bg-white rounded-xl shadow-xs border border-zinc-200/60 mb-3">
                <QRCodeCanvas
                  id={`details-qr-${campaign.id}`}
                  value={redemptionUrl}
                  size={150}
                  level="H"
                  includeMargin={false}
                />
              </div>
              <button
                onClick={handleDownloadPNG}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-700 shadow-2xs transition"
              >
                <Download className="w-3.5 h-3.5" />
                Download PNG
              </button>
            </div>
          </div>

          {/* Sub-Offers Breakdown */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-100 dark:border-zinc-800">
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <Layers className="w-3.5 h-3.5 text-indigo-500" />
                Configured Sub-Offers ({campaign.subOffers?.length || 0})
              </h3>
              <span className="text-[11px] text-zinc-400">
                Randomized & Distributed on Scan
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(campaign.subOffers || []).map((sub, idx) => (
                <div
                  key={sub.id || idx}
                  className="p-3.5 rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/40 dark:bg-zinc-900/30 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-mono text-zinc-400">
                        #{idx + 1}
                      </span>
                      <h4 className="text-xs font-bold text-zinc-900 dark:text-white">
                        {sub.title}
                      </h4>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        sub.discountType === 'percentage'
                          ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800'
                          : sub.discountType === 'fixed'
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                          : 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800'
                      }`}
                    >
                      {sub.discountType === 'percentage'
                        ? `${sub.discountValue}% OFF`
                        : sub.discountType === 'fixed'
                        ? `₹${sub.discountValue} OFF`
                        : sub.discountValue || 'Free Item'}
                    </span>
                  </div>

                  {sub.description && (
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-snug">
                      {sub.description}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-2 pt-1 text-[10px] text-zinc-400 font-medium">
                    {sub.minimumPurchaseAmount && (
                      <span className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
                        Min. Order ₹{sub.minimumPurchaseAmount}
                      </span>
                    )}
                    {sub.maximumDiscountAmount && (
                      <span className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
                        Max Cap ₹{sub.maximumDiscountAmount}
                      </span>
                    )}
                    {sub.maxClaims && (
                      <span className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
                        Max {sub.maxClaims} Claims
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between px-6 py-4 bg-zinc-50/70 dark:bg-zinc-900/60 border-t border-zinc-100 dark:border-zinc-800/80">
          <button
            onClick={() => {
              if (confirm(`Are you sure you want to delete campaign "${campaign.name}"?`)) {
                onDelete(campaign.id);
                onClose();
              }
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 transition"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Delete Campaign
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                const nextStatus = campaign.status === 'Active' ? 'Paused' : 'Active';
                onToggleStatus(campaign.id, nextStatus);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-700 transition"
            >
              {campaign.status === 'Active' ? (
                <>
                  <PauseCircle className="w-3.5 h-3.5 text-amber-500" />
                  Pause Campaign
                </>
              ) : (
                <>
                  <PlayCircle className="w-3.5 h-3.5 text-emerald-500" />
                  Activate Campaign
                </>
              )}
            </button>

            <button
              onClick={() => {
                onClose();
                onEdit(campaign);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-white shadow-xs transition"
            >
              <Edit3 className="w-3.5 h-3.5" />
              Edit Campaign
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
