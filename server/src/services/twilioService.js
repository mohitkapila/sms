import twilio from 'twilio';
import { env } from '../config/env.js';

let client = null;

function getClient() {
  if (!client) {
    client = twilio(env.TWILIO_ACCOUNT_SID, env.TWILIO_AUTH_TOKEN);
  }
  return client;
}

export async function sendViaTwilio({ to, body }) {
  return getClient().messages.create({
    body,
    from: env.TWILIO_PHONE_NUMBER,
    to,
    statusCallback: env.TWILIO_STATUS_CALLBACK_URL,
  });
}
