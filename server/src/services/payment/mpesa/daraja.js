import axios from 'axios';
import env from '../../../config/env.js';
import { generateTimestamp, generatePassword, formatPhoneNumber } from './utils.js';

let cachedToken = null;
let tokenExpiry = null;

export const getAccessToken = async () => {
  if (cachedToken && tokenExpiry && Date.now() < tokenExpiry) {
    return cachedToken;
  }

  const auth = Buffer.from(`${env.MPESA_CONSUMER_KEY}:${env.MPESA_CONSUMER_SECRET}`).toString('base64');
  const url = env.MPESA_ENV === 'production' 
    ? 'https://api.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials'
    : 'https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials';

  try {
    const response = await axios.get(url, {
      headers: {
        Authorization: `Basic ${auth}`
      }
    });

    cachedToken = response.data.access_token;
    // Expire 1 minute early to be safe
    tokenExpiry = Date.now() + (response.data.expires_in * 1000) - 60000;
    
    return cachedToken;
  } catch (error) {
    console.error('Failed to get M-Pesa token', error?.response?.data || error);
    throw new Error('Failed to authenticate with M-Pesa');
  }
};

export const initiateSTKPush = async (phone, amount, bookingId) => {
  const token = await getAccessToken();
  const timestamp = generateTimestamp();
  const password = generatePassword(env.MPESA_SHORTCODE, env.MPESA_PASSKEY, timestamp);
  const formattedPhone = formatPhoneNumber(phone);

  const url = env.MPESA_ENV === 'production'
    ? 'https://api.safaricom.co.ke/mpesa/stkpush/v1/processrequest'
    : 'https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest';

  const payload = {
    BusinessShortCode: env.MPESA_SHORTCODE,
    Password: password,
    Timestamp: timestamp,
    TransactionType: 'CustomerPayBillOnline',
    Amount: Math.ceil(amount), // must be integer
    PartyA: formattedPhone,
    PartyB: env.MPESA_SHORTCODE,
    PhoneNumber: formattedPhone,
    CallBackURL: `${env.CLIENT_URL}/api/payments/mpesa/callback`, // Needs to be public IP/domain
    AccountReference: bookingId.substring(0, 12),
    TransactionDesc: 'MyTicket Event Booking'
  };

  try {
    const response = await axios.post(url, payload, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return response.data;
  } catch (error) {
    console.error('STK Push failed', error?.response?.data || error.message);
    throw new Error('Failed to initiate M-Pesa STK push');
  }
};
