const { celebrate, Joi } = require('celebrate');

const updateAnnouncementValidator = celebrate({
  params: {
    id: Joi.number().integer().positive().required(),
  },
  body: Joi.object({
    title: Joi.string().optional().trim(),
    description: Joi.string().optional().trim(),
    price: Joi.number().positive().optional().prefs({ convert: true }),
    category: Joi.string().optional(),
    contactInfo: Joi.string().optional().trim(),
  })
    .or('title', 'description', 'price', 'category', 'contactInfo')
    .messages({
      'object.missing': 'At least one field must be provided for update',
    }),
});

module.exports = updateAnnouncementValidator;
