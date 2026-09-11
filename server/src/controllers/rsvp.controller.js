import prisma from '../config/db.js';

export const createOrUpdateRsvp = async (req, res, next) => {
  try {
    const { eventId } = req.params;
    const { status } = req.body;

    const event = await prisma.event.findUnique({ where: { id: eventId } });
    if (!event) return res.status(404).json({ message: 'Event not found' });
    if (!event.isFree) return res.status(400).json({ message: 'RSVP is only for free events' });
    if (event.status !== 'PUBLISHED') return res.status(400).json({ message: 'Event is not published' });

    const rsvp = await prisma.rsvp.upsert({
      where: {
        userId_eventId: {
          userId: req.user.id,
          eventId
        }
      },
      update: { status },
      create: {
        userId: req.user.id,
        eventId,
        status
      }
    });

    res.json(rsvp);
  } catch (error) {
    next(error);
  }
};

export const getRsvp = async (req, res, next) => {
  try {
    const { eventId } = req.params;
    
    const rsvp = await prisma.rsvp.findUnique({
      where: {
        userId_eventId: {
          userId: req.user.id,
          eventId
        }
      }
    });

    res.json(rsvp || null);
  } catch (error) {
    next(error);
  }
};

export const getEventRsvps = async (req, res, next) => {
  try {
    const { eventId } = req.params;
    
    const event = await prisma.event.findUnique({ where: { id: eventId } });
    if (!event) return res.status(404).json({ message: 'Event not found' });
    if (event.organizerId !== req.user.id && req.user.role !== 'ADMIN') {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const rsvps = await prisma.rsvp.findMany({
      where: { eventId, status: 'GOING' },
      include: {
        user: { select: { id: true, name: true, email: true, avatar: true } }
      }
    });

    res.json(rsvps);
  } catch (error) {
    next(error);
  }
};
