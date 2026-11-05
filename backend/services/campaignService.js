import { Campaign } from '../models/Campaign.js';

export async function getAllCampaigns() {
  const list = await Campaign.find().sort({ createdAt: -1 });
  return list.map((c) => c.toJSON());
}

export async function createNewCampaign(data) {
  const newCamp = new Campaign({
    title: data.title || 'Promotional Offer',
    prompt: data.prompt || '',
    message: data.message || '',
    channel: data.channel || 'WhatsApp',
    model: data.model || 'OpenRouter AI',
    totalRecipients: data.recipients?.length || 0,
    recipients: data.recipients || [],
    status: data.status || 'Sent',
    scheduleDate: data.scheduleDate || 'Now'
  });

  const saved = await newCamp.save();
  return saved.toJSON();
}

export async function deleteCampaignById(id) {
  const deleted = await Campaign.findByIdAndDelete(id);
  if (!deleted) {
    throw new Error('Campaign not found');
  }
  return true;
}

export async function clearAllCampaignsFromDb() {
  await Campaign.deleteMany({});
  return true;
}
