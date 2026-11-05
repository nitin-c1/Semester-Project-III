import React, { useRef, useState } from 'react';
import { QRCodeCanvas, QRCodeSVG } from 'qrcode.react';
import {
  X,
  Download,
  Copy,
  Check,
  QrCode,
  ExternalLink,
  Sparkles,
  Layers,
  ShieldCheck
} from 'lucide-react';
import { toast } from '@/store/useToastStore';
import { getRedemptionUrl } from '@/services/offerService';

export default function QrCodeModal({ campaign, isOpen, onClose }) {
  const [copied, setCopied] = useState(false);
  const canvasRef = useRef(null);

  if (!isOpen || !campaign) return null;

  const redemptionUrl = getRedemptionUrl(campaign);
  const safeFilename = (campaign.name || 'offer-campaign')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(redemptionUrl);
      setCopied(true);
      toast.success('Link Copied', 'Redemption link copied to clipboard.');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error('Copy Failed', 'Please copy the link manually.');
    }
  };

  const handleDownloadPNG = () => {
    try {
      const canvas = document.getElementById(`qr-canvas-${campaign.id}`);
      if (!canvas) {
        toast.error('Download Failed', 'Could not access QR canvas.');
        return;
      }
      const pngUrl = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.href = pngUrl;
      downloadLink.download = `${safeFilename}-qr.png`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
      toast.success('QR Downloaded', 'High-res PNG downloaded successfully.');
    } catch (err) {
      toast.error('Download Failed', err.message);
    }
  };

  const handleDownloadSVG = () => {
    try {
      const svg = document.getElementById(`qr-svg-${campaign.id}`);
      if (!svg) {
        toast.error('Download Failed', 'Could not access QR SVG.');
        return;
      }
      const svgData = new XMLSerializer().serializeToString(svg);
      const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
      const svgUrl = URL.createObjectURL(svgBlob);
      const downloadLink = document.createElement('a');
      downloadLink.href = svgUrl;
      downloadLink.download = `${safeFilename}-qr.svg`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
      URL.revokeObjectURL(svgUrl);
      toast.success('SVG Downloaded', 'Vector SVG downloaded successfully.');
    } catch (err) {
      toast.error('Download Failed', err.message);
    }
  };

  const activeSubOffers = (campaign.subOffers || []).filter((s) => s.status === 'Active');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/70 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="relative w-full max-w-lg bg-white dark:bg-[#111319] border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-100 dark:border-zinc-800/80">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center border border-indigo-100 dark:border-indigo-900/50">
              <QrCode className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                Campaign Smart QR Code
              </h3>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate max-w-xs">
                {campaign.name}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {/* Main QR Card */}
          <div className="flex flex-col items-center justify-center p-6 bg-zinc-50 dark:bg-[#0B0C10] border border-zinc-200/80 dark:border-zinc-800/80 rounded-2xl text-center">
            <div className="p-4 bg-white rounded-2xl shadow-sm border border-zinc-200/60 mb-4 inline-block">
              {/* Canvas for PNG download */}
              <QRCodeCanvas
                id={`qr-canvas-${campaign.id}`}
                value={redemptionUrl}
                size={220}
                level="H"
                includeMargin={false}
              />
              {/* Hidden SVG for Vector download */}
              <div className="hidden">
                <QRCodeSVG
                  id={`qr-svg-${campaign.id}`}
                  value={redemptionUrl}
                  size={300}
                  level="H"
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60 mb-1">
                <ShieldCheck className="w-3 h-3" />
                Single Universal Campaign QR
              </div>
              <h4 className="text-base font-bold text-zinc-900 dark:text-white">
                {campaign.name}
              </h4>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-xs mx-auto">
                Customers scan this single QR code to claim one of {campaign.subOffers?.length || 1} exclusive offers.
              </p>
            </div>
          </div>

          {/* Redemption URL Box */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Redemption Link
            </label>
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
              <a
                href={redemptionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-500 shadow-sm transition shrink-0"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Open Page
              </a>
            </div>
          </div>

          {/* Sub-offers Included Badge Summary */}
          <div className="bg-zinc-50/80 dark:bg-zinc-900/50 border border-zinc-200/70 dark:border-zinc-800/70 rounded-xl p-3.5 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              <span className="flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-indigo-500" />
                Included Sub-Offers ({campaign.subOffers?.length || 0})
              </span>
              <span className="text-[11px] font-normal text-zinc-400">
                Managed on Server
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(campaign.subOffers || []).map((sub, idx) => (
                <span
                  key={sub.id || idx}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium border ${
                    sub.status === 'Active'
                      ? 'bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200'
                      : 'bg-zinc-100 dark:bg-zinc-800/40 border-zinc-200 dark:border-zinc-800 text-zinc-400 line-through'
                  }`}
                >
                  <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                    {sub.discountType === 'percentage'
                      ? `${sub.discountValue}% OFF`
                      : sub.discountType === 'fixed'
                      ? `₹${sub.discountValue} OFF`
                      : 'Free Add-on'}
                  </span>
                  — {sub.title}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between px-6 py-4 bg-zinc-50 dark:bg-zinc-900/60 border-t border-zinc-100 dark:border-zinc-800/80 gap-3">
          <div className="text-[11px] text-zinc-400 hidden sm:block">
            Print on table stands, flyers, or digital posters
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              onClick={handleDownloadSVG}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-700 transition"
              title="Download vector SVG"
            >
              <Download className="w-3.5 h-3.5" />
              SVG
            </button>
            <button
              onClick={handleDownloadPNG}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-white shadow-xs transition"
            >
              <Download className="w-3.5 h-3.5" />
              Download PNG
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
