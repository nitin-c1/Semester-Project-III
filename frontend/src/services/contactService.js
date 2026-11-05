import Papa from 'papaparse';
import { apiRequest } from './api';

export const DEFAULT_CUSTOMER_EMAIL = 'tsgnitin3@gmail.com';

/**
 * Fetch all contacts from MongoDB
 */
export async function getContacts() {
  try {
    const res = await apiRequest('/api/contacts');
    if (res.success && Array.isArray(res.contacts)) {
      return res.contacts;
    }
    return [];
  } catch (err) {
    console.error('Error fetching contacts from DB:', err.message);
    return [];
  }
}

/**
 * Add a new contact to MongoDB
 */
export async function addContact(contactData) {
  const payload = {
    name: contactData.name?.trim() || 'Customer',
    phone: contactData.phone?.trim() || '',
    email: contactData.email?.trim() || DEFAULT_CUSTOMER_EMAIL,
    area: contactData.area?.trim() || contactData.location || '',
    tag: contactData.tag?.trim() || 'General',
    source: 'Manual'
  };

  const res = await apiRequest('/api/contacts', {
    method: 'POST',
    body: JSON.stringify(payload)
  });

  return res.contact;
}

/**
 * Update an existing contact in MongoDB
 */
export async function updateContact(id, updates) {
  const res = await apiRequest(`/api/contacts/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates)
  });
  return res.contact;
}

/**
 * Delete a contact from MongoDB
 */
export async function deleteContact(id) {
  await apiRequest(`/api/contacts/${id}`, {
    method: 'DELETE'
  });
  return true;
}

/**
 * Clear all contacts from MongoDB
 */
export async function clearAllContacts() {
  await apiRequest('/api/contacts', {
    method: 'DELETE'
  });
  return [];
}

/**
 * Batch import contacts array into MongoDB
 */
export async function importValidContacts(contactsArray) {
  const res = await apiRequest('/api/contacts/batch', {
    method: 'POST',
    body: JSON.stringify({ contacts: contactsArray })
  });
  return res.contacts;
}

/**
 * Parse CSV file into contacts with column auto-detection
 */
export function parseContactsCsv(file) {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const headers = results.meta.fields || [];
        const rows = results.data;

        // Auto-detect columns
        const mapping = {
          name: headers.find((h) => /name|full|customer/i.test(h)) || headers[0] || '',
          phone: headers.find((h) => /phone|mobile|tel|contact|whatsapp/i.test(h)) || '',
          email: headers.find((h) => /email|mail/i.test(h)) || '',
          area: headers.find((h) => /area|location|city|address/i.test(h)) || '',
          tag: headers.find((h) => /tag|category|group|type/i.test(h)) || ''
        };

        const valid = [];
        const invalid = [];

        rows.forEach((row, index) => {
          const name = (row[mapping.name] || '').trim();
          const phone = mapping.phone ? (row[mapping.phone] || '').trim() : '';
          const email = mapping.email ? (row[mapping.email] || '').trim() : DEFAULT_CUSTOMER_EMAIL;
          const area = mapping.area ? (row[mapping.area] || '').trim() : '';
          const tag = mapping.tag ? (row[mapping.tag] || '').trim() : 'CSV Import';

          if (!name && !phone && !email) {
            return; // Skip completely empty row
          }

          if (!phone && !email) {
            invalid.push({ rowNumber: index + 2, data: row, reason: 'Missing both phone and email' });
          } else {
            valid.push({
              name: name || `Contact ${index + 1}`,
              phone: phone,
              email: email || DEFAULT_CUSTOMER_EMAIL,
              area: area,
              tag: tag || 'Imported'
            });
          }
        });

        resolve({
          headers,
          valid,
          invalid,
          summary: {
            totalRows: rows.length,
            validCount: valid.length,
            invalidCount: invalid.length
          }
        });
      },
      error: (err) => reject(err)
    });
  });
}

/**
 * Export current contacts to a downloadable CSV
 */
export function exportContactsToCsv(contacts = []) {
  const csvContent = Papa.unparse(
    contacts.map((c) => ({
      'Full Name': c.name,
      'Phone Number': c.phone,
      'Email Address': c.email,
      'Area / Address': c.area || '',
      'Tag / Group': c.tag,
      'Date Added': c.createdAt ? new Date(c.createdAt).toLocaleDateString() : ''
    }))
  );

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `customer_contacts_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Helper to add starter contacts into MongoDB with tsgnitin3@gmail.com
 */
export async function loadSampleContacts() {
  const samples = [
    {
      name: 'Alex Johnson',
      phone: '+1 555-234-5678',
      email: DEFAULT_CUSTOMER_EMAIL,
      area: 'Metro Central',
      tag: 'VIP Customer'
    },
    {
      name: 'Sarah Connor',
      phone: '+1 555-876-5432',
      email: DEFAULT_CUSTOMER_EMAIL,
      area: 'Downtown',
      tag: 'Regular'
    },
    {
      name: 'David Miller',
      phone: '+1 555-432-1098',
      email: DEFAULT_CUSTOMER_EMAIL,
      area: 'West End',
      tag: 'New Lead'
    }
  ];
  return await importValidContacts(samples);
}
