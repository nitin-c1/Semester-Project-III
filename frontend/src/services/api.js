const BASE_URL = '';

/**
 * Standard API request wrapper
 */
export async function apiRequest(endpoint, options = {}) {
  const url = `${BASE_URL}${endpoint}`;
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  try {
    const res = await fetch(url, { ...options, headers });
    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      throw new Error(data.error || `HTTP ${res.status}: ${res.statusText}`);
    }

    return data;
  } catch (err) {
    // If proxy failed, try direct port 5000
    if (!url.startsWith('http://localhost:5000')) {
      const fallbackUrl = `http://localhost:5000${endpoint}`;
      const res = await fetch(fallbackUrl, { ...options, headers });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || `HTTP ${res.status}: ${res.statusText}`);
      }
      return data;
    }
    throw err;
  }
}
