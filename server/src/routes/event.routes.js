import express from 'express';
import { 
  getEvents, getEvent, createEvent, updateEvent, deleteEvent, 
  getAttendees, addTicketType, updateTicketType, deleteTicketType 
} from '../controllers/event.controller.js';
import { validate } from '../middleware/validate.js';
import { createEventSchema, updateEventSchema, ticketTypeSchema } from '../validators/event.validator.js';
import { auth } from '../middleware/auth.js';
import { roleGuard } from '../middleware/roleGuard.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

// Public routes
router.get('/', getEvents);
router.get('/:id', getEvent);

// Protected routes (Organizer & Admin)
router.use(auth);
router.use(roleGuard('ORGANIZER', 'ADMIN'));

router.post('/', upload.single('bannerImage'), validate(createEventSchema), createEvent);
router.put('/:id', upload.single('bannerImage'), validate(updateEventSchema), updateEvent);
router.delete('/:id', deleteEvent);

router.get('/:id/attendees', getAttendees);

// Ticket Type routes
router.post('/:id/tickets', validate(ticketTypeSchema), addTicketType);
router.put('/:eventId/tickets/:ticketId', validate(ticketTypeSchema), updateTicketType);
router.delete('/:eventId/tickets/:ticketId', deleteTicketType);

export default router;
