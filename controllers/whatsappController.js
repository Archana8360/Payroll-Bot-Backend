const { sendMessage } = require('../services/twilioService');
const { askGemini } = require('../services/geminiService');
const { getPayrollQA } = require('../data/payrollQA'); // DB version

/**
 * Handle incoming WhatsApp messages
 */
const handleWhatsAppMessage = async (req, res) => {
  const incomingMsg = req.body.Body?.trim()?.toLowerCase();
  const from = req.body.From;
  
  let reply = '';

  try {
    // Fetch the latest payrollQA from DB
    const payrollQA = await getPayrollQA();

    if (['hello', 'hi', 'menu', 'start'].includes(incomingMsg)) {
      reply = payrollQA.main_menu;
    } else if (payrollQA[incomingMsg]) {
      reply = payrollQA[incomingMsg];
    } else {
      // Fallback to Gemini AI
      reply = await askGemini(incomingMsg);
    }

    await sendMessage(from, reply);
  } catch (err) {
    console.error('Error handling WhatsApp message:', err);
    reply = 'Sorry, something went wrong. Please try again later.';
    try {
      await sendMessage(from, reply);
    } catch (twilioErr) {
      console.error('Twilio send failed:', twilioErr);
    }
  }

  res.status(200).send('<Response/>');
};

module.exports = { handleWhatsAppMessage };
