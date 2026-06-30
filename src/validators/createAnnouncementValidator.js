const { celebrate, Joi } = require('celebrate');

const createAnnouncementValidator = celebrate({
  body: {
    title: Joi.string().required().trim(),
    description: Joi.string().required().trim(),
    price: Joi.number().positive().required().prefs({ convert: true }),
    category: Joi.string().required(),
    contactInfo: Joi.string().required().trim(),
  },
});

module.exports = createAnnouncementValidator;
