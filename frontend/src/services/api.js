const BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');

/**
 * Standard API request wrapper.
 * Uses VITE_API_BASE_URL when set (split deployment), same-origin /api otherwise,
 * and falls back to localhost:5000 only during local development.
 */
export async function apiRequest(endpoint, options = {}) {
  const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const url = `${BASE_URL}${normalizedEndpoint}`;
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
    // Only fall back to direct port 5000 in local development when no explicit API URL is set
    if (import.meta.env.DEV && !BASE_URL && !url.startsWith('http://localhost:5000')) {
      const fallbackUrl = `http://localhost:5000${normalizedEndpoint}`;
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
