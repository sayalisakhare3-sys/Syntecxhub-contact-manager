const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/contactdb')
  .then(() => console.log('MongoDB Connected Successfully'))
  .catch(err => console.log(err));

// Test Route
app.get('/', (req, res) => {
  res.send('Contact Manager Backend Running');
});
app.use('/api/contacts', require('./routes/contactRoutes'));

// Server Start
app.listen(5000, () => {
  console.log('Server running on port 5000');
});