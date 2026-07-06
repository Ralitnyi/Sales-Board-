const { celebrate, Joi } = require('celebrate');

const updateAnnouncementValidator = celebrate({
  params: {
    id: Joi.number().integer().positive().required(),
  },
  body: Joi.object({
    title: Joi.string().min(5).max(100).trim(),
    description: Joi.string().min(10).trim(),
    price: Joi.number().positive(),
    category: Joi.string().valid('electronics', 'furniture', 'clothing', 'books', 'other'),
    contactInfo: Joi.string().min(5).trim(),
  })
    .min(1)
    .messages({
      'object.min': 'At least one field must be provided for update',
    }),
});

module.exports = updateAnnouncementValidator;