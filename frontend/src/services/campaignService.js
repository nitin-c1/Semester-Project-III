import { apiRequest } from './api';

export async function getCampaigns() {
  try {
    const res = await apiRequest('/api/campaigns');
    if (res.success && Array.isArray(res.campaigns)) {
      return res.campaigns;
    }
    return [];
  } catch (err) {
    console.error('Error fetching campaigns from MongoDB:', err.message);
    return [];
  }
}

export async function getCampaignById(id) {
  const all = await getCampaigns();
  return all.find((c) => c.id === id || c._id === id) || null;
}

export async function createCampaign(campaignData) {
  const payload = {
    title: campaignData.title || 'Promotional Offer',
    prompt: campaignData.prompt || '',
    message: campaignData.message || '',
    channel: campaignData.channel || 'WhatsApp',
    model: campaignData.model || 'OpenRouter AI',
    totalRecipients: campaignData.recipients?.length || 0,
    recipients: campaignData.recipients || [],
    status: campaignData.status || 'Sent',
    scheduleDate: campaignData.scheduleDate || 'Now'
  };

  const res = await apiRequest('/api/campaigns', {
    method: 'POST',
    body: JSON.stringify(payload)
  });

  return res.campaign;
}

export async function deleteCampaign(id) {
  await apiRequest(`/api/campaigns/${id}`, {
    method: 'DELETE'
  });
  return true;
}

export async function clearAllCampaigns() {
  await apiRequest('/api/campaigns', {
    method: 'DELETE'
  });
  return [];
}

/**
 * Generate a WhatsApp Web click-to-chat URL for an individualized personalized message
 */
export function getWhatsAppUrl(phone, personalizedMessage) {
  if (!phone) return null;
  const clean = phone.replace(/[^0-9]/g, '');
  return `https://wa.me/${clean}?text=${encodeURIComponent(personalizedMessage)}`;
}
