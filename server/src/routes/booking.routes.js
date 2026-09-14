import express from 'express';
import { createBooking, getBookings, getBooking, cancelBooking, verifyBooking } from '../controllers/booking.controller.js';
import { validate } from '../middleware/validate.js';
import { createBookingSchema } from '../validators/booking.validator.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// Public: ticket verification (no auth needed — gate staff scan QR)
router.get('/verify/:id', verifyBooking);

router.use(auth);

router.post('/', validate(createBookingSchema), createBooking);
router.get('/', getBookings);
router.get('/:id', getBooking);
router.post('/:id/cancel', cancelBooking); // Or PUT/DELETE depending on REST preference

export default router;
