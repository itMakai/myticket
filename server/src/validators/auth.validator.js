import Joi from 'joi';

export const registerSchema = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  password: Joi.string()
    .min(8)
    .pattern(new RegExp('(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9])'))
    .required()
    .messages({
      'string.pattern.base': 'Password must contain at least one uppercase letter, one number, and one special character.'
    }),
  role: Joi.string().valid('ATTENDEE', 'ORGANIZER', 'ADMIN').default('ATTENDEE')
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});
