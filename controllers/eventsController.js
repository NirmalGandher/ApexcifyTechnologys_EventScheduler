const Event = require('../models/Event');
const Joi = require('joi');
const mongoose = require('mongoose');

const eventSchema = Joi.object({
    title: Joi.string().min(1).max(200).required(),
    description: Joi.string().allow('', null),
    location: Joi.string().allow('', null),
    startTime: Joi.date().required(),
    endTime: Joi.date().required(),
    attendees: Joi.array().items(Joi.object({
        name: Joi.string().allow('', null),
        email: Joi.string().email().allow('', null)
    })).optional()
});

// Create event
exports.createEvent = async(req, res, next) => {
    try {
        const { error, value } = eventSchema.validate(req.body);
        if (error) return res.status(400).json({ error: error.details[0].message });

        if (new Date(value.endTime) <= new Date(value.startTime)) {
            return res.status(400).json({ error: 'endTime must be after startTime' });
        }

        const ev = new Event(value);
        await ev.save();
        res.status(201).json(ev);
    } catch (err) { next(err); }
};

// List events with optional filters: ?page=1&limit=10&from=2025-01-01&to=2025-01-31
exports.listEvents = async(req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = Math.min(50, parseInt(req.query.limit) || 10);
        const skip = (page - 1) * limit;

        const filter = {};
        if (req.query.from || req.query.to) {
            filter.startTime = {};
            if (req.query.from) filter.startTime.$gte = new Date(req.query.from);
            if (req.query.to) filter.startTime.$lte = new Date(req.query.to);
        }

        const [total, events] = await Promise.all([
            Event.countDocuments(filter),
            Event.find(filter).sort({ startTime: 1 }).skip(skip).limit(limit)
        ]);

        res.json({ total, page, limit, data: events });
    } catch (err) { next(err); }
};

// Get single event
exports.getEvent = async(req, res, next) => {
    try {
        const id = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ error: 'Invalid ID' });

        const ev = await Event.findById(id);
        if (!ev) return res.status(404).json({ error: 'Event not found' });
        res.json(ev);
    } catch (err) { next(err); }
};

// Update event
exports.updateEvent = async(req, res, next) => {
    try {
        const id = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ error: 'Invalid ID' });

        const { error, value } = eventSchema.validate(req.body);
        if (error) return res.status(400).json({ error: error.details[0].message });
        if (new Date(value.endTime) <= new Date(value.startTime)) {
            return res.status(400).json({ error: 'endTime must be after startTime' });
        }

        const updated = await Event.findByIdAndUpdate(id, value, { new: true });
        if (!updated) return res.status(404).json({ error: 'Event not found' });
        res.json(updated);
    } catch (err) { next(err); }
};

// Delete event
exports.deleteEvent = async(req, res, next) => {
    try {
        const id = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ error: 'Invalid ID' });

        const removed = await Event.findByIdAndDelete(id);
        if (!removed) return res.status(404).json({ error: 'Event not found' });
        res.json({ message: 'Event deleted' });
    } catch (err) { next(err); }
};