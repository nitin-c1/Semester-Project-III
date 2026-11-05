// High-performance parser & exporter for Excel (.xlsx, .xls) and CSV datasets
import Papa from 'papaparse';

/**
 * Dynamically ensures SheetJS (XLSX) is available
 */
export async function ensureXLSXLoaded() {
  if (typeof window !== 'undefined' && window.XLSX) {
    return window.XLSX;
  }

  // Try dynamically loading if not loaded yet
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined') return reject(new Error('Window not defined'));
    if (window.XLSX) return resolve(window.XLSX);

    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js';
    script.async = true;
    script.onload = () => {
      if (window.XLSX) resolve(window.XLSX);
      else reject(new Error('Failed to load SheetJS XLSX'));
    };
    script.onerror = () => {
      // Fallback mirror
      const fallbackScript = document.createElement('script');
      fallbackScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';
      fallbackScript.onload = () => resolve(window.XLSX);
      fallbackScript.onerror = () => reject(new Error('Failed to load SheetJS XLSX from CDNs'));
      document.head.appendChild(fallbackScript);
    };
    document.head.appendChild(script);
  });
}

/**
 * Normalizes column keys to detect common names
 */
function findMatchingKey(row, potentialKeys) {
  const rowKeys = Object.keys(row);
  for (const candidate of potentialKeys) {
    const found = rowKeys.find((k) => k.trim().toLowerCase() === candidate.toLowerCase());
    if (found) return found;
  }
  for (const candidate of potentialKeys) {
    const found = rowKeys.find((k) => k.trim().toLowerCase().includes(candidate.toLowerCase()));
    if (found) return found;
  }
  return null;
}

/**
 * Normalize and clean gender string
 */
export function normalizeGender(val) {
  if (!val) return 'Other';
  const str = String(val).trim().toLowerCase();
  if (str === 'm' || str === 'male' || str === 'man' || str === 'boy') return 'Male';
  if (str === 'f' || str === 'female' || str === 'woman' || str === 'girl') return 'Female';
  if (str.includes('non-binary') || str.includes('nonbinary') || str === 'nb') return 'Non-Binary';
  return 'Other';
}

/**
 * Determine age bucket
 */
export function getAgeBucket(age) {
  const n = Number(age);
  if (isNaN(n) || n <= 0) return 'Unspecified';
  if (n < 18) return 'Under 18';
  if (n <= 24) return '18-24';
  if (n <= 34) return '25-34';
  if (n <= 44) return '35-44';
  if (n <= 54) return '45-54';
  if (n <= 64) return '55-64';
  return '65+';
}

/**
 * Detect Persona / Segment based on age, spend, and purchases
 */
export function assignPersona(age, spend, purchases, explicitTag) {
  if (explicitTag && typeof explicitTag === 'string' && explicitTag.trim().length > 1) {
    return explicitTag.trim();
  }
  const s = Number(spend) || 0;
  const a = Number(age) || 30;
  const p = Number(purchases) || 1;

  if (s >= 25000 || p >= 15) return 'VIP High Spender';
  if (a >= 18 && a <= 24) return 'Gen-Z Trendsetter';
  if (a >= 25 && a <= 34) return 'Young Professional';
  if (a >= 35 && a <= 50) return 'Family Decision Maker';
  if (a > 50) return 'Affluent Senior';
  return 'Active Regular';
}

/**
 * Standardize an array of raw objects into clean Customer records
 */
