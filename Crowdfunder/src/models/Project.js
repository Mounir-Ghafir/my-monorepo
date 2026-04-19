const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a title'],
        trim: true,
        maxlength: [100, 'Title cannot be more than 100 characters'],
    },
    description: {
        type: String,
        required: [true, 'Please add a description'],
        maxlength: [500, 'Description cannot be more than 500 characters'],
    },
    targetCapital: {
        type: Number,
        required: [true, 'Please add a target capital'],
    },
    currentCapital: {
        type: Number,
        default: 0,
    },
    status: {
        type: String,
        enum: ['open', 'closed'],
        default: 'open',
    },
    owner: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true,
    },
    maxInvestPercent: {
        type: Number,
        default: 50,
        min: [1, 'Max investment percent must be at least 1%'],
        max: [100, 'Max investment percent cannot exceed 100%'],
    },
    initialInvest: {
        type: Number,
        default: 0,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Project', ProjectSchema);
