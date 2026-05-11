// app.js
require('dotenv').config();
const express = require('express');
const loggerMw = require('./middlewares/logger.middleware');
const rateLimiter = require('./middlewares/rateLimiter.middleware');
const studentCtrl = require('./controllers/student.controller');

const app = express();
app.use(loggerMw); // Logger wraps everything
app.use(express.json());
app.use(rateLimiter()); // Blocks spam before hitting the routes

app.get('/api/students', studentCtrl.list);

app.listen(3000, () => console.log('EduNode running on port 3000'));