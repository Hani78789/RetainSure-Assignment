import Joi from 'joi';

export const userValidation = {
  create: Joi.object({
    email: Joi.string().email().required(),
    name: Joi.string().min(2).max(50).required(),
    password: Joi.string().min(6).max(100).required(),
  }),

  update: Joi.object({
    email: Joi.string().email().optional(),
    name: Joi.string().min(2).max(50).optional(),
    password: Joi.string().min(6).max(100).optional(),
  }).min(1),

  login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  }),
};

export const urlValidation = {
  shorten: Joi.object({
    url: Joi.string().uri().required(),
  }),
};

export function validateRequest(schema: Joi.Schema, data: any) {
  const { error, value } = schema.validate(data);
  if (error) {
    throw new Error(error.details[0].message);
  }
  return value;
}