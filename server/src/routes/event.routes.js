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

const protectedRoutes = [auth, roleGuard('ORGANIZER', 'ADMIN')];

router.post('/', ...protectedRoutes, upload.single('bannerImage'), validate(createEventSchema), createEvent);
router.put('/:id', ...protectedRoutes, upload.single('bannerImage'), validate(updateEventSchema), updateEvent);
router.delete('/:id', ...protectedRoutes, deleteEvent);

router.get('/:id/attendees', ...protectedRoutes, getAttendees);

// Ticket Type routes
router.post('/:id/tickets', ...protectedRoutes, validate(ticketTypeSchema), addTicketType);
router.put('/:eventId/tickets/:ticketId', ...protectedRoutes, validate(ticketTypeSchema), updateTicketType);
router.delete('/:eventId/tickets/:ticketId', ...protectedRoutes, deleteTicketType);

export default router;
