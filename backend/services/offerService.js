import mongoose from 'mongoose';
import { OfferCampaign } from '../models/OfferCampaign.js';

/**
 * Generate a clean URL-friendly redemption slug
 */
function generateSlug(title) {
  const clean = (title || 'offer')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
  const randomSuffix = Math.random().toString(36).substring(2, 7);
  return `${clean}-${randomSuffix}`;
}

/**
 * Validate offer campaign payload
 */
export function validateCampaignPayload(data) {
  const errors = [];
  if (!data.name || !data.name.trim()) {
    errors.push('Campaign name is required');
  }

  if (data.startDate && data.expiryDate) {
    const start = new Date(data.startDate);
    const end = new Date(data.expiryDate);
    if (end < start) {
      errors.push('Campaign expiry date cannot be earlier than start date');
    }
  }

  if (!Array.isArray(data.subOffers) || data.subOffers.length === 0) {
    errors.push('At least one sub-offer is required in a campaign');
  } else {
    data.subOffers.forEach((sub, idx) => {
      if (!sub.title || !sub.title.trim()) {
        errors.push(`Sub-offer #${idx + 1} requires a title`);
      }
      if (sub.discountType === 'percentage') {
        const val = Number(sub.discountValue);
        if (isNaN(val) || val <= 0 || val > 100) {
          errors.push(`Sub-offer #${idx + 1} percentage discount must be between 1 and 100%`);
        }
      } else if (sub.discountType === 'fixed') {
        const val = Number(sub.discountValue);
        if (isNaN(val) || val <= 0) {
          errors.push(`Sub-offer #${idx + 1} fixed discount value must be greater than 0`);
        }
      }
    });
  }

  return errors;
}

export async function getAllOfferCampaigns() {
  const campaigns = await OfferCampaign.find().sort({ createdAt: -1 });
  const now = new Date();

  // Evaluate expired statuses
  return campaigns.map((camp) => {
    const doc = camp.toJSON();
    if (doc.expiryDate && new Date(doc.expiryDate) < now && doc.status === 'Active') {
      doc.status = 'Expired';
    }
    return doc;
  });
}

export async function getOfferCampaignById(idOrSlug) {
  let campaign = null;
  if (mongoose.Types.ObjectId.isValid(idOrSlug)) {
    campaign = await OfferCampaign.findById(idOrSlug);
  }
  if (!campaign) {
    campaign = await OfferCampaign.findOne({ redemptionSlug: idOrSlug });
  }

  if (!campaign) return null;

  const doc = campaign.toJSON();
  const now = new Date();
  if (doc.expiryDate && new Date(doc.expiryDate) < now && doc.status === 'Active') {
    doc.status = 'Expired';
  }
  return doc;
}

export async function createOfferCampaign(data) {
  const validationErrors = validateCampaignPayload(data);
  if (validationErrors.length > 0) {
    throw new Error(validationErrors.join(', '));
  }

  const slug = data.redemptionSlug || generateSlug(data.name);

  const subOffers = (data.subOffers || []).map((sub, idx) => ({
    title: sub.title.trim(),
    description: sub.description?.trim() || '',
    discountType: sub.discountType || 'percentage',
    discountValue: sub.discountValue || 0,
    minimumPurchaseAmount: sub.minimumPurchaseAmount ? Number(sub.minimumPurchaseAmount) : null,
    maximumDiscountAmount: sub.maximumDiscountAmount ? Number(sub.maximumDiscountAmount) : null,
    maxClaims: sub.maxClaims ? Number(sub.maxClaims) : null,
    status: sub.status || 'Active',
    displayOrder: idx + 1
  }));

  const newCampaign = new OfferCampaign({
    businessId: data.businessId || 'biz_default',
    businessName: data.businessName || 'MarketMate Store',
    name: data.name.trim(),
    description: data.description?.trim() || '',
    startDate: data.startDate || null,
    expiryDate: data.expiryDate || null,
    maxTotalClaims: data.maxTotalClaims ? Number(data.maxTotalClaims) : null,
    status: data.status || 'Active',
    redemptionSlug: slug,
    subOffers
  });

  const saved = await newCampaign.save();
  return saved.toJSON();
}

export async function updateOfferCampaign(id, data) {
  const campaign = await OfferCampaign.findById(id);
  if (!campaign) {
    throw new Error('Offer campaign not found');
  }

  if (data.startDate && data.expiryDate) {
    const start = new Date(data.startDate);
    const end = new Date(data.expiryDate);
    if (end < start) {
      throw new Error('Expiry date cannot precede start date');
    }
  }

  if (data.name !== undefined) campaign.name = data.name.trim();
  if (data.description !== undefined) campaign.description = data.description.trim();
  if (data.businessName !== undefined) campaign.businessName = data.businessName;
  if (data.startDate !== undefined) campaign.startDate = data.startDate;
  if (data.expiryDate !== undefined) campaign.expiryDate = data.expiryDate;
  if (data.maxTotalClaims !== undefined) campaign.maxTotalClaims = data.maxTotalClaims ? Number(data.maxTotalClaims) : null;
  if (data.status !== undefined) campaign.status = data.status;

  if (Array.isArray(data.subOffers) && data.subOffers.length > 0) {
    campaign.subOffers = data.subOffers.map((sub, idx) => ({
      title: sub.title?.trim() || 'Special Offer',
      description: sub.description?.trim() || '',
      discountType: sub.discountType || 'percentage',
      discountValue: sub.discountValue || 0,
      minimumPurchaseAmount: sub.minimumPurchaseAmount ? Number(sub.minimumPurchaseAmount) : null,
      maximumDiscountAmount: sub.maximumDiscountAmount ? Number(sub.maximumDiscountAmount) : null,
      maxClaims: sub.maxClaims ? Number(sub.maxClaims) : null,
      status: sub.status || 'Active',
      displayOrder: idx + 1
    }));
  }

  const updated = await campaign.save();
  return updated.toJSON();
}

export async function updateCampaignStatus(id, newStatus) {
  const validStatuses = ['Active', 'Paused', 'Draft', 'Expired'];
  if (!validStatuses.includes(newStatus)) {
    throw new Error(`Invalid status. Must be one of: ${validStatuses.join(', ')}`);
  }

  const campaign = await OfferCampaign.findByIdAndUpdate(
    id,
    { status: newStatus },
    { new: true }
  );

  if (!campaign) {
    throw new Error('Offer campaign not found');
  }

  return campaign.toJSON();
}

export async function deleteOfferCampaign(id) {
  const campaign = await OfferCampaign.findByIdAndDelete(id);
  if (!campaign) {
    throw new Error('Offer campaign not found');
  }
  return true;
}
