import nodemailer from 'nodemailer';
import { config } from './env.js';

let transporterInstance = null;

export function isEmailConfigured() {
  const { user, pass } = config.email;
  return Boolean(user && pass);
}

export function getEmailTransporter() {
  if (transporterInstance) {
    return transporterInstance;
  }

  const { service, host, port, secure, user, pass } = config.email;

  const transportOptions = {
    auth: {
      user: user || '',
      pass: pass || ''
    },
    tls: {
      // Do not fail on invalid certificates during development
      rejectUnauthorized: false
    }
  };

  if (service) {
    transportOptions.service = service;
  } else {
    transportOptions.host = host;
    transportOptions.port = port;
    transportOptions.secure = secure;
  }

  transporterInstance = nodemailer.createTransport(transportOptions);
  return transporterInstance;
}

export async function verifyEmailConnection() {
  if (!isEmailConfigured()) {
    return {
      connected: false,
      error: 'Email credentials are not configured. Please set EMAIL_USER and EMAIL_PASS in your .env file.'
    };
  }

  try {
    const transporter = getEmailTransporter();
    await transporter.verify();
    return {
      connected: true,
      message: 'SMTP connection established successfully.'
    };
  } catch (err) {
    return {
      connected: false,
      error: err.message || 'Failed to authenticate with SMTP server.'
    };
  }
}
