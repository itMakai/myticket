import express from 'express';
import { createBooking, getBookings, getBooking, cancelBooking, verifyBooking, guestCreateBooking } from '../controllers/booking.controller.js';
import { validate } from '../middleware/validate.js';
import { createBookingSchema, guestBookingSchema } from '../validators/booking.validator.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// Public: ticket verification (no auth needed — gate staff scan QR)
router.get('/verify/:id', verifyBooking);

// Public: guest checkout (no login required)
router.post('/guest', validate(guestBookingSchema), guestCreateBooking);

router.use(auth);

router.post('/', validate(createBookingSchema), createBooking);
router.get('/', getBookings);
router.get('/:id', getBooking);
router.post('/:id/cancel', cancelBooking);

export default router;

