const mongoose = require('mongoose');

const attendeeSchema = new mongoose.Schema({
    name: { type: String },
    email: { type: String }
}, { _id: false });

const eventSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    description: { type: String },
    location: { type: String },
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },
    attendees: [attendeeSchema],
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Event', eventSchema);