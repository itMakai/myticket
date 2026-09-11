import express from 'express';
import { getStats, getOrganizerEvents } from '../controllers/dashboard.controller.js';
import { auth } from '../middleware/auth.js';
import { roleGuard } from '../middleware/roleGuard.js';

const router = express.Router();

router.use(auth);
router.use(roleGuard('ORGANIZER'));

router.get('/stats', getStats);
router.get('/events', getOrganizerEvents);

export default router;
