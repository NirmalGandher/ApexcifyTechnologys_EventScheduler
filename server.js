require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const eventsRouter = require('./routes/events');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.use('/api/events', eventsRouter);

// healthcheck
app.get('/', (req, res) => res.send({ ok: true, msg: 'Event Scheduler API' }));

// error handling middleware (last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));