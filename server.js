require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

console.log('Mongo URI:', process.env.MONGO_URI);


const authRoutes = require('./routes/auth');
const groupRoutes = require('./routes/groups');
const messageRoutes = require('./routes/messages');

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Modern async/await connection
async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');

    app.use('/api/auth', authRoutes);
    app.use('/api/groups', groupRoutes);
    app.use('/api/messages', messageRoutes);

    app.listen(5000, () => console.log('Server running on port 5000'));
  } catch (err) {
    console.error('MongoDB connection error:', err);
  }
}

startServer();