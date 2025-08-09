// Load environment variables from .env
require('dotenv').config();

// Import required packages
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/db');
const logger = require('./config/logger');             // Winston logger
const errorHandler = require('./middleware/errorHandler'); // Error handler middleware

// Import your auth routes
const authRoutes = require('./routes/auth');

// Create express app
const app = express();

// Security middlewares
app.use(helmet()); // Adds security headers
app.use(cors({
  origin: 'http://localhost:5173', // Change this to your frontend's URL, no trailing slash
  credentials: true
}));
app.use(cookieParser());
app.use(express.json({ limit: '10kb' })); // Limit body size

// Rate limiter: limit repeated requests on auth routes (signup/login)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // limit each IP to 10 requests per windowMs
  message: 'Too many requests from this IP, please try again after 15 minutes'
});

// Apply rate limiting only to auth routes
app.use('/api/auth', authLimiter, authRoutes);

// Test route
app.get('/', (req, res) => {
  res.send('✅ Backend server is working and secure!');
});

// Error handling middleware (must be after all routes)
app.use(errorHandler);

// Start the server
const PORT = process.env.PORT || 5000;
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      logger.info(`🚀 Server running on port ${PORT}`);
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    logger.error('Failed to connect to DB:', err);
    console.error('Failed to connect to DB:', err);
    process.exit(1);
  });
