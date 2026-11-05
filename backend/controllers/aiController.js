import { generateOfferMessage } from '../services/aiService.js';

export async function generateOffer(req, res, next) {
  try {
    const { prompt, tone, channel, businessName, language, scriptStyle, festival } = req.body;
    const message = await generateOfferMessage({
      prompt,
      tone,
      channel,
      businessName,
      language,
      scriptStyle,
      festival
    });
    return res.json({ success: true, message });
  } catch (err) {
    console.error('❌ [AI Generation Error]:', err.message || err);
    return res.status(500).json({ error: err.message || 'Error generating offer message.' });
  }
}
