import React, { useState, useEffect } from 'react';
import {
  X,
  Plus,
  Trash2,
  Calendar,
  Building2,
  Tag,
  Percent,
  CircleDollarSign,
  Gift,
  AlertCircle,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Layers,
  Save,
  Check
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { toast } from '@/store/useToastStore';

export default function OfferFormModal({
  isOpen,
  onClose,
  initialData = null,
  onSave
}) {
  const { business } = useAppStore();

  // Main Campaign State
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [businessName, setBusinessName] = useState(business?.name || 'My Business');
  const [startDate, setStartDate] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [maxTotalClaims, setMaxTotalClaims] = useState('');
  const [status, setStatus] = useState('Active');

  // Sub-offers State (Array)
  const [subOffers, setSubOffers] = useState([
    {
      id: `sub_${Date.now()}_0`,
      title: '10% Welcome Discount',
      description: 'Applicable on first order',
      discountType: 'percentage',
      discountValue: '10',
      minimumPurchaseAmount: '',
      maximumDiscountAmount: '100',
      maxClaims: '',
      status: 'Active',
      validity: { inheritMain: true }
    }
  ]);

  // Form error state
  const [errors, setErrors] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync initialData if editing
  useEffect(() => {
    if (initialData) {
      setName(initialData.name || '');
      setDescription(initialData.description || '');
      setBusinessName(initialData.businessName || business?.name || '');
      setStartDate(initialData.startDate || '');
      setExpiryDate(initialData.expiryDate || '');
      setMaxTotalClaims(initialData.maxTotalClaims ? String(initialData.maxTotalClaims) : '');
      setStatus(initialData.status || 'Active');
      if (initialData.subOffers && initialData.subOffers.length > 0) {
        setSubOffers(
          initialData.subOffers.map((s) => ({
            ...s,
            discountValue: String(s.discountValue || ''),
            minimumPurchaseAmount: s.minimumPurchaseAmount ? String(s.minimumPurchaseAmount) : '',
            maximumDiscountAmount: s.maximumDiscountAmount ? String(s.maximumDiscountAmount) : '',
            maxClaims: s.maxClaims ? String(s.maxClaims) : ''
          }))
        );
      }
    } else {
      // Defaults for new campaign
      setName('');
      setDescription('');
      setBusinessName(business?.name || 'My Business');
      const today = new Date().toISOString().split('T')[0];
      const nextMonth = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      setStartDate(today);
      setExpiryDate(nextMonth);
      setMaxTotalClaims('');
      setStatus('Active');
      setSubOffers([
        {
          id: `sub_${Date.now()}_0`,
          title: '15% Off Everything',
          description: 'Flat 15% off on all items',
          discountType: 'percentage',
          discountValue: '15',
          minimumPurchaseAmount: '299',
          maximumDiscountAmount: '150',
          maxClaims: '',
          status: 'Active',
          validity: { inheritMain: true }
        },
        {
          id: `sub_${Date.now()}_1`,
          title: '₹100 Flat Cashback',
          description: 'Instant discount on orders above ₹499',
          discountType: 'fixed',
          discountValue: '100',
          minimumPurchaseAmount: '499',
          maximumDiscountAmount: '',
          maxClaims: '50',
          status: 'Active',
          validity: { inheritMain: true }
        }
      ]);
    }
    setErrors([]);
  }, [initialData, isOpen, business]);

  if (!isOpen) return null;

  // Add Sub-Offer
  const handleAddSubOffer = () => {
    const newSub = {
      id: `sub_${Date.now()}_${subOffers.length}`,
      title: '',
      description: '',
      discountType: 'percentage',
      discountValue: '20',
      minimumPurchaseAmount: '',
      maximumDiscountAmount: '',
      maxClaims: '',
      status: 'Active',
      validity: { inheritMain: true }
    };
    setSubOffers([...subOffers, newSub]);
  };

  // Remove Sub-Offer
  const handleRemoveSubOffer = (index) => {
    if (subOffers.length <= 1) {
      toast.warning('Sub-Offer Required', 'A campaign must contain at least one sub-offer.');
      return;
    }
    setSubOffers(subOffers.filter((_, i) => i !== index));
  };

  // Update specific sub-offer field
  const handleUpdateSubOffer = (index, field, value) => {
    const updated = [...subOffers];
    updated[index] = { ...updated[index], [field]: value };
    setSubOffers(updated);
  };

  // Validate form
  const validate = () => {
    const errs = [];
    if (!name.trim()) errs.push('Main Campaign Name is required.');
    if (startDate && expiryDate && new Date(expiryDate) < new Date(startDate)) {
      errs.push('Campaign Expiry Date cannot be earlier than Start Date.');
    }
    if (subOffers.length === 0) {
      errs.push('At least one sub-offer is required.');
    } else {
      subOffers.forEach((sub, idx) => {
        if (!sub.title.trim()) {
          errs.push(`Sub-Offer #${idx + 1} requires an Offer Title.`);
        }
        if (sub.discountType === 'percentage') {
          const val = Number(sub.discountValue);
          if (isNaN(val) || val <= 0 || val > 100) {
            errs.push(`Sub-Offer #${idx + 1} percentage discount must be between 1% and 100%.`);
          }
        } else if (sub.discountType === 'fixed') {
          const val = Number(sub.discountValue);
          if (isNaN(val) || val <= 0) {
            errs.push(`Sub-Offer #${idx + 1} discount value must be greater than 0.`);
          }
        }
      });
    }
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      toast.error('Validation Error', validationErrors[0]);
      return;
    }

    setErrors([]);
    setIsSubmitting(true);

    const payload = {
      name: name.trim(),
      description: description.trim(),
      businessName: businessName.trim(),
      startDate: startDate || null,
      expiryDate: expiryDate || null,
      maxTotalClaims: maxTotalClaims ? Number(maxTotalClaims) : null,
      status,
      subOffers: subOffers.map((sub, idx) => ({
        id: sub.id,
        title: sub.title.trim(),
        description: sub.description?.trim() || '',
        discountType: sub.discountType,
        discountValue: sub.discountValue,
        minimumPurchaseAmount: sub.minimumPurchaseAmount ? Number(sub.minimumPurchaseAmount) : null,
        maximumDiscountAmount: sub.maximumDiscountAmount ? Number(sub.maximumDiscountAmount) : null,
        maxClaims: sub.maxClaims ? Number(sub.maxClaims) : null,
        status: sub.status,
        validity: sub.validity || { inheritMain: true },
        displayOrder: idx + 1
      }))
    };

    try {
      await onSave(payload);
      onClose();
    } catch (err) {
      toast.error('Save Failed', err.message || 'Could not save campaign.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-zinc-950/70 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="relative w-full max-w-3xl bg-white dark:bg-[#111319] border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4.5 border-b border-zinc-100 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-900/30">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 border border-indigo-200/60 dark:border-indigo-800/50 mb-1">
              <Sparkles className="w-3 h-3" />
              {initialData ? 'Edit Offer Campaign' : 'Create Main Offer Campaign'}
            </div>
            <h2 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-zinc-50">
              {initialData ? 'Update Campaign & Sub-Offers' : 'Configure Campaign & Custom Sub-Offers'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-7">
          {errors.length > 0 && (
            <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-800 dark:text-rose-200 text-xs space-y-1">
              <div className="font-semibold flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-rose-500" />
                Please correct the following:
              </div>
              <ul className="list-disc list-inside space-y-0.5 text-[11px] text-rose-700 dark:text-rose-300">
                {errors.map((e, idx) => (
                  <li key={idx}>{e}</li>
                ))}
              </ul>
            </div>
          )}

          {/* STEP A: MAIN CAMPAIGN DETAILS */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-zinc-100 dark:border-zinc-800">
              <div className="w-6 h-6 rounded-md bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 flex items-center justify-center text-xs font-bold">
                1
              </div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
                Main Offer / Campaign Details
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                  Campaign Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Diwali Mega Festival Deals or Weekend Flash Sale"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs font-medium rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                  Campaign Description <span className="text-zinc-400 font-normal">(Optional)</span>
                </label>
                <textarea
                  rows={2}
                  placeholder="Describe the occasion, promotion rules, or in-store guidance..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs font-medium rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition resize-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                  Store / Business Name
                </label>
                <div className="relative">
                  <Building2 className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Acme Boutique"
                    className="w-full pl-9 pr-3.5 py-2.5 text-xs font-medium rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                  Campaign Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs font-medium rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition"
                >
                  <option value="Active">Active (Ready to Scan)</option>
                  <option value="Draft">Draft (Save Without Launching)</option>
                  <option value="Paused">Paused (Temporarily Inactive)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                  Start Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs font-medium rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                  Expiry Date
                </label>
                <input
                  type="date"
                  value={expiryDate}
                  min={startDate || undefined}
                  onChange={(e) => setExpiryDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs font-medium rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                  Max Total Claims Cap <span className="text-zinc-400 font-normal">(Optional, leave empty for unlimited)</span>
                </label>
                <input
                  type="number"
                  min="1"
                  placeholder="e.g. 500 total redemptions"
                  value={maxTotalClaims}
                  onChange={(e) => setMaxTotalClaims(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs font-medium rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition"
                />
              </div>
            </div>
          </div>

          {/* STEP B: MULTIPLE CUSTOM SUB-OFFERS */}
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-100 dark:border-zinc-800">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-indigo-600 text-white flex items-center justify-center text-xs font-bold">
                  2
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
                    Custom Sub-Offers ({subOffers.length})
                  </h3>
                  <p className="text-[11px] text-zinc-400">
                    Offers distributed when customers scan this campaign's QR code
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddSubOffer}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 border border-indigo-200/80 dark:border-indigo-800/80 transition shadow-2xs"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Sub-Offer
              </button>
            </div>

            <div className="space-y-4">
              {subOffers.map((sub, index) => (
                <div
                  key={sub.id || index}
                  className="p-4 sm:p-5 rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/40 space-y-4 transition hover:border-zinc-300 dark:hover:border-zinc-700"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200">
                      <Tag className="w-3 h-3 text-indigo-500" />
                      Sub-Offer #{index + 1}
                    </span>

                    <div className="flex items-center gap-2">
                      <select
                        value={sub.status}
                        onChange={(e) => handleUpdateSubOffer(index, 'status', e.target.value)}
                        className="text-[11px] px-2 py-1 rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-medium focus:outline-none"
                      >
                        <option value="Active">Enabled</option>
                        <option value="Disabled">Disabled</option>
                      </select>

                      <button
                        type="button"
                        onClick={() => handleRemoveSubOffer(index)}
                        className="p-1 rounded-md text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
                        title="Remove Sub-Offer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div className="sm:col-span-2">
                      <label className="text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                        Offer Title <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 15% OFF On Total Bill, or Free Dessert"
                        value={sub.title}
                        onChange={(e) => handleUpdateSubOffer(index, 'title', e.target.value)}
                        className="w-full px-3 py-2 text-xs font-medium rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                        Discount Type
                      </label>
                      <select
                        value={sub.discountType}
                        onChange={(e) => handleUpdateSubOffer(index, 'discountType', e.target.value)}
                        className="w-full px-3 py-2 text-xs font-medium rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      >
                        <option value="percentage">Percentage (% OFF)</option>
                        <option value="fixed">Fixed Amount (₹ OFF)</option>
                        <option value="free_item">Free Add-on / Product</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                        {sub.discountType === 'percentage'
                          ? 'Discount Percentage (%) *'
                          : sub.discountType === 'fixed'
                          ? 'Discount Value (₹) *'
                          : 'Item / Perk Name *'}
                      </label>
                      <input
                        type={sub.discountType === 'free_item' ? 'text' : 'number'}
                        min={sub.discountType === 'percentage' ? '1' : '1'}
                        max={sub.discountType === 'percentage' ? '100' : undefined}
                        placeholder={sub.discountType === 'percentage' ? 'e.g. 20' : sub.discountType === 'fixed' ? 'e.g. 150' : 'e.g. Free Cold Coffee'}
                        value={sub.discountValue}
                        onChange={(e) => handleUpdateSubOffer(index, 'discountValue', e.target.value)}
                        className="w-full px-3 py-2 text-xs font-medium rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                        Min. Order Amount (₹) <span className="text-zinc-400 font-normal">(Optional)</span>
                      </label>
                      <input
                        type="number"
                        min="0"
                        placeholder="e.g. 499"
                        value={sub.minimumPurchaseAmount}
                        onChange={(e) => handleUpdateSubOffer(index, 'minimumPurchaseAmount', e.target.value)}
                        className="w-full px-3 py-2 text-xs font-medium rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                        Max Cap (₹) <span className="text-zinc-400 font-normal">(Optional)</span>
                      </label>
                      <input
                        type="number"
                        min="0"
                        placeholder="e.g. 200"
                        value={sub.maximumDiscountAmount}
                        onChange={(e) => handleUpdateSubOffer(index, 'maximumDiscountAmount', e.target.value)}
                        className="w-full px-3 py-2 text-xs font-medium rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>

                    <div className="sm:col-span-3">
                      <label className="text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                        Sub-Offer Terms / Description <span className="text-zinc-400 font-normal">(Optional)</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Valid on dine-in only. Cannot be clubbed with other promos."
                        value={sub.description}
                        onChange={(e) => handleUpdateSubOffer(index, 'description', e.target.value)}
                        className="w-full px-3 py-2 text-xs font-medium rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Save & Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-zinc-100 dark:border-zinc-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-white shadow-xs transition disabled:opacity-50"
            >
              <Save className="w-3.5 h-3.5" />
              {isSubmitting ? 'Saving Campaign...' : initialData ? 'Save Changes' : 'Save Campaign & Generate QR'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
