const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/eventsController');

// POST   /api/events
router.post('/', ctrl.createEvent);

// GET    /api/events
router.get('/', ctrl.listEvents);

// GET    /api/events/:id
router.get('/:id', ctrl.getEvent);

// PUT    /api/events/:id
router.put('/:id', ctrl.updateEvent);

// DELETE /api/events/:id
router.delete('/:id', ctrl.deleteEvent);

module.exports = router;