import {
  getCampaignForScanner,
  claimOfferRedemption,
  getAllRedemptions
} from '../services/redemptionService.js';

export async function getCampaignBySlug(req, res) {
  try {
    const { slug } = req.params;
    const campaign = await getCampaignForScanner(slug);
    return res.json({ success: true, campaign });
  } catch (err) {
    return res.status(404).json({ success: false, error: err.message });
  }
}

export async function claimOffer(req, res) {
  try {
    const {
      slugOrId,
      subOfferId,
      customerName,
      customerEmail,
      customerPhone,
      customerAddress
    } = req.body;

    const result = await claimOfferRedemption({
      slugOrId,
      subOfferId,
      customerName,
      customerEmail,
      customerPhone,
      customerAddress
    });

    return res.status(201).json({ success: true, redemption: result });
  } catch (err) {
    console.error('❌ [Claim Offer Error]:', err.message);
    return res.status(400).json({ success: false, error: err.message });
  }
}

export async function getRedemptions(req, res) {
  try {
    const redemptions = await getAllRedemptions();
    return res.json({ success: true, count: redemptions.length, redemptions });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}
