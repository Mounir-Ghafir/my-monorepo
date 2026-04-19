const Joi = require('joi');

exports.investSchema = Joi.object({
    amount: Joi.number().required().positive()
});

exports.addBalanceSchema = Joi.object({
    amount: Joi.number().required().positive()
});
