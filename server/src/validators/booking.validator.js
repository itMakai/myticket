import Joi from 'joi';

export const createBookingSchema = Joi.object({
  eventId: Joi.string().uuid().required(),
  ticketTypeId: Joi.string().uuid().required(),
  quantity: Joi.number().integer().min(1).required(),
  paymentMethod: Joi.string().valid('MPESA', 'STRIPE', 'FREE').required(),
  mpesaPhone: Joi.string().pattern(/^\+254\d{9}$/).when('paymentMethod', {
    is: 'MPESA',
    then: Joi.required(),
    otherwise: Joi.optional()
  }).messages({
    'string.pattern.base': 'Mpesa phone number must be in the format +254XXXXXXXXX'
  })
});

export const guestBookingSchema = Joi.object({
  guestName: Joi.string().min(2).max(100).required(),
  guestEmail: Joi.string().email().required(),
  guestPhone: Joi.string().min(10).max(20).required(),
  eventId: Joi.string().uuid().required(),
  ticketTypeId: Joi.string().uuid().required(),
  quantity: Joi.number().integer().min(1).required(),
  paymentMethod: Joi.string().valid('MPESA', 'STRIPE', 'FREE').required(),
  mpesaPhone: Joi.string().pattern(/^\+254\d{9}$/).when('paymentMethod', {
    is: 'MPESA',
    then: Joi.required(),
    otherwise: Joi.optional()
  }).messages({
    'string.pattern.base': 'Mpesa phone number must be in the format +254XXXXXXXXX'
  })
});

