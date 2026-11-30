// server.js
// Starts the app. Loads the .env file first so the database string is available.
require('dotenv').config();

const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 3000;

// stop if the .env file is missing the connection string
if (!process.env.MONGO_URI) {
  console.log('MONGO_URI is missing. Copy .env.example to .env and add your connection string.');
  process.exit(1);
}

// connect to the database first, then start listening
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
