import prisma from '../config/db.js';

export const getStats = async (req, res, next) => {
  try {
    const organizerId = req.user.id;

    const [totalEvents, upcomingEvents, bookings] = await Promise.all([
      prisma.event.count({ where: { organizerId } }),
      prisma.event.count({ 
        where: { 
          organizerId, 
          startDate: { gt: new Date() },
          status: 'PUBLISHED'
        } 
      }),
      prisma.booking.findMany({
        where: { 
          event: { organizerId },
          status: 'CONFIRMED'
        },
        select: { quantity: true, totalPrice: true }
      })
    ]);

    let totalRevenue = 0;
    let totalTicketsSold = 0;

    bookings.forEach(b => {
      totalRevenue += Number(b.totalPrice);
      totalTicketsSold += b.quantity;
    });

    res.json({
      totalEvents,
      upcomingEvents,
      totalRevenue,
      totalTicketsSold
    });
  } catch (error) {
    next(error);
  }
};

export const getOrganizerEvents = async (req, res, next) => {
  try {
    const events = await prisma.event.findMany({
      where: { organizerId: req.user.id },
      orderBy: { createdAt: 'desc' },
      include: {
        _count: {
          select: { rsvps: true }
        },
        ticketTypes: {
          select: { quantity: true, sold: true, price: true }
        }
      }
    });

    const enrichedEvents = events.map(event => {
      let revenue = 0;
      let totalSold = 0;
      
      event.ticketTypes.forEach(tt => {
        totalSold += tt.sold;
        revenue += (Number(tt.price) * tt.sold);
      });

      return {
        ...event,
        stats: {
          revenue,
          ticketsSold: totalSold,
          rsvps: event._count.rsvps
        }
      };
    });

    res.json(enrichedEvents);
  } catch (error) {
    next(error);
  }
};