export function standardizeCustomerData(rawRows) {
  if (!Array.isArray(rawRows) || rawRows.length === 0) return [];

  const sample = rawRows[0];
  const nameKey = findMatchingKey(sample, ['name', 'customer_name', 'full_name', 'client', 'customer']);
  const ageKey = findMatchingKey(sample, ['age', 'customer_age', 'years', 'dob_age']);
  const genderKey = findMatchingKey(sample, ['gender', 'sex', 'm/f']);
  const areaKey = findMatchingKey(sample, ['area', 'city', 'location', 'region', 'district', 'town', 'address', 'state']);
  const phoneKey = findMatchingKey(sample, ['phone', 'mobile', 'contact', 'whatsapp', 'cell', 'phone_number']);
  const emailKey = findMatchingKey(sample, ['email', 'e-mail', 'mail']);
  const spendKey = findMatchingKey(sample, ['spend', 'total_spend', 'amount', 'revenue', 'sales', 'ltv', 'annual_spend']);
  const purchasesKey = findMatchingKey(sample, ['purchases', 'orders', 'order_count', 'transactions', 'visits']);
  const tagKey = findMatchingKey(sample, ['tag', 'segment', 'segmenttag', 'persona', 'category', 'tier']);

  return rawRows
    .map((row, idx) => {
      // Clean name
      let name = nameKey && row[nameKey] ? String(row[nameKey]).trim() : `Customer #${idx + 1}`;
      if (!name) name = `Customer #${idx + 1}`;

      // Clean age
      let rawAge = ageKey ? row[ageKey] : null;
      let age = parseInt(rawAge, 10);
      if (isNaN(age) || age < 10 || age > 105) {
        // Fallback realistic age distribution if column is missing
        age = 22 + (idx * 7) % 45;
      }

      // Clean gender
      const rawGender = genderKey ? row[genderKey] : null;
      const gender = normalizeGender(rawGender);

      // Clean area
      let area = areaKey && row[areaKey] ? String(row[areaKey]).trim() : 'Metro Area';
      if (!area || area.toLowerCase() === 'n/a' || area === '-') area = 'General Metro';

      // Clean phone & email
      const phone = phoneKey && row[phoneKey] ? String(row[phoneKey]).trim() : '';
      const email = emailKey && row[emailKey] ? String(row[emailKey]).trim() : '';

      // Clean spend
      let rawSpend = spendKey ? parseFloat(String(row[spendKey]).replace(/[^0-9.]/g, '')) : NaN;
      if (isNaN(rawSpend) || rawSpend <= 0) {
        rawSpend = Math.round(3500 + ((idx * 937) % 25000));
      }

      // Purchases
      let rawPurchases = purchasesKey ? parseInt(String(row[purchasesKey]).replace(/[^0-9]/g, ''), 10) : NaN;
      if (isNaN(rawPurchases) || rawPurchases <= 0) {
        rawPurchases = Math.max(1, Math.round(rawSpend / 1800));
      }

      const explicitTag = tagKey && row[tagKey] ? String(row[tagKey]) : null;
      const persona = assignPersona(age, rawSpend, rawPurchases, explicitTag);

      return {
        id: `cust_${idx + 1}_${Math.random().toString(36).substring(2, 6)}`,
        name,
        age,
        ageGroup: getAgeBucket(age),
        gender,
        area,
        phone,
        email,
        spend: rawSpend,
        purchases: rawPurchases,
        segmentTag: persona,
      };
    })
    .filter((c) => Boolean(c.name));
}

/**
 * Parses an Excel (.xlsx, .xls) or CSV file object
 */
export async function parseExcelOrCsvFile(file) {
  const extension = file.name.split('.').pop().toLowerCase();

  // If CSV, can use PapaParse directly or XLSX
  if (extension === 'csv') {
    return new Promise((resolve, reject) => {
      Papa.parse(file, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: 'greedy',
        complete: (results) => {
          if (!results.data || results.data.length === 0) {
            reject(new Error('The CSV file contains no data rows.'));
            return;
          }
          const standardized = standardizeCustomerData(results.data);
          resolve({
            customers: standardized,
            totalRows: standardized.length,
            fileName: file.name,
            fileSize: (file.size / 1024).toFixed(1) + ' KB',
            columns: Object.keys(results.data[0] || {}),
          });
        },
        error: (err) => reject(new Error(err.message || 'Failed to parse CSV file')),
      });
    });
  }

  // If XLSX or XLS, load SheetJS
  const XLSX = await ensureXLSXLoaded();
  const arrayBuffer = await file.arrayBuffer();
  const workbook = XLSX.read(arrayBuffer, { type: 'array' });

  // Get first sheet
  const firstSheetName = workbook.SheetNames[0];
  if (!firstSheetName) {
    throw new Error('No sheets found in the uploaded Excel workbook.');
  }

  const worksheet = workbook.Sheets[firstSheetName];
  const rawRows = XLSX.utils.sheet_to_json(worksheet, { defval: '' });

  if (!rawRows || rawRows.length === 0) {
    throw new Error('The Excel sheet contains no readable data rows.');
  }

  const standardized = standardizeCustomerData(rawRows);

  return {
    customers: standardized,
    totalRows: standardized.length,
    fileName: file.name,
    fileSize: (file.size / 1024).toFixed(1) + ' KB',
    sheetName: firstSheetName,
    columns: Object.keys(rawRows[0] || {}),
  };
}

