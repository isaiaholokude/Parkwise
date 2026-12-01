// config/db.js
// Isaiah Olokude - 101021696 - INFR3120 Assignment 3
// Connects to MongoDB Atlas using the connection string from the .env file,
// so the username and password are never written in the code.
const mongoose = require('mongoose');
const dns = require('dns');

// some routers can't look up "mongodb+srv" addresses, so use Google/Cloudflare DNS
dns.setServers(['8.8.8.8', '1.1.1.1']);

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');
  } catch (err) {
    console.log('Could not connect to MongoDB: ' + err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
