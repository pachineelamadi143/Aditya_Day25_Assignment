const express = require('express');
const app = express();

app.use(express.json());

const courseRoutes = require('./routes/courses');
const userRoutes = require('./routes/users');

app.use('/api/courses', courseRoutes);
app.use('/api/users', userRoutes);

app.get('/status', (req, res) => {
  res.status(200).json({ message: 'App is live' });
});

module.exports = app;