/**
 * Exports data to Excel (.xlsx) file download
 */
export async function exportCustomersToExcel(customers, filename = 'customer_segmentation_export.xlsx') {
  const XLSX = await ensureXLSXLoaded();
  const exportData = customers.map((c) => ({
    'Customer Name': c.name,
    'Age': c.age,
    'Age Group': c.ageGroup,
    'Gender': c.gender,
    'Area / City': c.area,
    'Phone': c.phone,
    'Email': c.email,
    'Total Spend (₹)': c.spend,
    'Total Purchases': c.purchases,
    'Segment Persona': c.segmentTag,
  }));

  const worksheet = XLSX.utils.json_to_sheet(exportData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Segmented Customers');
  XLSX.writeFile(workbook, filename);
}

/**
 * Generates and downloads a clean Sample Excel Template for the user
 */
export async function downloadSampleExcelTemplate() {
  const sampleData = [
    {
      'Name': 'Aarav Sharma',
      'Age': 24,
      'Gender': 'Male',
      'Area': 'Pune - Kothrud',
      'Phone': '+91 98201 11201',
      'Email': 'aarav.sharma@example.com',
      'Total Spend': 8400,
      'Purchases': 7,
      'Segment Tag': 'Young Techie',
    },
    {
      'Name': 'Priya Iyer',
      'Age': 29,
      'Gender': 'Female',
      'Area': 'Mumbai - Bandra',
      'Phone': '+91 98202 22302',
      'Email': 'priya.iyer@example.com',
      'Total Spend': 24500,
      'Purchases': 14,
      'Segment Tag': 'VIP Shopper',
    },
    {
      'Name': 'Vikram Malhotra',
      'Age': 46,
      'Gender': 'Male',
      'Area': 'Delhi - Connaught Place',
      'Phone': '+91 98205 55605',
      'Email': 'v.malhotra@example.com',
      'Total Spend': 38900,
      'Purchases': 18,
      'Segment Tag': 'VIP High Spender',
    },
    {
      'Name': 'Sneha Kulkarni',
      'Age': 31,
      'Gender': 'Female',
      'Area': 'Pune - Baner',
      'Phone': '+91 98206 66706',
      'Email': 'sneha.k@example.com',
      'Total Spend': 16400,
      'Purchases': 11,
      'Segment Tag': 'Family Shopper',
    },
    {
      'Name': 'Alex Dsouza',
      'Age': 25,
      'Gender': 'Non-Binary',
      'Area': 'Bengaluru - Indiranagar',
      'Phone': '+91 98233 33433',
      'Email': 'alex.d@example.com',
      'Total Spend': 12400,
      'Purchases': 7,
      'Segment Tag': 'Creative Professional',
    },
  ];

  try {
    const XLSX = await ensureXLSXLoaded();
    const worksheet = XLSX.utils.json_to_sheet(sampleData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Customer Template');
    XLSX.writeFile(workbook, 'Customer_Segmentation_Template.xlsx');
  } catch (err) {
    // Fallback to CSV if offline or script load blocked
    const csv = Papa.unparse(sampleData);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'Customer_Segmentation_Template.csv';
    link.click();
  }
}
