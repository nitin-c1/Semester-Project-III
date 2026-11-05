import React, { useState, useEffect } from 'react';
import {
  Ticket,
  Plus,
  Search,
  Filter,
  QrCode,
  Calendar,
  Layers,
  Edit3,
  Trash2,
  ExternalLink,
  Copy,
  Check,
  Download,
  AlertCircle,
  Eye,
  PauseCircle,
  PlayCircle,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import {
  getOfferCampaigns,
  createOfferCampaign,
  updateOfferCampaign,
  updateOfferCampaignStatus,
  deleteOfferCampaign,
  getRedemptionUrl
} from '@/services/offerService';
import OfferFormModal from '@/components/offers/OfferFormModal';
import QrCodeModal from '@/components/offers/QrCodeModal';
import OfferDetailsModal from '@/components/offers/OfferDetailsModal';
import { toast } from '@/store/useToastStore';

export default function CreateOfferPage() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Modals state
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState(null);

  const [selectedQrCampaign, setSelectedQrCampaign] = useState(null);
  const [selectedDetailsCampaign, setSelectedDetailsCampaign] = useState(null);

  // Load campaigns from service
  const loadCampaigns = async () => {
    try {
      setLoading(true);
      const data = await getOfferCampaigns();
      setCampaigns(data || []);
    } catch (err) {
      toast.error('Failed to load campaigns', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCampaigns();
  }, []);

  // Save (Create or Update)
  const handleSaveCampaign = async (payload) => {
    if (editingCampaign) {
      const updated = await updateOfferCampaign(editingCampaign.id, payload);
      toast.success('Campaign Updated', `"${payload.name}" updated successfully.`);
    } else {
      const created = await createOfferCampaign(payload);
      toast.success('Campaign Created', `"${payload.name}" created with QR code.`);
      // Automatically open QR modal for new campaign
      if (created) {
        setSelectedQrCampaign(created);
      }
    }
    await loadCampaigns();
    setEditingCampaign(null);
  };

  // Status toggle
  const handleToggleStatus = async (id, nextStatus) => {
    try {
      await updateOfferCampaignStatus(id, nextStatus);
      toast.success('Status Updated', `Campaign is now ${nextStatus}.`);
      await loadCampaigns();
      // If details modal is open, update its state
      if (selectedDetailsCampaign && selectedDetailsCampaign.id === id) {
        setSelectedDetailsCampaign((prev) => ({ ...prev, status: nextStatus }));
      }
    } catch (err) {
      toast.error('Failed to update status', err.message);
    }
  };

  // Delete
  const handleDeleteCampaign = async (id) => {
    try {
      await deleteOfferCampaign(id);
      toast.success('Campaign Deleted', 'Offer campaign removed.');
      await loadCampaigns();
    } catch (err) {
      toast.error('Failed to delete campaign', err.message);
    }
  };

  // Filtering
  const filteredCampaigns = campaigns.filter((c) => {
    const matchesSearch =
      c.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.subOffers?.some((sub) => sub.title?.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesStatus =
      statusFilter === 'All' ? true : c.status?.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  // KPI calculations
  const totalCampaigns = campaigns.length;
  const activeCampaigns = campaigns.filter((c) => c.status === 'Active').length;
  const totalSubOffers = campaigns.reduce((acc, c) => acc + (c.subOffers?.length || 0), 0);

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-20">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-zinc-200/80 dark:border-zinc-800">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[11px] font-semibold uppercase tracking-wider mb-2 border border-indigo-500/20">
            <Ticket className="w-3.5 h-3.5" />
            Smart QR Offer Engine
          </div>
          <h1 className="text-xl md:text-2xl font-bold text-zinc-900 dark:text-white tracking-tight">
            Create Offer
          </h1>
          <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
            Create exclusive offers and distribute them through a single QR code.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingCampaign(null);
            setIsFormModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-white shadow-xs transition shrink-0"
        >
          <Plus className="w-4 h-4" />
          Create New Offer
        </button>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="bg-white dark:bg-[#111319] p-4.5 rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 shadow-xs">
          <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 block mb-1">
            Total Campaigns
          </span>
          <div className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
            {totalCampaigns}
          </div>
          <div className="text-[11px] text-zinc-400 mt-1">
            Registered offer bundles
          </div>
        </div>

        <div className="bg-white dark:bg-[#111319] p-4.5 rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 shadow-xs">
          <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 block mb-1">
            Active QR Campaigns
          </span>
          <div className="text-2xl font-bold tracking-tight text-emerald-600 dark:text-emerald-400">
            {activeCampaigns}
          </div>
          <div className="text-[11px] text-zinc-400 mt-1">
            Ready for customer scanning
          </div>
        </div>

        <div className="bg-white dark:bg-[#111319] p-4.5 rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 shadow-xs">
          <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 block mb-1">
            Configured Sub-Offers
          </span>
          <div className="text-2xl font-bold tracking-tight text-indigo-600 dark:text-indigo-400">
            {totalSubOffers}
          </div>
          <div className="text-[11px] text-zinc-400 mt-1">
            Smart distribution pool items
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search campaigns or sub-offers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3.5 py-2 text-xs font-medium rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111319] text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition"
          />
        </div>

        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1 p-1 bg-zinc-100 dark:bg-zinc-900 rounded-xl border border-zinc-200/80 dark:border-zinc-800 overflow-x-auto">
          {['All', 'Active', 'Paused', 'Draft'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition shrink-0 ${
                statusFilter === status
                  ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-2xs'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Campaigns Listing */}
      {loading ? (
        <div className="py-20 text-center text-xs text-zinc-400">
          Loading offer campaigns...
        </div>
      ) : filteredCampaigns.length === 0 ? (
        /* Polished Empty State */
        <div className="bg-white dark:bg-[#111319] border border-zinc-200/80 dark:border-zinc-800/80 rounded-2xl p-12 text-center shadow-xs">
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto mb-4 border border-indigo-100 dark:border-indigo-900/50">
            <Ticket className="w-7 h-7" />
          </div>
          <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 mb-1">
            {searchQuery || statusFilter !== 'All' ? 'No Matching Campaigns' : 'No Offer Campaigns Yet'}
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-md mx-auto mb-6">
            {searchQuery || statusFilter !== 'All'
              ? 'Try adjusting your search terms or status filters to view existing campaigns.'
              : 'Create your first QR-based campaign to distribute multiple smart sub-offers to customers from a single printed or digital scan.'}
          </p>
          <button
            onClick={() => {
              setEditingCampaign(null);
              setIsFormModalOpen(true);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-white shadow-xs transition"
          >
            <Plus className="w-4 h-4" />
            Create Your First Offer
          </button>
        </div>
      ) : (
        /* Campaign Cards Grid */
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredCampaigns.map((camp) => {
            const subCount = camp.subOffers?.length || 0;
            const statusBadgeColor =
              camp.status === 'Active'
                ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800'
                : camp.status === 'Paused'
                ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800'
                : camp.status === 'Expired'
                ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-800'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-700';

            return (
              <div
                key={camp.id}
                className="bg-white dark:bg-[#111319] border border-zinc-200/80 dark:border-zinc-800/80 rounded-2xl p-5 shadow-xs flex flex-col justify-between space-y-4 hover:border-zinc-300 dark:hover:border-zinc-700 transition"
              >
                <div className="space-y-3">
                  {/* Top row */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${statusBadgeColor}`}>
                          {camp.status}
                        </span>
                        <span className="text-[11px] text-zinc-400 font-medium">
                          Created {new Date(camp.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-zinc-900 dark:text-white pt-1">
                        {camp.name}
                      </h3>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-1">
                        {camp.description || camp.businessName || 'Promotional QR Offer Campaign'}
                      </p>
                    </div>

                    {/* QR Button Trigger & Direct Redeem Link */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => setSelectedQrCampaign(camp)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 border border-indigo-200/80 dark:border-indigo-800/80 transition"
                        title="View Single Campaign QR Code"
                      >
                        <QrCode className="w-3.5 h-3.5" />
                        View QR
                      </button>
                      <a
                        href={`/redeem/${camp.redemptionSlug || camp.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 border border-emerald-200/80 dark:border-emerald-800/80 transition"
                        title="Open Customer QR Redemption Page in New Tab"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Redeem Link
                      </a>
                    </div>
                  </div>

                  {/* Sub-Offers Pills Summary */}
                  <div className="space-y-1.5 pt-1">
                    <div className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 flex items-center justify-between">
                      <span className="flex items-center gap-1">
                        <Layers className="w-3 h-3 text-indigo-500" />
                        {subCount} Sub-Offers in Single QR
                      </span>
                      {camp.maxTotalClaims && (
                        <span className="text-[10px] text-zinc-400">
                          Cap: {camp.maxTotalClaims} Claims
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(camp.subOffers || []).map((sub, idx) => (
                        <span
                          key={sub.id || idx}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200"
                        >
                          <span className="font-bold text-indigo-600 dark:text-indigo-400">
                            {sub.discountType === 'percentage'
                              ? `${sub.discountValue}%`
                              : sub.discountType === 'fixed'
                              ? `₹${sub.discountValue}`
                              : 'Free'}
                          </span>
                          <span className="truncate max-w-[120px]">{sub.title}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Action Footer */}
                <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/60 flex items-center justify-between">
                  <div className="text-[11px] text-zinc-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {camp.startDate ? camp.startDate : 'Anytime'} → {camp.expiryDate ? camp.expiryDate : 'No Expiry'}
                  </div>

                  <div className="flex items-center gap-1.5">
                    {/* Toggle Status */}
                    <button
                      onClick={() => {
                        const next = camp.status === 'Active' ? 'Paused' : 'Active';
                        handleToggleStatus(camp.id, next);
                      }}
                      className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
                      title={camp.status === 'Active' ? 'Pause Campaign' : 'Activate Campaign'}
                    >
                      {camp.status === 'Active' ? (
                        <PauseCircle className="w-4 h-4 text-amber-500" />
                      ) : (
                        <PlayCircle className="w-4 h-4 text-emerald-500" />
                      )}
                    </button>

                    {/* View Details */}
                    <button
                      onClick={() => setSelectedDetailsCampaign(camp)}
                      className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
                      title="Inspect Campaign Details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>

                    {/* Edit */}
                    <button
                      onClick={() => {
                        setEditingCampaign(camp);
                        setIsFormModalOpen(true);
                      }}
                      className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
                      title="Edit Campaign & Sub-Offers"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>

                    {/* Delete */}
                    <button
                      onClick={() => {
                        if (confirm(`Are you sure you want to delete "${camp.name}"?`)) {
                          handleDeleteCampaign(camp.id);
                        }
                      }}
                      className="p-1.5 rounded-lg text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
                      title="Delete Campaign"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Form Modal (Create / Edit) */}
      <OfferFormModal
        isOpen={isFormModalOpen}
        onClose={() => {
          setIsFormModalOpen(false);
          setEditingCampaign(null);
        }}
        initialData={editingCampaign}
        onSave={handleSaveCampaign}
      />

      {/* Dedicated QR Code Modal */}
      <QrCodeModal
        campaign={selectedQrCampaign}
        isOpen={!!selectedQrCampaign}
        onClose={() => setSelectedQrCampaign(null)}
      />

      {/* Campaign Details Inspector Modal */}
      <OfferDetailsModal
        campaign={selectedDetailsCampaign}
        isOpen={!!selectedDetailsCampaign}
        onClose={() => setSelectedDetailsCampaign(null)}
        onEdit={(camp) => {
          setEditingCampaign(camp);
          setIsFormModalOpen(true);
        }}
        onToggleStatus={handleToggleStatus}
        onDelete={handleDeleteCampaign}
      />
    </div>
  );
}
