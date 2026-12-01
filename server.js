// server.js
// Isaiah Olokude - 101021696 - INFR3120 Assignment 3
// Starts the app. Loads the .env file first so the database string is available.
require('dotenv').config();

const connectDB = require('./config/db');
const app = require('./app');

const PORT = process.env.PORT || 3000;

// stop if the .env file is missing something important
if (!process.env.MONGO_URI || !process.env.SESSION_SECRET) {
  console.log('MONGO_URI or SESSION_SECRET is missing. Copy .env.example to .env and fill it in.');
  process.exit(1);
}

// connect to the database first, then start listening
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
