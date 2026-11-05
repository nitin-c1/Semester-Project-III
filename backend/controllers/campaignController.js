import {
  getAllCampaigns,
  createNewCampaign,
  deleteCampaignById,
  clearAllCampaignsFromDb
} from '../services/campaignService.js';

export async function getCampaigns(req, res) {
  try {
    const campaigns = await getAllCampaigns();
    return res.json({ success: true, campaigns });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

export async function createCampaign(req, res) {
  try {
    const campaign = await createNewCampaign(req.body);
    return res.json({ success: true, campaign });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

export async function deleteCampaign(req, res) {
  try {
    const { id } = req.params;
    await deleteCampaignById(id);
    return res.json({ success: true, message: 'Campaign deleted' });
  } catch (err) {
    return res.status(404).json({ success: false, error: err.message });
  }
}

export async function clearAll(req, res) {
  try {
    await clearAllCampaignsFromDb();
    return res.json({ success: true, message: 'All campaigns cleared' });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}
