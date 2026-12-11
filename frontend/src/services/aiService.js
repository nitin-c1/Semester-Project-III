import { apiRequest } from './api';

// Frontend AI Service calling the Backend API
export async function generateOfferMessage({
  prompt,
  tone = 'Friendly & Warm',
  channel = 'WhatsApp',
  businessName = 'Our Store',
  language = 'English',
  scriptStyle = 'Native',
  festival = 'None'
}) {
  if (!prompt || !prompt.trim()) {
    throw new Error('Please enter a prompt describing your offer.');
  }

  const payload = {
    prompt: prompt.trim(),
    tone,
    channel,
    businessName,
    language,
    scriptStyle,
    festival
  };

  const data = await apiRequest('/api/generate-offer', {
    method: 'POST',
    body: JSON.stringify(payload)
  });

  if (!data?.success) {
    throw new Error(data?.error || 'Failed to generate offer message.');
  }

  return data.message;
}

export async function checkBackendHealth() {
  try {
    return await apiRequest('/api/health');
  } catch {
    return { status: 'offline', hasApiKey: false };
  }
}
