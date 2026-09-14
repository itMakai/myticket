import prisma from '../config/db.js';

export const getEvents = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search, category, city, status, isFree } = req.query;
    const skip = (page - 1) * limit;

    const where = {};
    if (search) where.title = { contains: search, mode: 'insensitive' };
    if (category) where.category = category;
    if (city) where.city = city;
    if (status) where.status = status;
    else where.status = 'PUBLISHED'; // default to only published
    if (isFree === 'true' || isFree === 'false') where.isFree = isFree === 'true';

    const events = await prisma.event.findMany({
      where,
      skip: parseInt(skip),
      take: parseInt(limit),
      orderBy: { startDate: 'asc' },
      include: {
        organizer: { select: { name: true } },
        ticketTypes: true
      }
    });

    const total = await prisma.event.count({ where });

    res.json({
      data: events,
      meta: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getEvent = async (req, res, next) => {
  try {
    const { id } = req.params;
    const event = await prisma.event.findUnique({
      where: { id },
      include: {
        ticketTypes: true,
        organizer: { select: { name: true, email: true, avatar: true } },
        _count: {
          select: { rsvps: true, bookings: true }
        }
      }
    });

    if (!event) return res.status(404).json({ message: 'Event not found' });
    res.json(event);
  } catch (error) {
    next(error);
  }
};

export const createEvent = async (req, res, next) => {
  try {
    const { ticketTypes = [], organizerId: bodyOrganizerId, ...eventData } = req.body;
    if (req.file) eventData.bannerImage = `/uploads/${req.file.filename}`;

    eventData.maxCapacity = parseInt(eventData.maxCapacity, 10);
    eventData.isFree = eventData.isFree === 'true' || eventData.isFree === true;
    eventData.status = eventData.status || 'DRAFT';

    // Admin can assign event to a different organizer
    const organizerId = (req.user.role === 'ADMIN' && bodyOrganizerId) ? bodyOrganizerId : req.user.id;

    const event = await prisma.event.create({
      data: {
        ...eventData,
        organizerId,
        ticketTypes: {
          create: ticketTypes.map(ticket => ({
            name: ticket.name,
            price: Number(ticket.price) || 0,
            quantity: parseInt(ticket.quantity, 10),
            description: ticket.description || null
          }))
        }
      },
      include: { ticketTypes: true }
    });
    res.status(201).json(event);
  } catch (error) {
    next(error);
  }
};


export const updateEvent = async (req, res, next) => {
  try {
    const { id } = req.params;
    const event = await prisma.event.findUnique({ where: { id } });
    
    if (!event) return res.status(404).json({ message: 'Event not found' });
    if (event.organizerId !== req.user.id && req.user.role !== 'ADMIN') {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const data = { ...req.body };
    if (req.file) data.bannerImage = `/uploads/${req.file.filename}`;
    if (data.maxCapacity) data.maxCapacity = parseInt(data.maxCapacity);
    if (data.isFree !== undefined) data.isFree = data.isFree === 'true' || data.isFree === true;

    const updated = await prisma.event.update({
      where: { id },
      data
    });
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

export const deleteEvent = async (req, res, next) => {
  try {
    const { id } = req.params;
    const event = await prisma.event.findUnique({ where: { id } });
    
    if (!event) return res.status(404).json({ message: 'Event not found' });
    if (event.organizerId !== req.user.id && req.user.role !== 'ADMIN') {
      return res.status(403).json({ message: 'Forbidden' });
    }

    await prisma.event.update({
      where: { id },
      data: { status: 'CANCELLED' }
    });
    res.json({ message: 'Event cancelled successfully' });
  } catch (error) {
    next(error);
  }
};

export const getAttendees = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { page = 1, limit = 20 } = req.query;
    
    const event = await prisma.event.findUnique({ where: { id } });
    if (!event) return res.status(404).json({ message: 'Event not found' });
    if (event.organizerId !== req.user.id && req.user.role !== 'ADMIN') {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const skip = (page - 1) * limit;
    
    const bookings = await prisma.booking.findMany({
      where: { eventId: id, status: 'CONFIRMED' },
      skip: parseInt(skip),
      take: parseInt(limit),
      include: {
        user: { select: { id: true, name: true, email: true } },
        ticketType: { select: { name: true } }
      }
    });

    const total = await prisma.booking.count({ where: { eventId: id, status: 'CONFIRMED' } });
    
    res.json({
      data: bookings,
      meta: { total, page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(total / limit) }
    });
  } catch (error) {
    next(error);
  }
};

export const addTicketType = async (req, res, next) => {
  try {
    const { id } = req.params;
    const event = await prisma.event.findUnique({ where: { id } });
    
    if (!event) return res.status(404).json({ message: 'Event not found' });
    if (event.organizerId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });

    const ticketType = await prisma.ticketType.create({
      data: {
        ...req.body,
        eventId: id
      }
    });
    res.status(201).json(ticketType);
  } catch (error) {
    next(error);
  }
};

export const updateTicketType = async (req, res, next) => {
  try {
    const { eventId, ticketId } = req.params;
    const event = await prisma.event.findUnique({ where: { id: eventId } });
    
    if (!event) return res.status(404).json({ message: 'Event not found' });
    if (event.organizerId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });

    const currentTicket = await prisma.ticketType.findUnique({ where: { id: ticketId } });
    if (!currentTicket) return res.status(404).json({ message: 'Ticket type not found' });

    if (req.body.quantity && req.body.quantity < currentTicket.sold) {
      return res.status(400).json({ message: 'Cannot reduce quantity below already sold tickets' });
    }

    const updated = await prisma.ticketType.update({
      where: { id: ticketId },
      data: req.body
    });
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

export const deleteTicketType = async (req, res, next) => {
  try {
    const { eventId, ticketId } = req.params;
    const event = await prisma.event.findUnique({ where: { id: eventId } });
    
    if (!event) return res.status(404).json({ message: 'Event not found' });
    if (event.organizerId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });

    const bookings = await prisma.booking.count({ where: { ticketTypeId: ticketId } });
    if (bookings > 0) {
      return res.status(400).json({ message: 'Cannot delete ticket type with existing bookings' });
    }

    await prisma.ticketType.delete({ where: { id: ticketId } });
    res.json({ message: 'Ticket type deleted successfully' });
  } catch (error) {
    next(error);
  }
};
