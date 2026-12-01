// models/user.js
// Isaiah Olokude - 101021696 - INFR3120 Assignment 3
// Schema for a user who logged in with Google or GitHub
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  provider: { type: String, required: true, enum: ['google', 'github'] }, // which site they logged in with
  providerId: { type: String, required: true }, // their id on Google / GitHub
  displayName: { type: String, trim: true },
  email: { type: String, trim: true }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
