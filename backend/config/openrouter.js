import { config } from './env.js';

export const openRouterConfig = {
  endpoint: 'https://openrouter.ai/api/v1/chat/completions',
  defaultModel: config.openrouter.model,
  apiKey: config.openrouter.apiKey,
  hasApiKey: Boolean(config.openrouter.apiKey),
  siteUrl: config.frontendUrl
};
