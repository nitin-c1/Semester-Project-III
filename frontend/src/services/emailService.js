import { apiRequest } from './api';

/**
 * Get current Nodemailer email configuration and connection status
 */
export async function getEmailStatus() {
  return await apiRequest('/api/email/status');
}

/**
 * Send a single email
 */
export async function sendEmail({
  to,
  subject,
  message,
  html,
  customerName,
  businessName,
  offerCode,
  ctaLink
}) {
  return await apiRequest('/api/email/send', {
    method: 'POST',
    body: JSON.stringify({
      to,
      subject,
      message,
      html,
      customerName,
      businessName,
      offerCode,
      ctaLink
    })
  });
}

/**
 * Send bulk personalized emails to recipients
 */
export async function sendBulkEmails({
  recipients,
  subject,
  message,
  businessName,
  offerCode,
  ctaLink
}) {
  return await apiRequest('/api/email/send-bulk', {
    method: 'POST',
    body: JSON.stringify({
      recipients,
      subject,
      message,
      businessName,
      offerCode,
      ctaLink
    })
  });
}

/**
 * Send a test email to verify credentials
 */
export async function sendTestEmail(toEmail) {
  return await apiRequest('/api/email/test', {
    method: 'POST',
    body: JSON.stringify({ to: toEmail })
  });
}
