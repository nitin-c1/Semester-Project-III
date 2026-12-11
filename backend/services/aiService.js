import { openRouterConfig } from '../config/openrouter.js';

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
    throw new Error('Please provide a prompt describing your offer.');
  }

  const apiKey = openRouterConfig.apiKey;
  if (!apiKey) {
    throw new Error('OpenRouter API key is not configured in backend/.env.');
  }

  // 1. Language & Script Instructions
  let scriptName = `${language} script`;
  if (language === 'Hindi' || language === 'Marathi') scriptName = 'Devanagari script';
  if (language === 'Gujarati') scriptName = 'Gujarati script (ગુજરાતી લિપિ)';
  if (language === 'Tamil') scriptName = 'Tamil script (தமிழ்)';
  if (language === 'Telugu') scriptName = 'Telugu script (తెలుగు)';
  if (language === 'Bengali') scriptName = 'Bengali script (বাংলা)';

  let languageInstruction = '';
  if (language === 'English') {
    languageInstruction = 'Language: English. Write in natural, engaging, modern English.';
  } else if (scriptStyle === 'Roman') {
    let exampleText = 'conversational Roman script';
    if (language === 'Hindi') {
      exampleText = 'Hinglish (e.g. "Namaste {{name}}! Diwali ki shubhkaamnayein! Aapke liye flat 20% discount...")';
    } else if (language === 'Marathi') {
      exampleText = 'Minglish / Roman Marathi (e.g. "Namaskar {{name}}! Diwali chya hardik shubheccha! Aamchya dukanat vishesh offer...")';
    } else if (language === 'Gujarati') {
      exampleText = 'Gujlish / Roman Gujarati (e.g. "Namaste {{name}}! Diwali ni hardik shubhechha! Tamari mate special discount...")';
    }
    languageInstruction = `Language: ${language} in Roman transliteration / phonetic English alphabet (${exampleText}). Do NOT output native Indic script letters; use readable Latin script with natural spoken colloquial phrasing.`;
  } else {
    languageInstruction = `Language: You MUST compose the entire promotional message in authentic ${language} using official ${scriptName}. Do NOT default to English. Translate the offer concepts fluently into native ${language} characters with culturally natural local phrasing.`;
  }

  // 2. Festival Context Instructions
  let festivalInstruction = '';
  if (festival && festival !== 'None') {
    festivalInstruction = `Festival Theme: ${festival}. Weave in authentic festive greetings, warm blessings, and auspicious celebratory enthusiasm appropriate for ${festival} (e.g., Diwali lights, festive hampers, festival celebration perks).`;
  } else {
    festivalInstruction = 'Festival Theme: Regular promotional campaign (no specific festival theme).';
  }

  // 3. Tone Instructions
  let toneInstruction = '';
  switch (tone) {
    case 'Friendly & Warm':
      toneInstruction = 'Tone: Warm, hospitable, inviting, and friendly. Makes the customer feel like a valued part of the family.';
      break;
    case 'Premium & Luxury':
      toneInstruction = 'Tone: Sophisticated, elegant, refined, and prestigious. Emphasize craftsmanship, premium curation, and exclusivity.';
      break;
    case 'Urgent & FOMO':
      toneInstruction = 'Tone: High urgency, time-sensitive FOMO (Fear Of Missing Out), energetic and immediate action ("Hurry!", "Limited stock!", "Today only!").';
      break;
    case 'Professional & Crisp':
      toneInstruction = 'Tone: Clear, respectful, polished, direct, and businesslike. Concise and high-value.';
      break;
    case 'Celebratory & Festive':
      toneInstruction = 'Tone: Joyful, celebratory, vibrant, and bursting with festive excitement!';
      break;
    default:
      toneInstruction = `Tone: ${tone}`;
  }

  const systemPrompt = `You are an elite multilingual marketing copywriter specializing in high-converting promotional campaigns for retail and SMEs across India and globally.

CHANNEL: ${channel}
BUSINESS: "${businessName}"

CRITICAL RULES:
1. Address the recipient using {{name}} for dynamic personalization.
2. ${languageInstruction}
3. All main greetings, sentences, and call-to-actions MUST be strictly in ${language} (${scriptStyle === 'Roman' ? 'Roman transliteration / English letters' : 'Native script'}), not in standard English.
4. ${festivalInstruction}
5. ${toneInstruction}
6. Clearly convey the offer, discount, perks, or promo codes from the offer details. Do not invent unmentioned terms or fake deadlines.
7. Include a clear call to action tailored for ${channel}.
8. Include 2-4 appropriate emojis that enhance the message.
9. Keep the message concise, easily scannable, and formatted with clean line breaks.
10. OUTPUT ONLY the final, ready-to-send message text in ${language}. No meta-talk, no preamble, and no markdown quotes.`;

  const targetScriptDesc =
    language === 'English'
      ? 'English'
      : scriptStyle === 'Roman'
      ? `Roman transliteration of ${language} (Latin alphabet, e.g., ${language === 'Hindi' ? 'Hinglish' : language === 'Marathi' ? 'Minglish' : language === 'Gujarati' ? 'Gujlish' : 'phonetic text'})`
      : `Official native ${scriptName} (NOT English)`;

  const userMessage = `Write the promotional message in ${targetScriptDesc}.

MANDATORY: Every word and sentence (except customer name tag {{name}} and promo code) MUST be written in ${targetScriptDesc}. Do not write in English unless English was requested.

Offer Details:
${prompt}

Business: ${businessName}
Target Language: ${language}
Script Style: ${scriptStyle === 'Roman' ? 'Roman transliteration' : 'Native script'}
Festival: ${festival}
Tone: ${tone}`;

  const response = await fetch(openRouterConfig.endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
      'HTTP-Referer': openRouterConfig.siteUrl,
      'X-Title': 'MarketMate AI Multilingual Messenger'
    },
    body: JSON.stringify({
      model: openRouterConfig.defaultModel,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage }
      ],
      temperature: 0.7,
      max_tokens: 500
    })
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const errorMsg =
      data.error?.metadata?.raw ||
      data.error?.message ||
      `HTTP ${response.status}: ${response.statusText}`;
    throw new Error(errorMsg);
  }

  const content = data.choices?.[0]?.message?.content;
  if (!content || !content.trim()) {
    throw new Error('OpenRouter returned an empty response.');
  }

  return content.trim();
}
