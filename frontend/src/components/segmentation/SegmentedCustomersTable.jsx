import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Download,
  UserPlus,
  Send,
  Filter,
  X,
  ChevronLeft,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  Calendar,
  HeartHandshake,
  CheckCircle2
} from 'lucide-react';
import { exportCustomersToExcel } from '@/utils/excelParser';
import { addContact } from '@/services/contactService';
import { toast } from '@/store/useToastStore';
import { useAppStore } from '@/store/useAppStore';

const PAGE_SIZE = 10;

export default function SegmentedCustomersTable({
  customers = [],
  selectedAgeGroup,
  selectedGender,
  selectedArea,
  selectedPersona,
  onResetFilters,
}) {
  const navigate = useNavigate();
  const { setDraftCampaign } = useAppStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isSavingContacts, setIsSavingContacts] = useState(false);
  const [savedContactIds, setSavedContactIds] = useState(new Set());

  // Filter customers based on search and active selections
  const filteredCustomers = useMemo(() => {
    return customers.filter((c) => {
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = c.name?.toLowerCase().includes(q);
        const matchesArea = c.area?.toLowerCase().includes(q);
        const matchesPhone = c.phone?.toLowerCase().includes(q);
        const matchesEmail = c.email?.toLowerCase().includes(q);
        if (!matchesName && !matchesArea && !matchesPhone && !matchesEmail) {
          return false;
        }
      }

      // Age group
      if (selectedAgeGroup && c.ageGroup !== selectedAgeGroup) {
        return false;
      }

      // Gender
      if (selectedGender && c.gender !== selectedGender) {
        return false;
      }

      // Area
      if (selectedArea && c.area !== selectedArea) {
        return false;
      }

      // Persona
      if (selectedPersona && c.segmentTag !== selectedPersona) {
        return false;
      }

      return true;
    });
  }, [customers, searchQuery, selectedAgeGroup, selectedGender, selectedArea, selectedPersona]);

  // Pagination
  const totalPages = Math.ceil(filteredCustomers.length / PAGE_SIZE) || 1;
  const paginatedCustomers = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredCustomers.slice(start, start + PAGE_SIZE);
  }, [filteredCustomers, currentPage]);

  const hasActiveFilters = Boolean(
    searchQuery || selectedAgeGroup || selectedGender || selectedArea || selectedPersona
  );

  // Export to Excel
  const handleExport = async () => {
    try {
      await exportCustomersToExcel(filteredCustomers, `segmented_audience_${Date.now()}.xlsx`);
      toast.success(`Exported ${filteredCustomers.length} segmented customers to Excel!`);
    } catch (err) {
      toast.error('Failed to export to Excel: ' + err.message);
    }
  };

  // Save to Contacts List
  const handleSaveToContacts = async () => {
    if (filteredCustomers.length === 0) return;
    setIsSavingContacts(true);
    try {
      let savedCount = 0;
      for (const c of filteredCustomers) {
        await addContact({
          name: c.name,
          phone: c.phone || '919800000000',
          email: c.email || '',
          tag: c.segmentTag || 'Segmented Cohort',
        });
        savedCount++;
      }
      toast.success(`Added ${savedCount} contacts to your Contacts List!`);
    } catch (err) {
      toast.error('Error saving contacts: ' + err.message);
    } finally {
      setIsSavingContacts(false);
    }
  };

  // Add single customer to contacts
  const handleSingleAddToContact = async (customer) => {
    try {
      await addContact({
        name: customer.name,
        phone: customer.phone || '',
        email: customer.email || '',
        tag: customer.segmentTag || 'Customer Segment',
      });
      setSavedContactIds((prev) => new Set(prev).add(customer.id));
      toast.success('Contact Added', `${customer.name} added to your Contacts List.`);
    } catch (err) {
      toast.error('Failed to add contact', err.message);
    }
  };

  return (
    <div className="bg-white dark:bg-[#111319] rounded-2xl p-6 border border-zinc-200/80 dark:border-zinc-800/80 shadow-sm">
      {/* Header and Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-zinc-100 dark:border-zinc-800/80">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-base text-zinc-900 dark:text-white tracking-tight">
              Customer Cohort Directory
            </h3>
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
              {filteredCustomers.length} of {customers.length} Profiles
            </span>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Browse, filter, export, and trigger targeted offers for this segment
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300 transition"
            >
              <X className="w-3.5 h-3.5" />
              Reset Filters
            </button>
          )}

          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 transition"
          >
            <Download className="w-3.5 h-3.5 text-indigo-500" />
            Export to Excel
          </button>

          <button
            type="button"
            onClick={handleSaveToContacts}
            disabled={isSavingContacts || filteredCustomers.length === 0}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 transition disabled:opacity-50"
          >
            <UserPlus className="w-3.5 h-3.5" />
            {isSavingContacts ? 'Saving...' : 'Save to Contacts List'}
          </button>
        </div>
      </div>

      {/* Active Filter Pills */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 py-3">
          <span className="text-xs font-medium text-zinc-400">Active Filters:</span>
          {selectedAgeGroup && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-medium bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
              Age: {selectedAgeGroup}
            </span>
          )}
          {selectedGender && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-medium bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
              Gender: {selectedGender}
            </span>
          )}
          {selectedArea && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-medium bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20">
              Area: {selectedArea}
            </span>
          )}
          {selectedPersona && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-medium bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">
              Persona: {selectedPersona}
            </span>
          )}
        </div>
      )}

      {/* Search Input Bar */}
      <div className="my-4">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            placeholder="Search by customer name, area, phone number, or email..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-10 pr-4 py-2 text-xs bg-zinc-50/70 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-zinc-200/80 dark:border-zinc-800">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-zinc-50/70 dark:bg-zinc-900/70 text-zinc-500 dark:text-zinc-400 border-b border-zinc-200/70 dark:border-zinc-800">
              <th className="py-2.5 px-3.5 font-semibold text-[11px] uppercase tracking-wider">Customer Name</th>
              <th className="py-2.5 px-3 font-semibold text-[11px] uppercase tracking-wider">Age</th>
              <th className="py-2.5 px-3 font-semibold text-[11px] uppercase tracking-wider">Gender</th>
              <th className="py-2.5 px-3.5 font-semibold text-[11px] uppercase tracking-wider">Area / Location</th>
              <th className="py-2.5 px-3 font-semibold text-[11px] uppercase tracking-wider text-right">Spend (₹)</th>
              <th className="py-2.5 px-3 font-semibold text-[11px] uppercase tracking-wider text-center">Orders</th>
              <th className="py-2.5 px-3 font-semibold text-[11px] uppercase tracking-wider">Persona Tag</th>
              <th className="py-2.5 px-3.5 font-semibold text-[11px] uppercase tracking-wider text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
            {paginatedCustomers.length === 0 ? (
              <tr>
                <td colSpan="8" className="py-8 text-center text-zinc-400">
                  No customers match the current segmentation filters.
                </td>
              </tr>
            ) : (
              paginatedCustomers.map((cust) => {
                const initials = cust.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .substring(0, 2)
                  .toUpperCase();

                return (
                  <tr
                    key={cust.id}
                    className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/40 transition"
                  >
                    <td className="py-2.5 px-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-semibold flex items-center justify-center text-[10px] shrink-0 border border-indigo-500/20">
                          {initials}
                        </div>
                        <div>
                          <div className="font-medium text-zinc-900 dark:text-zinc-100">
                            {cust.name}
                          </div>
                          <div className="text-[11px] text-zinc-400 flex items-center gap-2 font-mono">
                            {cust.phone && <span>{cust.phone}</span>}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-2.5 px-3">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                        {cust.age} yrs {cust.ageGroup ? `(${cust.ageGroup})` : ''}
                      </span>
                    </td>

                    <td className="py-2.5 px-3">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium border ${
                          cust.gender === 'Female'
                            ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20'
                            : cust.gender === 'Male'
                            ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20'
                            : 'bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20'
                        }`}
                      >
                        {cust.gender}
                      </span>
                    </td>

                    <td className="py-2.5 px-3.5">
                      <div className="flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300 font-normal">
                        <MapPin className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                        <span className="truncate max-w-[160px]">{cust.area}</span>
                      </div>
                    </td>

                    <td className="py-2.5 px-3 text-right font-semibold text-zinc-900 dark:text-white font-mono">
                      ₹{cust.spend.toLocaleString('en-IN')}
                    </td>

                    <td className="py-2.5 px-3 text-center text-zinc-600 dark:text-zinc-400 font-mono">
                      {cust.purchases}
                    </td>

                    <td className="py-2.5 px-3">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">
                        {cust.segmentTag}
                      </span>
                    </td>

                    <td className="py-2.5 px-3.5 text-right">
                      {savedContactIds.has(cust.id) ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                          <CheckCircle2 className="w-3 h-3" />
                          Added
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleSingleAddToContact(cust)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-medium bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-100 transition"
                          title="Add to Contact List"
                        >
                          <UserPlus className="w-3 h-3" />
                          Add Contact
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-4 mt-2">
          <div className="text-xs text-zinc-500 dark:text-zinc-400">
            Showing {(currentPage - 1) * PAGE_SIZE + 1} to{' '}
            {Math.min(currentPage * PAGE_SIZE, filteredCustomers.length)} of{' '}
            {filteredCustomers.length} customers
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="p-1 rounded-md border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-medium px-2 text-zinc-700 dark:text-zinc-300">
              Page {currentPage} of {totalPages}
            </span>
            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="p-1 rounded-md border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-40"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
