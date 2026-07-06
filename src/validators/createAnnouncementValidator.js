const { celebrate, Joi } = require('celebrate');

const createAnnouncementValidator = celebrate({
  body: Joi.object({
    title: Joi.string().required().min(5).max(100).trim(),
    description: Joi.string().required().min(10).trim(),
    price: Joi.number().positive().required(),
    category: Joi.string().required().valid('electronics', 'furniture', 'clothing', 'books', 'other'),
    contactInfo: Joi.string().required().min(5).trim(),
  }),
});

module.exports = createAnnouncementValidator;