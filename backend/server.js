const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Import Routes
const authRoutes = require('./routes/auth');
const projectRoutes = require('./routes/projects');
const taskRoutes = require('./routes/tasks');
const checkInRoutes = require('./routes/checkins');
const messageRoutes = require('./routes/messages');

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/checkins', checkInRoutes);
app.use('/api/messages', messageRoutes);

// Database is initialized with no mock seed data, starting completely clean.


// Serve Static Assets in Production
if (process.env.NODE_ENV === 'production' || true) {
  // We enable static serving by default so that Vite build is served if it exists
  const frontendDistPath = path.join(__dirname, '../frontend/dist');
  app.use(express.static(frontendDistPath));

  app.get(/^\/(?!api).*/, (req, res) => {
    res.sendFile(path.join(frontendDistPath, 'index.html'));
  });
}

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: err.message || 'An internal server error occurred',
    error: process.env.NODE_ENV === 'production' ? {} : err
  });
});

// Port and MongoDB setup
const PORT = process.env.PORT || 5005;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/flowboard';

console.log('Connecting to MongoDB...');
mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('MongoDB Connected Successfully.');
    
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log(`Access the backend at http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('MongoDB Connection Failure.');
    console.error('Details:', err.message);
    console.log('--- ACTION REQUIRED ---');
    console.log('Make sure MongoDB is running locally on mongodb://127.0.0.1:27017/flowboard');
    console.log('Or set the MONGODB_URI environment variable in a .env file.');
    console.log('-----------------------');
    
    // We start the server anyway so that it doesn't crash deployment, but endpoints will report errors.
    app.listen(PORT, () => {
      console.log(`Server starting on port ${PORT} (Database Offline Mode)`);
    });
  });
