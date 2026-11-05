import {
  sendSingleEmail,
  sendBulkEmails,
  checkEmailServiceStatus
} from '../services/emailService.js';

export async function getEmailStatus(req, res) {
  try {
    const status = await checkEmailServiceStatus();
    return res.json({ success: true, ...status });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

export async function sendEmail(req, res) {
  try {
    const { to, subject, message, html, customerName, businessName, offerCode, ctaLink } = req.body;
    const result = await sendSingleEmail({
      to,
      subject,
      message,
      html,
      customerName,
      businessName,
      offerCode,
      ctaLink
    });
    return res.json({ success: true, result });
  } catch (err) {
    console.error('❌ [Email Send Error]:', err.message || err);
    return res.status(400).json({ success: false, error: err.message });
  }
}

export async function sendBulk(req, res) {
  try {
    const { recipients, subject, message, businessName, offerCode, ctaLink } = req.body;
    const result = await sendBulkEmails({
      recipients,
      subject,
      message,
      businessName,
      offerCode,
      ctaLink
    });
    return res.json({ success: true, ...result });
  } catch (err) {
    console.error('❌ [Bulk Email Error]:', err.message || err);
    return res.status(400).json({ success: false, error: err.message });
  }
}

export async function testEmail(req, res) {
  try {
    const { to } = req.body;
    if (!to) {
      return res.status(400).json({ success: false, error: 'Recipient email "to" is required for testing.' });
    }

    const result = await sendSingleEmail({
      to,
      subject: '✅ MarketMate Email Integration Test',
      message: 'Congratulations! Your Nodemailer SMTP email configuration in MarketMate is working successfully.\n\nYou can now dispatch personalized email campaigns directly to your customers.',
      customerName: 'Store Administrator',
      businessName: 'MarketMate Suite',
      offerCode: 'TEST-SUCCESS'
    });

    return res.json({ success: true, message: `Test email successfully sent to ${to}`, result });
  } catch (err) {
    console.error('❌ [Test Email Error]:', err.message || err);
    return res.status(400).json({ success: false, error: err.message });
  }
}
