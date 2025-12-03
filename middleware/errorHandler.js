module.exports = (err, req, res, next) => {
    console.error(err && err.stack ? err.stack : err);
    res.status(500).json({ error: 'Server Error', message: err.message || '' });
};