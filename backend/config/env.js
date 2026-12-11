import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const localEnv = path.resolve(__dirname, '../.env');
const rootEnv = path.resolve(__dirname, '../../.env');

// Priority: host/shell process.env > backend/.env > root .env (dotenv skips already-set vars by default)
if (fs.existsSync(localEnv)) {
  dotenv.config({ path: localEnv });
}
if (fs.existsSync(rootEnv)) {
  dotenv.config({ path: rootEnv });
}
if (!fs.existsSync(rootEnv) && !fs.existsSync(localEnv)) {
  dotenv.config();
}

const nodeEnv = process.env.NODE_ENV?.trim() || 'development';
const frontendUrl = (process.env.FRONTEND_URL?.trim() || 'http://localhost:5173').replace(/\/+$/, '');

export const config = {
  nodeEnv,
  isProduction: nodeEnv === 'production',
  port: parseInt(process.env.PORT, 10) || 5000,
  mongodbUri: process.env.MONGODB_URI?.trim() || '',
  frontendUrl,
  corsOrigin: process.env.CORS_ORIGIN?.trim() || '',
  openrouter: {
  openrouter: {
    apiKey: process.env.OPENROUTER_API_KEY?.trim() || '',
    model: process.env.OPENROUTER_MODEL?.trim() || 'mistralai/mistral-small-3.1-24b-instruct'
  },
  email: {
    service: process.env.EMAIL_SERVICE?.trim() || '',
    host: process.env.SMTP_HOST?.trim() || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT, 10) || 587,
    secure: process.env.SMTP_SECURE === 'true' || process.env.SMTP_PORT === '465',
    user: process.env.EMAIL_USER?.trim() || process.env.SMTP_USER?.trim() || '',
    pass: process.env.EMAIL_PASS?.trim() || process.env.SMTP_PASS?.trim() || '',
    from: process.env.EMAIL_FROM?.trim() || process.env.SMTP_FROM?.trim() || ''
  }
};
