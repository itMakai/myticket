import express from 'express';
import { 
  getUsers, updateUser, suspendUser, 
  getEvents, featureEvent, updateEventStatus, 
  getStats, getBookings 
} from '../controllers/admin.controller.js';
import { auth } from '../middleware/auth.js';
import { roleGuard } from '../middleware/roleGuard.js';

const router = express.Router();

router.use(auth);
router.use(roleGuard('ADMIN'));

// Users
router.get('/users', getUsers);
router.put('/users/:id', updateUser);
router.patch('/users/:id/suspend', suspendUser);

// Events
router.get('/events', getEvents);
router.patch('/events/:id/feature', featureEvent);
router.patch('/events/:id/status', updateEventStatus);

// Stats
router.get('/stats', getStats);

// Bookings
router.get('/bookings', getBookings);

export default router;
