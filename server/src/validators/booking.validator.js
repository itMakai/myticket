import Joi from 'joi';

export const createBookingSchema = Joi.object({
  eventId: Joi.string().uuid().required(),
  ticketTypeId: Joi.string().uuid().required(),
  quantity: Joi.number().integer().min(1).required(),
  paymentMethod: Joi.string().valid('MPESA', 'STRIPE', 'FREE').required(),
  mpesaPhone: Joi.string().pattern(/^\+254\d{9}$/).when('paymentMethod', {
    is: 'MPESA',
    then: Joi.required(),
    otherwise: Joi.forbidden()
  }).messages({
    'string.pattern.base': 'Mpesa phone number must be in the format +254XXXXXXXXX'
  })
});
