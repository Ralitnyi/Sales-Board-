const { celebrate, Joi } = require('celebrate');

const announcementIdValidator = celebrate({
  params: {
    id: Joi.number().integer().positive().required(),
  },
});

module.exports = announcementIdValidator;
