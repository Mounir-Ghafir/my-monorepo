const mongoose = require('mongoose');

const InvestmentSchema = new mongoose.Schema({
    investor: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true,
    },
    project: {
        type: mongoose.Schema.ObjectId,
        ref: 'Project',
        required: true,
    },
    amount: {
        type: Number,
        required: [true, 'Please add an investment amount'],
    },
    percentage: {
        type: Number,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Investment', InvestmentSchema);
