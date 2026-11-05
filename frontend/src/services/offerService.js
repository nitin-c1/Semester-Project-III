import { apiRequest } from './api';

const STORAGE_KEY = 'bulk_messenger_offers';

function getLocalOffers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Error parsing local offers:', e);
    return [];
  }
}

function saveLocalOffers(offers) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(offers));
  } catch (e) {
    console.error('Error saving local offers:', e);
  }
}

/**
 * Get base redemption URL for QR codes
 */
export function getRedemptionUrl(campaign) {
  if (!campaign) return '';
  const identifier = campaign.redemptionSlug || campaign.id;
  const baseUrl = window.location.origin;
  return `${baseUrl}/redeem/${identifier}`;
}

/**
 * Fetch all offer campaigns (tries backend API first, falls back to local cache)
 */
export async function getOfferCampaigns() {
  try {
    const res = await apiRequest('/api/offers');
    if (res && res.success && Array.isArray(res.campaigns)) {
      saveLocalOffers(res.campaigns);
      return res.campaigns;
    }
  } catch (err) {
    console.warn('Backend /api/offers unavailable, using local cache:', err.message);
  }
  return getLocalOffers();
}

/**
 * Fetch a single offer campaign by ID or slug
 */
export async function getOfferCampaignById(id) {
  try {
    const res = await apiRequest(`/api/offers/${id}`);
    if (res && res.success && res.campaign) {
      return res.campaign;
    }
  } catch (err) {
    console.warn(`Backend /api/offers/${id} unavailable, searching local cache:`, err.message);
  }
  const local = getLocalOffers();
  return local.find((c) => c.id === id || c.redemptionSlug === id) || null;
}

/**
 * Create a new offer campaign with multiple sub-offers
 */
export async function createOfferCampaign(data) {
  let created = null;
  try {
    const res = await apiRequest('/api/offers', {
      method: 'POST',
      body: JSON.stringify(data)
    });
    if (res && res.success && res.campaign) {
      created = res.campaign;
    }
  } catch (err) {
    console.warn('Backend creation failed, creating locally:', err.message);
  }

  // Fallback / sync local cache if backend is unreachable
  if (!created) {
    const id = `camp_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    const slug = (data.name || 'offer')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '') + `-${Math.random().toString(36).substring(2, 7)}`;

    created = {
      id,
      businessId: data.businessId || 'biz_default',
      businessName: data.businessName || 'Business',
      name: data.name.trim(),
      description: data.description?.trim() || '',
      startDate: data.startDate || null,
      expiryDate: data.expiryDate || null,
      maxTotalClaims: data.maxTotalClaims ? Number(data.maxTotalClaims) : null,
      status: data.status || 'Active',
      redemptionSlug: slug,
      subOffers: (data.subOffers || []).map((sub, idx) => ({
        id: `sub_${Date.now()}_${idx}`,
        campaignId: id,
        title: sub.title.trim(),
        description: sub.description?.trim() || '',
        discountType: sub.discountType || 'percentage',
        discountValue: sub.discountValue || 0,
        minimumPurchaseAmount: sub.minimumPurchaseAmount ? Number(sub.minimumPurchaseAmount) : null,
        maximumDiscountAmount: sub.maximumDiscountAmount ? Number(sub.maximumDiscountAmount) : null,
        maxClaims: sub.maxClaims ? Number(sub.maxClaims) : null,
        status: sub.status || 'Active',
        validity: sub.validity || { inheritMain: true },
        displayOrder: idx + 1,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      })),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  }

  const local = getLocalOffers();
  saveLocalOffers([created, ...local.filter((c) => c.id !== created.id)]);
  return created;
}

/**
 * Update an existing offer campaign
 */
export async function updateOfferCampaign(id, updates) {
  let updated = null;
  try {
    const res = await apiRequest(`/api/offers/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    });
    if (res && res.success && res.campaign) {
      updated = res.campaign;
    }
  } catch (err) {
    console.warn(`Backend update failed for ${id}, applying locally:`, err.message);
  }

  const local = getLocalOffers();
  const existing = local.find((c) => c.id === id);

  if (!updated && existing) {
    updated = {
      ...existing,
      ...updates,
      updatedAt: new Date().toISOString()
    };
  }

  if (updated) {
    const nextList = local.map((c) => (c.id === id ? updated : c));
    saveLocalOffers(nextList);
  }

  return updated;
}

/**
 * Update campaign status (Active, Paused, Draft, Expired)
 */
export async function updateOfferCampaignStatus(id, status) {
  try {
    const res = await apiRequest(`/api/offers/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    });
    if (res && res.success && res.campaign) {
      const local = getLocalOffers().map((c) => (c.id === id ? res.campaign : c));
      saveLocalOffers(local);
      return res.campaign;
    }
  } catch (err) {
    console.warn(`Backend status update failed for ${id}:`, err.message);
  }

  const local = getLocalOffers();
  const target = local.find((c) => c.id === id);
  if (target) {
    target.status = status;
    target.updatedAt = new Date().toISOString();
    saveLocalOffers(local);
    return target;
  }
  return null;
}

/**
 * Delete an offer campaign
 */
export async function deleteOfferCampaign(id) {
  try {
    await apiRequest(`/api/offers/${id}`, { method: 'DELETE' });
  } catch (err) {
    console.warn(`Backend delete failed for ${id}, removing from local:`, err.message);
  }

  const local = getLocalOffers();
  const filtered = local.filter((c) => c.id !== id);
  saveLocalOffers(filtered);
  return true;
}
