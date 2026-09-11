import express from 'express';
import { mpesaCallback, stripeWebhook, getPaymentStatus } from '../controllers/payment.controller.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// Webhooks/Callbacks (must be public)
// Note: Stripe webhook needs raw body for signature verification, 
// so you might need to adjust body parsing in app.js for this specific route.
// Express.json() is applied globally, but for now we'll keep it simple.
router.post('/mpesa/callback', mpesaCallback);
router.post('/stripe/webhook', express.raw({type: 'application/json'}), stripeWebhook);

// Protected routes
router.use(auth);
router.get('/status/:bookingId', getPaymentStatus);

export default router;
