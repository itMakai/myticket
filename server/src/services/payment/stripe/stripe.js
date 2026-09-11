import Stripe from 'stripe';
import env from '../../../config/env.js';

const stripe = new Stripe(env.STRIPE_SECRET_KEY);

export const createPaymentIntent = async (amount, currency = 'usd', metadata = {}) => {
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency,
      metadata,
    });
    return paymentIntent;
  } catch (error) {
    console.error('Stripe createPaymentIntent error', error);
    throw new Error('Failed to create Stripe payment intent');
  }
};

export const confirmPayment = async (paymentIntentId) => {
  // Used if server-side confirmation is needed, 
  // typically handled client-side in Stripe flows.
  try {
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
    return paymentIntent;
  } catch (error) {
    console.error('Stripe retrieve error', error);
    throw new Error('Failed to retrieve Stripe payment intent');
  }
};

export const getStripeClient = () => stripe;
