import { getEmailTransporter, isEmailConfigured, verifyEmailConnection } from '../config/email.js';
import { config } from '../config/env.js';

/**
 * Builds an elegant, modern HTML email template for offers & campaigns.
 */
export function buildOfferEmailTemplate({
  customerName = 'Valued Customer',
  businessName = 'MarketMate',
  headline = 'Special Offer Just For You',
  message = '',
  offerCode = '',
  ctaText = 'Claim Offer Now',
  ctaLink = config.frontendUrl
}) {
  const resolvedCtaLink = ctaLink || config.frontendUrl;
  // Convert newlines in message into formatted paragraphs / spans
  const formattedMessage = message
    .split('\n')
    .filter((line) => line.trim().length > 0)
    .map((line) => `<p style="margin: 0 0 12px 0; font-size: 15px; line-height: 1.6; color: #374151;">${line}</p>`)
    .join('');

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${headline}</title>
</head>
<body style="margin:0; padding:0; background-color:#f3f4f6; font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f3f4f6; padding: 32px 16px;">
    <tr>
      <td align="center">
        <!-- Main Container -->
        <table role="presentation" width="100%" style="max-width: 600px; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.06); border: 1px solid #e5e7eb;" cellspacing="0" cellpadding="0" border="0">
          
          <!-- Header Banner -->
          <tr>
            <td style="background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%); padding: 32px 28px; text-align: center;">
              <div style="color: #c7d2fe; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 8px;">
                ${businessName}
              </div>
              <h1 style="color: #ffffff; font-size: 24px; font-weight: 800; margin: 0; line-height: 1.3;">
                ${headline}
              </h1>
            </td>
          </tr>

          <!-- Content Body -->
          <tr>
            <td style="padding: 32px 28px;">
              <p style="font-size: 16px; font-weight: 600; color: #111827; margin: 0 0 16px 0;">
                Hello ${customerName}, 👋
              </p>

              <div style="background-color: #f9fafb; border-left: 4px solid #6366f1; padding: 20px; border-radius: 0 12px 12px 0; margin-bottom: 24px;">
                ${formattedMessage}
              </div>

              ${
                offerCode
                  ? `
              <!-- Coupon / Promo Badge -->
              <div style="background: #eef2ff; border: 2px dashed #6366f1; border-radius: 12px; padding: 18px; text-align: center; margin-bottom: 28px;">
                <span style="font-size: 11px; font-weight: 700; color: #4f46e5; text-transform: uppercase; letter-spacing: 1px; display: block; margin-bottom: 6px;">Your Exclusive Promo Code</span>
                <span style="font-size: 22px; font-weight: 800; color: #1e1b4b; letter-spacing: 2px; font-family: monospace;">${offerCode}</span>
              </div>
              `
                  : ''
              }

              <!-- Call to Action -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td align="center" style="padding-top: 8px; padding-bottom: 16px;">
                    <a href="${resolvedCtaLink}" target="_blank" style="display: inline-block; background: linear-gradient(135deg, #4f46e5 0%, #6366f1 100%); color: #ffffff; text-decoration: none; font-size: 15px; font-weight: 600; padding: 14px 32px; border-radius: 10px; box-shadow: 0 4px 12px rgba(79, 70, 229, 0.35);">
                      ${ctaText} &rarr;
                    </a>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #f9fafb; padding: 20px 28px; text-align: center; border-top: 1px solid #e5e7eb;">
              <p style="margin: 0 0 6px 0; font-size: 12px; color: #6b7280;">
                Sent via <strong>${businessName}</strong> using MarketMate Omnichannel Marketing
              </p>
              <p style="margin: 0; font-size: 11px; color: #9ca3af;">
                If you did not request this email or wish to unsubscribe, please contact the store administrator.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

/**
 * Sends a single email using Nodemailer.
 */
export async function sendSingleEmail({
  to,
  subject,
  message = '',
  html = null,
  customerName = '',
  businessName = '',
  offerCode = '',
  ctaLink = config.frontendUrl
}) {
  if (!to || !to.trim()) {
    throw new Error('Recipient email address is required.');
  }

  if (!isEmailConfigured()) {
    throw new Error(
      'Email service is not configured. Please add EMAIL_USER and EMAIL_PASS to your backend/.env file.'
    );
  }

  const transporter = getEmailTransporter();
  const fromAddress = config.email.from || `"${businessName || 'MarketMate'}" <${config.email.user}>`;

  // Use custom HTML or standard styled offer template
  const emailHtml =
    html ||
    buildOfferEmailTemplate({
      customerName: customerName || 'Valued Customer',
      businessName: businessName || 'MarketMate',
      headline: subject || 'Special Promotional Offer',
      message,
      offerCode,
      ctaLink: ctaLink || config.frontendUrl
    });

  const mailOptions = {
    from: fromAddress,
    to: to.trim(),
    subject: subject || 'Special Offer For You',
    text: message, // plain text fallback
    html: emailHtml
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log(`\n================== 📧 EMAIL DISPATCH ==================`);
    console.log(` Status    : ✅ SENT SUCCESS`);
    console.log(` Sender    : ${fromAddress}`);
    console.log(` Recipient : ${customerName ? `${customerName} <${to}>` : to}`);
    console.log(` Subject   : ${subject || 'Special Offer For You'}`);
    console.log(` Msg ID    : ${info.messageId}`);
    console.log(` Time      : ${new Date().toLocaleTimeString()}`);
    console.log(`=======================================================\n`);

    return {
      success: true,
      messageId: info.messageId,
      recipient: to,
      customerName: customerName || null,
      from: fromAddress
    };
  } catch (err) {
    console.error(`\n================== ❌ EMAIL FAILED ==================`);
    console.error(` Status    : ❌ FAILED`);
    console.error(` Sender    : ${fromAddress}`);
    console.error(` Recipient : ${customerName ? `${customerName} <${to}>` : to}`);
    console.error(` Subject   : ${subject || 'Special Offer For You'}`);
    console.error(` Reason    : ${err.message}`);
    console.error(` Time      : ${new Date().toLocaleTimeString()}`);
    console.error(`====================================================\n`);
    throw err;
  }
}

/**
 * Sends bulk personalized emails to a list of recipients.
 * Handles substitution of {{name}} tag dynamically per recipient.
 */
export async function sendBulkEmails({
  recipients = [],
  subject = 'Special Offer Just For You',
  message = '',
  businessName = 'MarketMate',
  offerCode = '',
  ctaLink = config.frontendUrl
}) {
  if (!Array.isArray(recipients) || recipients.length === 0) {
    throw new Error('No recipients provided for bulk email campaign.');
  }

  if (!isEmailConfigured()) {
    throw new Error(
      'Email service is not configured. Please set EMAIL_USER and EMAIL_PASS in your backend/.env file.'
    );
  }

  console.log(`\n🚀 Starting Bulk Email Dispatch to ${recipients.length} recipients...`);

  const results = [];
  let sentCount = 0;
  let failedCount = 0;

  for (const recipient of recipients) {
    const email = recipient.email || recipient.to;
    const name = recipient.name || 'Valued Customer';

    if (!email) {
      console.warn(`⚠️ Skipped recipient "${name}": No email address provided.`);
      results.push({
        id: recipient.id,
        name,
        email: null,
        status: 'Failed',
        error: 'No email address provided'
      });
      failedCount++;
      continue;
    }

    // Personalize subject and message
    const personalizedSubject = subject.replace(/{{name}}/g, name);
    const personalizedMessage = message.replace(/{{name}}/g, name);

    try {
      const dispatchResult = await sendSingleEmail({
        to: email,
        subject: personalizedSubject,
        message: personalizedMessage,
        customerName: name,
        businessName,
        offerCode,
        ctaLink
      });

      results.push({
        id: recipient.id,
        name,
        email,
        status: 'Delivered',
        messageId: dispatchResult.messageId,
        sentAt: new Date().toISOString()
      });
      sentCount++;
    } catch (err) {
      results.push({
        id: recipient.id,
        name,
        email,
        status: 'Failed',
        error: err.message
      });
      failedCount++;
    }
  }

  console.log(`\n📊 [BULK EMAIL CAMPAIGN SUMMARY]`);
  console.log(`• Total Recipients : ${recipients.length}`);
  console.log(`• Successfully Sent: ${sentCount} ✅`);
  console.log(`• Failed           : ${failedCount} ❌`);
  console.log(`• Sender Account   : ${config.email.from || config.email.user}`);
  console.log(`• Subject Campaign : "${subject}"\n`);

  return {
    success: sentCount > 0 || failedCount === 0,
    total: recipients.length,
    sent: sentCount,
    failed: failedCount,
    results
  };
}

/**
 * Verifies the email service configuration and SMTP connection.
 */
export async function checkEmailServiceStatus() {
  const configured = isEmailConfigured();
  if (!configured) {
    return {
      configured: false,
      user: null,
      host: config.email.host,
      port: config.email.port,
      status: 'Unconfigured',
      message: 'EMAIL_USER or EMAIL_PASS missing in .env.'
    };
  }

  const verify = await verifyEmailConnection();
  return {
    configured: true,
    user: config.email.user,
    host: config.email.host,
    port: config.email.port,
    status: verify.connected ? 'Connected' : 'Connection Error',
    message: verify.connected ? 'SMTP server is ready to send emails.' : verify.error
  };
}
