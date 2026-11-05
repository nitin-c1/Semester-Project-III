import React, { useState, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import {
  getContacts,
  addContact,
  updateContact,
  deleteContact,
  clearAllContacts,
  importValidContacts,
  parseContactsCsv,
  exportContactsToCsv,
  loadSampleContacts
} from '@/services/contactService';
import { toast } from '@/store/useToastStore';
import {
  Users,
  PlusCircle,
  Upload,
  Download,
  Trash2,
  Edit2,
  Search,
  CheckCircle2,
  AlertCircle,
  Phone,
  Mail,
  Tag,
  X,
  FileSpreadsheet,
  RotateCcw
} from 'lucide-react';

export default function ContactsPage() {
  const [contacts, setContacts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Add / Edit Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formTag, setFormTag] = useState('General');

  // CSV Import Modal state
  const [isCsvModalOpen, setIsCsvModalOpen] = useState(false);
  const [csvResult, setCsvResult] = useState(null);
  const [isParsing, setIsParsing] = useState(false);

  useEffect(() => {
    loadContacts();
  }, []);

  async function loadContacts() {
    setIsLoading(true);
    try {
      const list = await getContacts();
      setContacts(list);
    } finally {
      setIsLoading(false);
    }
  }

  // Open modal for new contact
  const handleOpenAdd = () => {
    setEditingId(null);
    setFormName('');
    setFormPhone('');
    setFormEmail('');
    setFormTag('General');
    setIsModalOpen(true);
  };

  // Open modal for editing
  const handleOpenEdit = (contact) => {
    setEditingId(contact.id);
    setFormName(contact.name || '');
    setFormPhone(contact.phone || '');
    setFormEmail(contact.email || '');
    setFormTag(contact.tag || 'General');
    setIsModalOpen(true);
  };

  // Submit Add / Edit
  const handleSubmitForm = async (e) => {
    e.preventDefault();
    if (!formName.trim()) {
      toast.error('Name required', 'Please provide a contact name.');
      return;
    }
    if (!formPhone.trim() && !formEmail.trim()) {
      toast.error('Contact details required', 'Please provide either a phone number or an email.');
      return;
    }

    if (editingId) {
      await updateContact(editingId, {
        name: formName.trim(),
        phone: formPhone.trim(),
        email: formEmail.trim(),
        tag: formTag.trim()
      });
      toast.success('Contact Updated', `Updated details for ${formName}.`);
    } else {
      await addContact({
        name: formName.trim(),
        phone: formPhone.trim(),
        email: formEmail.trim(),
        tag: formTag.trim()
      });
      toast.success('Contact Added', `Added ${formName} to contact list.`);
    }

    setIsModalOpen(false);
    loadContacts();
  };

  // Delete contact
  const handleDelete = async (id, name) => {
    if (confirm(`Are you sure you want to delete ${name || 'this contact'}?`)) {
      await deleteContact(id);
      loadContacts();
      toast.info('Deleted', 'Contact removed from list.');
    }
  };

  // Clear all
  const handleClearAll = async () => {
    if (confirm('Clear all contacts from your list? This cannot be undone.')) {
      await clearAllContacts();
      setContacts([]);
      toast.info('Cleared', 'All contacts removed.');
    }
  };

  // CSV Dropzone
  const onDrop = async (acceptedFiles) => {
    if (acceptedFiles.length === 0) return;
    setIsParsing(true);
    try {
      const parsed = await parseContactsCsv(acceptedFiles[0]);
      setCsvResult(parsed);
      toast.info('CSV Analyzed', `Found ${parsed.summary.validCount} valid contacts.`);
    } catch (err) {
      toast.error('Failed to parse CSV', err.message);
    } finally {
      setIsParsing(false);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'text/csv': ['.csv'] },
    maxFiles: 1
  });

  const handleConfirmImport = async () => {
    if (!csvResult?.valid?.length) return;
    await importValidContacts(csvResult.valid);
    setIsCsvModalOpen(false);
    setCsvResult(null);
    loadContacts();
    toast.success('Import Successful', `Added ${csvResult.valid.length} contacts to your list.`);
  };

  // Filter contacts by search query
  const filtered = contacts.filter((c) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      c.name?.toLowerCase().includes(q) ||
      c.phone?.toLowerCase().includes(q) ||
      c.email?.toLowerCase().includes(q) ||
      c.tag?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="max-w-6xl mx-auto space-y-5 pb-16">
      {/* Top Banner & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-zinc-200/80 dark:border-zinc-800">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[11px] font-semibold uppercase tracking-wider mb-2 border border-indigo-500/20">
            <Users className="w-3.5 h-3.5" /> Audience Directory
          </div>
          <h1 className="text-xl md:text-2xl font-semibold text-zinc-900 dark:text-white tracking-tight">
            Customer Contacts
          </h1>
          <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
            Real customer directory used for AI bulk offer broadcasts ({contacts.length} total)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {contacts.length === 0 && (
            <button
              onClick={() => {
                loadSampleContacts();
                loadContacts();
                toast.info('Samples Loaded', 'Loaded 3 sample contacts for testing.');
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition"
            >
              Load 3 Test Contacts
            </button>
          )}

          <button
            onClick={() => setIsCsvModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition shadow-sm"
          >
            <Upload className="w-3.5 h-3.5" />
            Import CSV
          </button>

          {contacts.length > 0 && (
            <button
              onClick={() => exportContactsToCsv(contacts)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              Export CSV
            </button>
          )}

          <button
            onClick={handleOpenAdd}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-100 shadow-sm transition"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            Add Customer
          </button>
        </div>
      </div>

      {/* Search & Stats Bar */}
      <div className="bg-white dark:bg-[#111319] border border-zinc-200/80 dark:border-zinc-800/80 rounded-xl p-3.5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by name, phone, email, or tag..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-4 py-1.5 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        {contacts.length > 0 && (
          <div className="flex items-center gap-3 text-xs text-zinc-500">
            <span>Showing {filtered.length} of {contacts.length}</span>
            <button
              onClick={handleClearAll}
              className="text-rose-600 hover:text-rose-500 font-medium text-xs"
            >
              Clear All
            </button>
          </div>
        )}
      </div>

      {/* Contacts List / Empty State */}
      {isLoading ? (
        <div className="py-16 text-center text-xs text-zinc-400">Loading contacts...</div>
      ) : contacts.length === 0 ? (
        <div className="bg-white dark:bg-[#111319] border border-zinc-200/80 dark:border-zinc-800/80 rounded-2xl p-12 text-center space-y-4 shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto border border-indigo-500/20">
            <Users className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">
              No contacts saved yet
            </h3>
            <p className="text-xs text-zinc-400 max-w-md mx-auto">
              Add your customers manually or import a CSV file with your contact numbers. All fake demo data has been cleared.
            </p>
          </div>
          <div className="flex items-center justify-center gap-2 pt-2">
            <button
              onClick={handleOpenAdd}
              className="px-4 py-2 rounded-lg bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-medium text-xs hover:bg-zinc-800 dark:hover:bg-zinc-100 shadow-sm transition"
            >
              + Add First Customer
            </button>
            <button
              onClick={() => setIsCsvModalOpen(true)}
              className="px-4 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-medium text-xs hover:bg-zinc-200 dark:hover:bg-zinc-700 transition"
            >
              Import CSV File
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white dark:bg-[#111319] border border-zinc-200/80 dark:border-zinc-800/80 rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-zinc-50/70 dark:bg-zinc-900/70 text-zinc-500 dark:text-zinc-400 uppercase tracking-wider font-semibold text-[11px] border-b border-zinc-200/70 dark:border-zinc-800">
                <tr>
                  <th className="py-2.5 px-4">Name</th>
                  <th className="py-2.5 px-4">Phone / WhatsApp</th>
                  <th className="py-2.5 px-4">Email</th>
                  <th className="py-2.5 px-4">Tag</th>
                  <th className="py-2.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
                {filtered.map((c) => (
                  <tr key={c.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/40 transition">
                    <td className="py-2.5 px-4 font-medium text-zinc-900 dark:text-white">
                      {c.name}
                    </td>
                    <td className="py-2.5 px-4 text-zinc-600 dark:text-zinc-300">
                      {c.phone ? (
                        <span className="flex items-center gap-1.5 font-mono text-[11px]">
                          <Phone className="w-3.5 h-3.5 text-zinc-400" />
                          {c.phone}
                        </span>
                      ) : (
                        <span className="text-zinc-400 italic">—</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                      {c.email ? (
                        <span className="flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-slate-400" />
                          {c.email}
                        </span>
                      ) : (
                        <span className="text-slate-400 italic">—</span>
                      )}
                    </td>
                    <td className="py-2.5 px-4">
                      <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                        {c.tag || 'General'}
                      </span>
                    </td>
                    <td className="py-2.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => handleOpenEdit(c)}
                          className="p-1 rounded-md text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
                          title="Edit"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(c.id, c.name)}
                          className="p-1 rounded-md text-zinc-400 hover:text-rose-600 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add / Edit Contact Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-white dark:bg-[#111319] border border-zinc-200 dark:border-zinc-800 rounded-2xl w-full max-w-md p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800/80">
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">
                {editingId ? 'Edit Customer Contact' : 'Add New Customer'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitForm} className="space-y-3">
              <div>
                <label className="text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                  Customer Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Johnson"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                  Phone / WhatsApp Number
                </label>
                <input
                  type="text"
                  placeholder="e.g. +1 555-0199 or +91 98230..."
                  value={formPhone}
                  onChange={(e) => setFormPhone(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="e.g. customer@example.com"
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 block mb-1">
                  Group / Tag
                </label>
                <input
                  type="text"
                  placeholder="e.g. VIP, Regular, Wholesale, Lead"
                  value={formTag}
                  onChange={(e) => setFormTag(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg text-xs font-medium bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-100 transition shadow-sm"
                >
                  {editingId ? 'Save Changes' : 'Add Contact'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CSV Import Modal */}
      {isCsvModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-white dark:bg-[#111319] border border-zinc-200 dark:border-zinc-800 rounded-2xl w-full max-w-lg p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800/80">
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-white flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-indigo-500" />
                Import Contacts from CSV
              </h3>
              <button
                onClick={() => {
                  setIsCsvModalOpen(false);
                  setCsvResult(null);
                }}
                className="p-1 rounded-lg text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {!csvResult ? (
              <div
                {...getRootProps()}
                className={`border border-dashed rounded-xl p-8 text-center cursor-pointer transition ${
                  isDragActive
                    ? 'border-indigo-500 bg-indigo-500/5'
                    : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-400'
                }`}
              >
                <input {...getInputProps()} />
                <Upload className="w-6 h-6 text-indigo-500 mx-auto mb-2" />
                <p className="text-xs font-medium text-zinc-800 dark:text-zinc-200">
                  {isParsing ? 'Analyzing CSV...' : 'Drag & drop your CSV file here, or click to browse'}
                </p>
                <p className="text-[11px] text-zinc-400 mt-1">
                  Columns like "Full Name", "Phone", "Email", and "Tag" are auto-detected.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-800 dark:text-emerald-300">
                  Found <span className="font-semibold">{csvResult.summary.validCount}</span> valid contacts ready to import.
                </div>

                <div className="max-h-48 overflow-y-auto border border-zinc-200 dark:border-zinc-800 rounded-lg divide-y divide-zinc-100 dark:divide-zinc-800 text-xs">
                  {csvResult.valid.slice(0, 10).map((row, idx) => (
                    <div key={idx} className="p-2.5 flex justify-between">
                      <span className="font-medium text-zinc-800 dark:text-zinc-200">{row.name}</span>
                      <span className="text-zinc-400 font-mono text-[11px]">{row.phone || row.email}</span>
                    </div>
                  ))}
                  {csvResult.valid.length > 10 && (
                    <div className="p-2 text-center text-zinc-400 text-[11px]">
                      + {csvResult.valid.length - 10} more rows
                    </div>
                  )}
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    onClick={() => setCsvResult(null)}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
                  >
                    Select Another File
                  </button>
                  <button
                    onClick={handleConfirmImport}
                    className="px-4 py-1.5 rounded-lg text-xs font-medium bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-100 transition shadow-sm"
                  >
                    Confirm & Import {csvResult.valid.length} Contacts
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
