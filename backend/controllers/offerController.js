import {
  getAllOfferCampaigns,
  getOfferCampaignById,
  createOfferCampaign,
  updateOfferCampaign,
  updateCampaignStatus,
  deleteOfferCampaign
} from '../services/offerService.js';

export async function getOffers(req, res) {
  try {
    const campaigns = await getAllOfferCampaigns();
    return res.json({ success: true, count: campaigns.length, campaigns });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

export async function getOfferById(req, res) {
  try {
    const { id } = req.params;
    const campaign = await getOfferCampaignById(id);
    if (!campaign) {
      return res.status(404).json({ success: false, error: 'Offer campaign not found' });
    }
    return res.json({ success: true, campaign });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

export async function createOffer(req, res) {
  try {
    const campaign = await createOfferCampaign(req.body);
    return res.status(201).json({ success: true, campaign });
  } catch (err) {
    return res.status(400).json({ success: false, error: err.message });
  }
}

export async function updateOffer(req, res) {
  try {
    const { id } = req.params;
    const campaign = await updateOfferCampaign(id, req.body);
    return res.json({ success: true, campaign });
  } catch (err) {
    return res.status(400).json({ success: false, error: err.message });
  }
}

export async function updateStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!status) {
      return res.status(400).json({ success: false, error: 'Status is required' });
    }
    const campaign = await updateCampaignStatus(id, status);
    return res.json({ success: true, campaign });
  } catch (err) {
    return res.status(400).json({ success: false, error: err.message });
  }
}

export async function deleteOffer(req, res) {
  try {
    const { id } = req.params;
    await deleteOfferCampaign(id);
    return res.json({ success: true, message: 'Campaign deleted successfully' });
  } catch (err) {
    return res.status(404).json({ success: false, error: err.message });
  }
}
