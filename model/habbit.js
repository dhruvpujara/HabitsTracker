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
        enum: ['Daily', 'Weekly', 'Monthly']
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

const Habbit1 = mongoose.model('Habbit1', habbitSchema);
const Habbit2 = mongoose.model('Habbit2', percentageHabitSchema);

module.exports = {
    Habbit1,
    Habbit2
};