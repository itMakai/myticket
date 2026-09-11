import prisma from '../config/db.js';
import { processMpesaCallback } from '../services/payment/mpesa/callback.js';
import { processStripeWebhook } from '../services/payment/stripe/webhook.js';

export const mpesaCallback = async (req, res, next) => {
  try {
    // In production, we'd use a queue like BullMQ to handle this reliably.
    // For this implementation, we process it directly.
    await processMpesaCallback(req.body);
    // Always return success to M-Pesa to prevent retries
    res.json({
      ResultCode: 0,
      ResultDesc: "Accepted"
    });
  } catch (error) {
    console.error('M-Pesa callback error:', error);
    res.json({
      ResultCode: 1,
      ResultDesc: "Rejected"
    });
  }
};

export const stripeWebhook = async (req, res, next) => {
  const signature = req.headers['stripe-signature'];
  
  try {
    await processStripeWebhook(req.body, signature);
    res.json({ received: true });
  } catch (error) {
    console.error('Stripe webhook error:', error);
    res.status(400).send(`Webhook Error: ${error.message}`);
  }
};

export const getPaymentStatus = async (req, res, next) => {
  try {
    const { bookingId } = req.params;
    
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      select: { id: true, status: true, paymentStatus: true }
    });

    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    
    res.json(booking);
  } catch (error) {
    next(error);
  }
};
