const { response } = require('express');
const twilio = require('twilio');


const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const from = process.env.TWILIO_WHATSAPP_NUMBER;


if (!accountSid || !authToken || !from) {
console.error('Twilio credentials missing');
process.exit(1);
}


const client = twilio(accountSid, authToken);


async function sendMessage(to, body) {
const reply = await client.messages.create({ from, to, body });
console.log('Twilio reply:', reply);
return reply;
}


module.exports = { sendMessage };