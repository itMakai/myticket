import { initiateSTKPush } from './mpesa/daraja.js';
import { createPaymentIntent } from './stripe/stripe.js';

export const initiatePayment = async (method, bookingData) => {
  if (process.env.MOCK_PAYMENTS !== 'false') {
    return {
      provider: 'MOCK',
      transactionId: `mock_${bookingData.id}`,
      status: 'completed'
    };
  }

  if (method === 'MPESA') {
    const amount = Number(bookingData.totalPrice);
    const result = await initiateSTKPush(bookingData.mpesaPhone, amount, bookingData.id);
    return {
      provider: 'MPESA',
      checkoutRequestId: result.CheckoutRequestID,
    };
  } else if (method === 'STRIPE') {
    const amount = Number(bookingData.totalPrice);
    // Stripe expects amount in smallest currency unit, e.g., cents
    const result = await createPaymentIntent(amount * 100, 'usd', { bookingId: bookingData.id });
    return {
      provider: 'STRIPE',
      clientSecret: result.client_secret,
    };
  }
  
  throw new Error('Unsupported payment method');
};

export const handleCallback = async (method, payload) => {
  // Can be implemented if needed for unified processing 
  // but usually webhooks/callbacks are handled in their own dedicated modules
  console.log(`Received callback for ${method}`, payload);
};
