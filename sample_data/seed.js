require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Event = require('../models/Event');

(async function seed() {
    try {
        await connectDB();
        await Event.deleteMany({});
        const now = new Date();
        const items = [{
                title: 'Team Standup',
                startTime: new Date(now.getTime() + 3600 * 1000),
                endTime: new Date(now.getTime() + 7200 * 1000),
                location: 'Zoom',
                description: 'Daily standup meeting',
                attendees: [{ name: 'A', email: 'a@example.com' }]
            },
            {
                title: 'Project Planning',
                startTime: new Date(now.getTime() + 86400 * 1000),
                endTime: new Date(now.getTime() + 90000 * 1000),
                location: 'Office',
                description: 'Sprint planning meeting',
                attendees: []
            }
        ];
        await Event.insertMany(items);
        console.log('Seeded', items.length, 'events');
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
})();