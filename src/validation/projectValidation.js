const Joi = require('joi');

exports.createProjectSchema = Joi.object({
    title: Joi.string().required().min(3).max(100),
    description: Joi.string().required().min(10).max(500),
    targetCapital: Joi.number().required().positive(),
    maxInvestPercent: Joi.number().min(1).max(100).default(50),
    initialInvest: Joi.number().min(0).default(0)
});

exports.updateProjectSchema = Joi.object({
    title: Joi.string().min(3).max(100),
    description: Joi.string().min(10).max(500),
    targetCapital: Joi.number().positive(),
    maxInvestPercent: Joi.number().min(1).max(100),
    status: Joi.string().valid('open', 'closed')
});
