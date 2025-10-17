const { sendMessage } = require('../services/twilioService');

/**
 * Send broadcast message to multiple WhatsApp recipients
 */
const sendBroadcast = async (req, res) => {
  try {
    const { message, recipients } = req.body;

    if (!message || !recipients) {
      return res.status(400).json({ error: 'Missing fields' });
    }

    // Prepare recipient list
    const list = recipients.split(',').map(n => `whatsapp:${n.trim()}`);
    console.log('Recipient List:', list);

    // Send messages in parallel
    const results = await Promise.all(
      list.map(num => sendMessage(num, message).catch(err => {
        console.error(`Failed to send to ${num}:`, err.message);
        return null;
      }))
    );

    const success = results.filter(r => r).length;

    res.json({ sent: success, total: list.length });
  } catch (err) {
    console.error('Broadcast error:', err);
    res.status(500).json({ error: 'Failed to send broadcast' });
  }
};

module.exports = { sendBroadcast };
