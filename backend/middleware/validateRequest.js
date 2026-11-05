export function validateOfferPayload(req, res, next) {
  const { prompt } = req.body;
  if (!prompt || !prompt.trim()) {
    return res.status(400).json({ error: 'Please provide a prompt describing your offer.' });
  }
  next();
}

export function validateSmsPayload(req, res, next) {
  const { to, message } = req.body;
  if (!to) {
    return res.status(400).json({ error: 'Recipient phone number is required.' });
  }
  if (!message || !message.trim()) {
    return res.status(400).json({ error: 'SMS message body cannot be empty.' });
  }
  next();
}
