import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Ticket,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Calendar,
  MapPin,
  Phone,
  Mail,
  User,
  Clock,
  ArrowRight,
  Store,
  ShieldCheck,
  Tag,
  Loader2
} from 'lucide-react';
import { apiRequest } from '@/services/api';

export default function OfferRedemptionPage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [campaign, setCampaign] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Form state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [selectedSubOfferId, setSelectedSubOfferId] = useState(null);

  // Submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [redemptionResult, setRedemptionResult] = useState(null);
  const [copiedCode, setCopiedCode] = useState(false);

  // Fetch campaign details on mount
  useEffect(() => {
    async function loadCampaign() {
      try {
        setLoading(true);
        setError(null);
        const res = await apiRequest(`/api/redemptions/campaign/${slug}`);
        if (res.success && res.campaign) {
          setCampaign(res.campaign);
          if (res.campaign.subOffers && res.campaign.subOffers.length > 0) {
            setSelectedSubOfferId(res.campaign.subOffers[0].id || res.campaign.subOffers[0]._id);
          }
        } else {
          setError('Campaign not found.');
        }
      } catch (err) {
        setError(err.message || 'Unable to load offer details.');
      } finally {
        setLoading(false);
      }
    }

    if (slug) {
      loadCampaign();
    }
  }, [slug]);

  // Handle Form Submit
  const handleClaimOffer = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      alert('Please enter your full name.');
      return;
    }
    if (!phone.trim()) {
      alert('Please enter your mobile number.');
      return;
    }
    if (!email.trim()) {
      alert('Please enter your email address.');
      return;
    }
    if (!address.trim()) {
      alert('Please enter your location or area address.');
      return;
    }

    try {
      setIsSubmitting(true);
      const payload = {
        slugOrId: slug,
        subOfferId: selectedSubOfferId,
        customerName: name.trim(),
        customerEmail: email.trim(),
        customerPhone: phone.trim(),
        customerAddress: address.trim()
      };

      const res = await apiRequest('/api/redemptions/claim', {
        method: 'POST',
        body: JSON.stringify(payload)
      });

      if (res.success && res.redemption) {
        setRedemptionResult(res.redemption);
      } else {
        alert(res.error || 'Failed to claim offer.');
      }
    } catch (err) {
      alert(err.message || 'Failed to claim offer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyVoucherCode = () => {
    if (redemptionResult?.voucherCode) {
      navigator.clipboard.writeText(redemptionResult.voucherCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  // Loading Screen
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 flex items-center justify-center p-4">
        <div className="text-center space-y-3">
          <Loader2 className="w-8 h-8 animate-spin text-indigo-600 mx-auto" />
          <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
            Loading exclusive offer...
          </p>
        </div>
      </div>
    );
  }

  // Error / Expired Screen
  if (error || !campaign) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white dark:bg-[#111319] border border-zinc-200 dark:border-zinc-800 rounded-2xl p-8 text-center space-y-4 shadow-xl">
          <div className="w-14 h-14 rounded-2xl bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto border border-rose-500/20">
            <AlertCircle className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
            Offer Unavailable
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {error || 'This promotion may have expired or is no longer accepting claims.'}
          </p>
          <button
            onClick={() => navigate('/')}
            className="px-5 py-2.5 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-xs font-semibold hover:opacity-90 transition shadow-sm"
          >
            Go to Homepage
          </button>
        </div>
      </div>
    );
  }

  // Success Confirmation Screen
  if (redemptionResult) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-indigo-50/50 via-white to-slate-50 dark:from-zinc-950 dark:via-[#0e1015] dark:to-zinc-950 py-10 px-4 flex items-center justify-center">
        <div className="max-w-lg w-full space-y-6">
          
          {/* Branded Success Card */}
          <div className="bg-white dark:bg-[#111319] border border-emerald-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden text-center space-y-5">
            {/* Top decorative glow */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-emerald-400 to-indigo-500" />

            <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/20 shadow-sm">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider">
                Voucher Claimed Successfully!
              </span>
              <h1 className="text-2xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
                Congratulations, {redemptionResult.customerName}! 🎉
              </h1>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Your exclusive offer pass for <strong>{campaign.businessName || 'MarketMate Store'}</strong> is ready.
              </p>
            </div>

            {/* Voucher Code Digital Pass Box */}
            <div className="bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-indigo-500/10 dark:from-zinc-900 dark:to-zinc-800/80 border-2 border-dashed border-indigo-400/50 dark:border-indigo-500/30 rounded-2xl p-6 text-center space-y-3 relative">
              <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest block">
                Official Redemption Voucher Code
              </span>

              <div className="text-2xl sm:text-3xl font-mono font-black text-zinc-900 dark:text-white tracking-widest selection:bg-indigo-500 selection:text-white">
                {redemptionResult.voucherCode}
              </div>

              <div className="flex items-center justify-center gap-2 pt-1">
                <button
                  onClick={copyVoucherCode}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-500/20 transition active:scale-95"
                >
                  {copiedCode ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedCode ? 'Copied Code!' : 'Copy Voucher Code'}</span>
                </button>
              </div>

              {redemptionResult.discountSummary && (
                <div className="inline-block mt-2 px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-bold text-xs">
                  Perk: {redemptionResult.discountSummary}
                </div>
              )}
            </div>

            {/* Customer Details Summary */}
            <div className="bg-zinc-50 dark:bg-zinc-900/60 rounded-xl p-4 text-left text-xs space-y-2 border border-zinc-200/70 dark:border-zinc-800">
              <div className="flex justify-between items-center text-zinc-500">
                <span>Campaign:</span>
                <span className="font-semibold text-zinc-800 dark:text-zinc-200">{campaign.name}</span>
              </div>
              <div className="flex justify-between items-center text-zinc-500">
                <span>Offer Selected:</span>
                <span className="font-semibold text-zinc-800 dark:text-zinc-200">{redemptionResult.subOfferTitle}</span>
              </div>
              <div className="flex justify-between items-center text-zinc-500">
                <span>Mobile Number:</span>
                <span className="font-mono text-zinc-800 dark:text-zinc-200">{redemptionResult.customerPhone}</span>
              </div>
              <div className="flex justify-between items-center text-zinc-500">
                <span>Location / Area:</span>
                <span className="text-zinc-800 dark:text-zinc-200">{redemptionResult.customerAddress}</span>
              </div>
              <div className="flex justify-between items-center text-zinc-500">
                <span>Status:</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">Claimed & Ready for Redemption</span>
              </div>
            </div>

            {/* Instructions */}
            <div className="text-xs text-zinc-400 space-y-1">
              <p>📸 Please take a screenshot of this digital pass or save your voucher code.</p>
              <p>Present this code in-store or online at checkout to claim your savings.</p>
            </div>
          </div>

          <div className="text-center text-xs text-zinc-400">
            Powered by <strong>MarketMate</strong> QR Redemption Engine
          </div>

        </div>
      </div>
    );
  }

  // Active Campaign Claim Form Screen
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50/40 via-white to-slate-50 dark:from-zinc-950 dark:via-[#0e1015] dark:to-zinc-950 py-10 px-4">
      <div className="max-w-xl mx-auto space-y-6">

        {/* Store / Brand Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-semibold border border-indigo-500/20">
            <Store className="w-3.5 h-3.5" />
            <span>{campaign.businessName || 'MarketMate Store'}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
            {campaign.name}
          </h1>

          {campaign.description && (
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 max-w-md mx-auto">
              {campaign.description}
            </p>
          )}

          {campaign.expiryDate && (
            <div className="inline-flex items-center gap-1.5 text-xs text-amber-600 dark:text-amber-400 bg-amber-500/10 px-3 py-1 rounded-lg border border-amber-500/20">
              <Clock className="w-3.5 h-3.5" />
              <span>Valid until: {new Date(campaign.expiryDate).toLocaleDateString()}</span>
            </div>
          )}
        </div>

        {/* Available Sub-Offers Selection */}
        {campaign.subOffers && campaign.subOffers.length > 0 && (
          <div className="space-y-2.5">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 block">
              1. Select Your Preferred Offer:
            </label>

            <div className="grid grid-cols-1 gap-2.5">
              {campaign.subOffers.map((sub) => {
                const subId = sub.id || sub._id;
                const isSelected = selectedSubOfferId === subId;
                const discountText =
                  sub.discountType === 'percentage'
                    ? `${sub.discountValue}% OFF`
                    : `₹${sub.discountValue} FLAT DISCOUNT`;

                return (
                  <div
                    key={subId}
                    onClick={() => setSelectedSubOfferId(subId)}
                    className={`p-4 rounded-2xl border-2 transition cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/20 shadow-sm'
                        : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111319] hover:border-zinc-300'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Tag className="w-4 h-4 text-indigo-500" />
                        <h4 className="text-sm font-bold text-zinc-900 dark:text-white">
                          {sub.title}
                        </h4>
                      </div>
                      {sub.description && (
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                          {sub.description}
                        </p>
                      )}
                      <div className="text-[11px] text-zinc-400">
                        {sub.minimumPurchaseAmount && `Min spend: ₹${sub.minimumPurchaseAmount}`}
                        {sub.maximumDiscountAmount && ` • Max discount: ₹${sub.maximumDiscountAmount}`}
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-extrabold text-xs">
                        {discountText}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Customer Information Redemption Form */}
        <div className="bg-white dark:bg-[#111319] border border-zinc-200/80 dark:border-zinc-800/80 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-zinc-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-500" />
              2. Enter Your Details to Claim
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Provide your details below to generate your personalized voucher pass.
            </p>
          </div>

          <form onSubmit={handleClaimOffer} className="space-y-4">
            {/* Full Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-zinc-400" />
                Full Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aarav Sharma"
                className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              />
            </div>

            {/* Mobile Number */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-zinc-400" />
                Mobile / WhatsApp Number *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. +91 98201 11201"
                className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono transition"
              />
            </div>

            {/* Email Address */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-zinc-400" />
                Email Address *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. tsgnitin3@gmail.com"
                className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              />
            </div>

            {/* Location / Area Address */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                Location / Area Address *
              </label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="e.g. Kothrud, Pune (or full street address)"
                className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:opacity-95 text-white font-bold text-sm shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 transition active:scale-[0.99] disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Generating Your Voucher...</span>
                  </>
                ) : (
                  <>
                    <Ticket className="w-4 h-4" />
                    <span>Claim Offer Voucher Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>

            <p className="text-[11px] text-zinc-400 text-center pt-1 flex items-center justify-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Your contact details are encrypted and stored safely.</span>
            </p>
          </form>
        </div>

      </div>
    </div>
  );
}
