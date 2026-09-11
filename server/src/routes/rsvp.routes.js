import express from 'express';
import { createOrUpdateRsvp, getRsvp, getEventRsvps } from '../controllers/rsvp.controller.js';
import { auth } from '../middleware/auth.js';
import { roleGuard } from '../middleware/roleGuard.js';

// Setting mergeParams to true so we can access :id from the parent router if nested
const router = express.Router({ mergeParams: true });

router.use(auth);

// These routes assume they are mounted at /api/events
router.post('/:eventId/rsvp', createOrUpdateRsvp);
router.get('/:eventId/rsvp/me', getRsvp);

// Organizer/Admin only
router.get('/:eventId/rsvp/all', roleGuard('ORGANIZER', 'ADMIN'), getEventRsvps);

export default router;
