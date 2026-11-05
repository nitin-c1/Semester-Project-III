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

  // Try calling the proxied /api/generate-offer, fallback to http://localhost:5000 directly if needed
  let response;
  try {
    response = await fetch('/api/generate-offer', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  } catch {
    // If relative proxy fails, attempt direct port 5000
    response = await fetch('http://localhost:5000/api/generate-offer', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok || !data.success) {
    throw new Error(data.error || `Server Error (${response.status})`);
  }

  return data.message;
}

export async function checkBackendHealth() {
  try {
    const res = await fetch('/api/health').catch(() => fetch('http://localhost:5000/api/health'));
    return await res.json();
  } catch {
    return { status: 'offline', hasApiKey: false };
  }
}
