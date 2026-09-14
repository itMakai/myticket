import prisma from '../config/db.js';
import { initiatePayment } from '../services/payment/paymentService.js';
import { generateQR } from '../utils/generateQR.js';

export const createBooking = async (req, res, next) => {
  try {
    const { eventId, ticketTypeId, quantity, paymentMethod, mpesaPhone } = req.body;
    const userId = req.user.id;

    // Transaction for safe booking
    const result = await prisma.$transaction(async (tx) => {
      const event = await tx.event.findUnique({ where: { id: eventId } });
      if (!event || event.status !== 'PUBLISHED') throw new Error('Event not available');

      const ticketType = await tx.ticketType.findUnique({ where: { id: ticketTypeId } });
      if (!ticketType || ticketType.eventId !== eventId) throw new Error('Invalid ticket type');

      if (ticketType.sold + quantity > ticketType.quantity) {
        throw new Error('Not enough tickets available');
      }

      // Check max capacity
      const totalEventBookings = await tx.booking.aggregate({
        where: { eventId, status: { in: ['CONFIRMED', 'PENDING_PAYMENT'] } },
        _sum: { quantity: true }
      });
      const currentTotal = totalEventBookings._sum.quantity || 0;
      if (currentTotal + quantity > event.maxCapacity) {
        throw new Error('Event is at maximum capacity');
      }

      const totalPrice = Number(ticketType.price) * quantity;
      
      let status = 'PENDING_PAYMENT';
      let paymentStatus = 'PENDING';
      
      if (paymentMethod === 'FREE' && Number(ticketType.price) === 0) {
        status = 'CONFIRMED';
        paymentStatus = 'COMPLETED';
      } else if (paymentMethod === 'FREE' && Number(ticketType.price) > 0) {
        throw new Error('Payment required for this ticket');
      }

      // Increment sold
      await tx.ticketType.update({
        where: { id: ticketTypeId },
        data: { sold: { increment: quantity } }
      });

      // Create booking
      const booking = await tx.booking.create({
        data: {
          userId,
          eventId,
          ticketTypeId,
          quantity,
          totalPrice,
          paymentMethod,
          status,
          paymentStatus,
          mpesaPhone: mpesaPhone || null,
        }
      });

      // Generate QR
      const qrData = {
        bookingId: booking.id,
        userId: booking.userId,
        eventId: booking.eventId,
        ticketTypeId: booking.ticketTypeId,
        quantity: booking.quantity
      };
      
      const qrCode = await generateQR(qrData);
      
      const updatedBooking = await tx.booking.update({
        where: { id: booking.id },
        data: { qrCode }
      });

      return updatedBooking;
    });

    // Handle payment initiation if not free
    if (result.status === 'PENDING_PAYMENT') {
      try {
        const paymentResult = await initiatePayment(paymentMethod, result);
        
        if (paymentMethod === 'MPESA') {
          await prisma.booking.update({
            where: { id: result.id },
            data: { checkoutRequestId: paymentResult.checkoutRequestId }
          });
        }

        if (paymentResult.status === 'completed') {
          result.status = 'CONFIRMED';
          result.paymentStatus = 'COMPLETED';
          result.transactionId = paymentResult.transactionId;
          await prisma.booking.update({
            where: { id: result.id },
            data: {
              status: 'CONFIRMED',
              paymentStatus: 'COMPLETED',
              transactionId: paymentResult.transactionId
            }
          });
        }
        
        return res.status(201).json({ booking: result, payment: paymentResult });
      } catch (err) {
        // Reverse sold count if payment initiation fails entirely
        await prisma.ticketType.update({
          where: { id: result.ticketTypeId },
          data: { sold: { decrement: result.quantity } }
        });
        await prisma.booking.update({
          where: { id: result.id },
          data: { status: 'CANCELLED', paymentStatus: 'FAILED' }
        });
        throw err;
      }
    }

    res.status(201).json({ booking: result });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getBookings = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const bookings = await prisma.booking.findMany({
      where: { userId: req.user.id },
      skip: parseInt(skip),
      take: parseInt(limit),
      orderBy: { createdAt: 'desc' },
      include: {
        event: { select: { title: true, startDate: true, venue: true, bannerImage: true } },
        ticketType: { select: { name: true, price: true } }
      }
    });

    const total = await prisma.booking.count({ where: { userId: req.user.id } });

    res.json({
      data: bookings,
      meta: { total, page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(total / limit) }
    });
  } catch (error) {
    next(error);
  }
};

