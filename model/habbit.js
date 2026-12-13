const mongoose = require('mongoose');

const habbitSchema = new mongoose.Schema({
    habitName: {
        type: String,
        required: true
    },
    habitType: {
        type: String,
        required: true,
        enum: ['yes or no', 'measurable']
    },
    target: {
        type: Number,
        default: 3
    },
    isCompletedToday: {
        type: Boolean,
        default: false,
        required: true
    },
    alternative: {
        type: [String],
        default: []
    },
    frequency: {
        type: String,
        required: true
    },
    habitQuestion: {
        type: String,
        required: true
    },
    icon: {
        type: String,
        default: 'check_circle' // Default icon
    },
    iconColor: {
        type: String,
        default: '#6366f1' // Default color
    },
    completedDates: {
        type: [String],
        default: []
    }
});

const percentageHabitSchema = new mongoose.Schema({
    habitName: {
        type: String,
        required: true
    }, habitType: {
        type: String,
        required: true,
        enum: ['yes or no', 'measurable']
    }, isCompletedToday: {
        type: Boolean,
        default: false,
        required: true
    },
    frequency: {
        type: String,
        required: true,
        enum: ['daily', 'weekly', 'monthly']
    },
    measurementUnit: {
        type: String,
        enum: ['hours', 'minutes', 'litres', 'kgs', 'Numbers']
    },
    target: {
        type: Number
    },
    alternative: {
        type: [String],
        default: []
    },
    achievedTarget: {
        type: Number
    },
    habitQuestion: {
        type: String,
        required: true
    },
    todaysPercentage: {
        type: Number
    },
    icon: {
        type: String,
        default: 'check_circle' // Default icon
    },
    iconColor: {
        type: String,
        default: '#6366f1' // Default color
    },
    completedDates: {
        type: mongoose.Schema.Types.Mixed,
        default: {}
    }
})

const finalHabitSchema = new mongoose.Schema({
    habitName: {
        type: String,
        required: true
    },
    habitType: {
        type: String,
        required: true,
        enum: ['yes or no', 'measurable']
    },
    habitQuestion: {
        type: String,
        required: true
    },
    measurementUnit: {
        type: String,
        enum: ['hours', 'minutes', 'litres', 'kgs', 'Numbers']
    },
    frequency: {
        type: String,
        required: true,
        enum: ['daily', 'weekly', 'monthly']
    },
    icon: {
        type: String,
        default: 'check_circle' // Default icon
    },
    iconColor: {
        type: String,
        default: '#6366f1' // Default color
    },
    target: {
        type: Number,
        default: 3
    },
    achievedTarget: {
        type: Number
    },
    todaysPercentage: {
        type: Number
    },
    isCompletedToday: {
        type: Boolean,
        default: false,
        required: true
    },
    completedDates: {
        type: [String],
        default: []
    },
    alternative: {
        type: [String],
        default: []
    },
});

module.exports = mongoose.model('Habit', finalHabitSchema);