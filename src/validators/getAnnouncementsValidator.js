const { celebrate, Joi } = require('celebrate');

const getAnnouncementsValidator = celebrate({
  query: {
    search: Joi.string().optional(),
    sort: Joi.string().valid('newest', 'oldest').default('newest'),
    page: Joi.number().integer().min(1).default(1),
  },
});

module.exports = getAnnouncementsValidator;