export const getBooking = async (req, res, next) => {
  try {
    const { id } = req.params;
    const booking = await prisma.booking.findUnique({
      where: { id },
      include: {
        event: true,
        ticketType: true,
        user: { select: { name: true, email: true } }
      }
    });

    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    if (booking.userId !== req.user.id && req.user.role !== 'ADMIN' && booking.event.organizerId !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    res.json(booking);
  } catch (error) {
    next(error);
  }
};

export const cancelBooking = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    await prisma.$transaction(async (tx) => {
      const booking = await tx.booking.findUnique({ where: { id } });
      
      if (!booking) throw new Error('Booking not found');
      if (booking.userId !== req.user.id) throw new Error('Forbidden');
      if (booking.status === 'CANCELLED') throw new Error('Booking already cancelled');

      await tx.booking.update({
        where: { id },
        data: {
          status: 'CANCELLED',
          paymentStatus: booking.paymentStatus === 'COMPLETED' ? 'REFUNDED' : 'FAILED' // Mark for refund if paid
        }
      });

      await tx.ticketType.update({
        where: { id: booking.ticketTypeId },
        data: { sold: { decrement: booking.quantity } }
      });
    });

    res.json({ message: 'Booking cancelled successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const verifyBooking = async (req, res, next) => {
  try {
    const { id } = req.params;
    const booking = await prisma.booking.findUnique({
      where: { id },
      include: {
        event: { select: { title: true, startDate: true, endDate: true, venue: true, city: true, bannerImage: true } },
        ticketType: { select: { name: true } },
        user: { select: { name: true, email: true } }
      }
    });

    if (!booking) return res.status(404).json({ message: 'Ticket not found' });

    res.json({
      id: booking.id,
      status: booking.status,
      paymentStatus: booking.paymentStatus,
      quantity: booking.quantity,
      holderName: booking.user.name,
      holderEmail: booking.user.email,
      ticketType: booking.ticketType.name,
      event: booking.event,
      createdAt: booking.createdAt,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Guest checkout — no login required.
 * Finds or creates a user by email, then creates a booking on their behalf.
 */
export const guestCreateBooking = async (req, res, next) => {
  try {
    const { guestName, guestEmail, guestPhone, eventId, ticketTypeId, quantity, paymentMethod, mpesaPhone } = req.body;

    // Find or create a guest user account by email
    let user = await prisma.user.findUnique({ where: { email: guestEmail } });

    if (!user) {
      // Create a lightweight guest account (no password needed — they access via verify link/email)
      const crypto = await import('crypto');
      const randomPassword = crypto.randomBytes(16).toString('hex');
      const bcrypt = await import('bcryptjs');
      const hashedPassword = await bcrypt.hash(randomPassword, 10);

      user = await prisma.user.create({
        data: {
          name: guestName,
          email: guestEmail,
          phone: guestPhone,
          password: hashedPassword,
          role: 'ATTENDEE',
          isActive: true,
        }
      });
    }

    // Now create booking using the resolved userId — reuse core booking logic
    const result = await prisma.$transaction(async (tx) => {
      const event = await tx.event.findUnique({ where: { id: eventId } });
      if (!event || event.status !== 'PUBLISHED') throw new Error('Event not available');

      const ticketType = await tx.ticketType.findUnique({ where: { id: ticketTypeId } });
      if (!ticketType || ticketType.eventId !== eventId) throw new Error('Invalid ticket type');
      if (ticketType.sold + quantity > ticketType.quantity) throw new Error('Not enough tickets available');

      const totalEventBookings = await tx.booking.aggregate({
        where: { eventId, status: { in: ['CONFIRMED', 'PENDING_PAYMENT'] } },
        _sum: { quantity: true }
      });
      const currentTotal = totalEventBookings._sum.quantity || 0;
      if (currentTotal + quantity > event.maxCapacity) throw new Error('Event is at maximum capacity');

      const totalPrice = Number(ticketType.price) * quantity;

      let status = 'PENDING_PAYMENT';
      let paymentStatus = 'PENDING';
      if (paymentMethod === 'FREE' && Number(ticketType.price) === 0) {
        status = 'CONFIRMED';
        paymentStatus = 'COMPLETED';
      } else if (paymentMethod === 'FREE' && Number(ticketType.price) > 0) {
        throw new Error('Payment required for this ticket');
      }

      await tx.ticketType.update({ where: { id: ticketTypeId }, data: { sold: { increment: quantity } } });

      const booking = await tx.booking.create({
        data: {
          userId: user.id,
          eventId,
          ticketTypeId,
          quantity,
          totalPrice,
          paymentMethod,
          status,
          paymentStatus,
          mpesaPhone: mpesaPhone || null,
        }
      });

      const qrCode = await generateQR({ bookingId: booking.id });
      const updatedBooking = await tx.booking.update({ where: { id: booking.id }, data: { qrCode } });

      return updatedBooking;
    });

    // Handle payment initiation if paid
    if (result.status === 'PENDING_PAYMENT') {
      try {
        const paymentResult = await initiatePayment(paymentMethod, result);
        if (paymentMethod === 'MPESA') {
          await prisma.booking.update({ where: { id: result.id }, data: { checkoutRequestId: paymentResult.checkoutRequestId } });
        }
        return res.status(201).json({ booking: result, payment: paymentResult, guestEmail, isGuest: true });
      } catch (err) {
        await prisma.ticketType.update({ where: { id: result.ticketTypeId }, data: { sold: { decrement: result.quantity } } });
        await prisma.booking.update({ where: { id: result.id }, data: { status: 'CANCELLED', paymentStatus: 'FAILED' } });
        throw err;
      }
    }

    res.status(201).json({ booking: result, guestEmail, isGuest: true });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
