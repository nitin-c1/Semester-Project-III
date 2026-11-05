import { OfferCampaign } from '../models/OfferCampaign.js';
import { Redemption } from '../models/Redemption.js';
import { Contact } from '../models/Contact.js';
import { sendSingleEmail } from './emailService.js';
import { isEmailConfigured } from '../config/email.js';

/**
 * Generate a unique claim voucher code
 */
function generateVoucherCode(campaignName = 'OFFER') {
  const prefix = campaignName.replace(/[^A-Za-z0-9]/g, '').slice(0, 3).toUpperCase() || 'OFF';
  const random = Math.random().toString(36).substring(2, 7).toUpperCase();
  const timestamp = Date.now().toString(36).slice(-3).toUpperCase();
  return `${prefix}-${random}-${timestamp}`;
}

/**
 * Get campaign by slug or ID for QR scan landing page
 */
export async function getCampaignForScanner(slugOrId) {
  const campaign = await OfferCampaign.findOne({
    $or: [{ redemptionSlug: slugOrId }, { _id: slugOrId.match(/^[0-9a-fA-F]{24}$/) ? slugOrId : null }]
  });

  if (!campaign) {
    throw new Error('Offer campaign not found or link has expired.');
  }

  const doc = campaign.toJSON();
  const now = new Date();
  if (doc.expiryDate && new Date(doc.expiryDate) < now) {
    doc.status = 'Expired';
  }

  return doc;
}

/**
 * Process a customer redemption submission from QR scan
 */
export async function claimOfferRedemption({
  slugOrId,
  subOfferId,
  customerName,
  customerEmail,
  customerPhone,
  customerAddress
}) {
  // Validate required customer information
  if (!customerName || !customerName.trim()) {
    throw new Error('Customer Name is required.');
  }
  if (!customerEmail || !customerEmail.trim()) {
    throw new Error('Customer Email Address is required.');
  }
  if (!customerPhone || !customerPhone.trim()) {
    throw new Error('Customer Mobile Number is required.');
  }
  if (!customerAddress || !customerAddress.trim()) {
    throw new Error('Customer Location / Area Address is required.');
  }

  const campaign = await OfferCampaign.findOne({
    $or: [{ redemptionSlug: slugOrId }, { _id: slugOrId.match(/^[0-9a-fA-F]{24}$/) ? slugOrId : null }]
  });

  if (!campaign) {
    throw new Error('This promotional offer could not be found.');
  }

  const now = new Date();
  if (campaign.status === 'Paused') {
    throw new Error('This campaign is currently paused by the store.');
  }
  if (campaign.expiryDate && new Date(campaign.expiryDate) < now) {
    throw new Error('This offer campaign has expired.');
  }
  if (campaign.maxTotalClaims && campaign.currentClaims >= campaign.maxTotalClaims) {
    throw new Error('All available claim vouchers for this campaign have been redeemed.');
  }

  // Find sub-offer if specified
  let selectedSubOffer = null;
  if (subOfferId && Array.isArray(campaign.subOffers)) {
    selectedSubOffer = campaign.subOffers.id(subOfferId) || campaign.subOffers[0];
  } else if (Array.isArray(campaign.subOffers) && campaign.subOffers.length > 0) {
    selectedSubOffer = campaign.subOffers[0];
  }

  let discountSummary = '';
  if (selectedSubOffer) {
    if (selectedSubOffer.maxClaims && selectedSubOffer.claimedCount >= selectedSubOffer.maxClaims) {
      throw new Error(`The offer "${selectedSubOffer.title}" has reached its maximum claims.`);
    }
    discountSummary = selectedSubOffer.discountType === 'percentage'
      ? `${selectedSubOffer.discountValue}% OFF`
      : `₹${selectedSubOffer.discountValue} OFF`;
  }

  const voucherCode = generateVoucherCode(campaign.name);

  // 1. Create Redemption Document in MongoDB
  const redemption = new Redemption({
    campaignId: campaign._id,
    campaignName: campaign.name,
    subOfferId: selectedSubOffer ? selectedSubOffer._id.toString() : null,
    subOfferTitle: selectedSubOffer ? selectedSubOffer.title : 'General Campaign Offer',
    discountSummary,
    customerName: customerName.trim(),
    customerEmail: customerEmail.trim().toLowerCase(),
    customerPhone: customerPhone.trim(),
    customerAddress: customerAddress.trim(),
    voucherCode,
    status: 'Claimed',
    redeemedAt: new Date()
  });

  const savedRedemption = await redemption.save();

  // 2. Increment counters in OfferCampaign
  campaign.currentClaims = (campaign.currentClaims || 0) + 1;
  if (selectedSubOffer) {
    selectedSubOffer.claimedCount = (selectedSubOffer.claimedCount || 0) + 1;
  }
  await campaign.save();

  // 3. Upsert customer into MongoDB Contact collection
  try {
    await Contact.findOneAndUpdate(
      { phone: customerPhone.trim() },
      {
        name: customerName.trim(),
        email: customerEmail.trim().toLowerCase(),
        phone: customerPhone.trim(),
        area: customerAddress.trim(),
        tag: 'QR Customer',
        source: 'QR Redemption'
      },
      { upsert: true, new: true }
    );
  } catch (contactErr) {
    console.error('Error auto-syncing contact to MongoDB:', contactErr.message);
  }

  // 4. Send Confirmation Email via Nodemailer if email service is active
  if (isEmailConfigured()) {
    try {
      const emailMessage = `Hello ${customerName.trim()}!\n\nYour promotional voucher code for "${campaign.name}" is: ${voucherCode}.\nDiscount: ${discountSummary || 'Special Offer'}\n\nPresent this code at checkout to claim your savings.`;
      await sendSingleEmail({
        to: customerEmail.trim(),
        subject: `🎉 Your Voucher Code for ${campaign.name}: ${voucherCode}`,
        message: emailMessage,
        customerName: customerName.trim(),
        businessName: campaign.businessName || 'MarketMate Store',
        offerCode: voucherCode
      });
      console.log(`📧 Voucher confirmation email sent to ${customerEmail.trim()}`);
    } catch (emailErr) {
      console.warn('Could not send confirmation email:', emailErr.message);
    }
  }

  console.log(`\n🎟️ [NEW QR REDEMPTION CLAIMED]`);
  console.log(` Customer : ${customerName} (${customerEmail})`);
  console.log(` Phone    : ${customerPhone}`);
  console.log(` Address  : ${customerAddress}`);
  console.log(` Campaign : ${campaign.name}`);
  console.log(` Voucher  : ${voucherCode}`);
  console.log(`=========================================\n`);

  return {
    ...savedRedemption.toJSON(),
    businessName: campaign.businessName,
    campaignDescription: campaign.description,
    subOffer: selectedSubOffer ? selectedSubOffer.toJSON() : null
  };
}

/**
 * List all redemptions in MongoDB
 */
export async function getAllRedemptions() {
  return await Redemption.find().sort({ createdAt: -1 });
}
