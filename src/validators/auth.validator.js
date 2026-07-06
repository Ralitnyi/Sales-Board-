const { celebrate, Joi } = require('celebrate');

const registerValidator = celebrate({
  body: {
    username: Joi.string().min(3).max(30).required().trim(),
    password: Joi.string().min(6).required(),
    name: Joi.string().min(2).required().trim(),
  },
});

const loginValidator = celebrate({
  body: {
    username: Joi.string().required().trim(),
    password: Joi.string().required(),
  },
});

module.exports = { registerValidator, loginValidator };
