import prisma from '../../../config/db.js';
import { getStripeClient } from './stripe.js';
import env from '../../../config/env.js';

export const processStripeWebhook = async (reqBody, signature) => {
  const stripe = getStripeClient();
  let event;

  try {
    event = stripe.webhooks.constructEvent(reqBody, signature, env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error(`Webhook Error: ${err.message}`);
    throw new Error('Webhook signature verification failed');
  }

  // Handle the event
  switch (event.type) {
    case 'payment_intent.succeeded':
      const paymentIntent = event.data.object;
      await handlePaymentSuccess(paymentIntent);
      break;
    case 'payment_intent.payment_failed':
      const failedIntent = event.data.object;
      await handlePaymentFailure(failedIntent);
      break;
    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  return { received: true };
};

async function handlePaymentSuccess(paymentIntent) {
  const bookingId = paymentIntent.metadata.bookingId;
  if (!bookingId) return;

  await prisma.booking.update({
    where: { id: bookingId },
    data: {
      status: 'CONFIRMED',
      paymentStatus: 'COMPLETED',
      transactionId: paymentIntent.id
    }
  });
}

async function handlePaymentFailure(paymentIntent) {
  const bookingId = paymentIntent.metadata.bookingId;
  if (!bookingId) return;

  await prisma.$transaction(async (tx) => {
    const booking = await tx.booking.update({
      where: { id: bookingId },
      data: {
        status: 'CANCELLED',
        paymentStatus: 'FAILED',
        transactionId: paymentIntent.id
      }
    });

    await tx.ticketType.update({
      where: { id: booking.ticketTypeId },
      data: {
        sold: { decrement: booking.quantity }
      }
    });
  });
}
