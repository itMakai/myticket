import Joi from 'joi';

export const ticketTypeSchema = Joi.object({
  name: Joi.string().required(),
  price: Joi.number().min(0).required(),
  quantity: Joi.number().integer().min(1).required(),
  description: Joi.string().allow('', null)
});

export const createEventSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().allow('', null),
  category: Joi.string().required(),
  venue: Joi.string().required(),
  address: Joi.string().required(),
  city: Joi.string().required(),
  startDate: Joi.date().iso().required(),
  endDate: Joi.date().iso().min(Joi.ref('startDate')).required(),
  isFree: Joi.boolean().default(false),
  maxCapacity: Joi.number().integer().min(1).required(),
  status: Joi.string().valid('DRAFT', 'PUBLISHED').default('DRAFT'),
  bannerImage: Joi.string().uri().allow('', null),
  ticketTypes: Joi.array().items(ticketTypeSchema).when('isFree', {
    is: false,
    then: Joi.array().min(1).required(),
    otherwise: Joi.array().max(0)
  })
}).unknown(false);

export const updateEventSchema = Joi.object({
  title: Joi.string(),
  description: Joi.string().allow('', null),
  category: Joi.string(),
  venue: Joi.string(),
  address: Joi.string(),
  city: Joi.string(),
  startDate: Joi.date().iso(),
  endDate: Joi.date().iso().min(Joi.ref('startDate')),
  isFree: Joi.boolean(),
  maxCapacity: Joi.number().integer().min(1),
  status: Joi.string().valid('DRAFT', 'PUBLISHED', 'CANCELLED', 'COMPLETED')
}).min(1);

