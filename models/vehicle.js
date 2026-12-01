// models/vehicle.js
// Isaiah Olokude - 101021696 - INFR3120 Assignment 3
// Schema for a vehicle parked in the garage (saved in the "vehicles" collection)
const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
  plateNumber: {
    type: String,
    required: [true, 'Plate number is required'],
    trim: true,
    uppercase: true,
    maxlength: [10, 'Plate number can be at most 10 characters'],
    match: [/^[A-Z0-9 -]+$/, 'Plate number can only have letters, numbers, spaces and dashes']
  },
  ownerName: {
    type: String,
    required: [true, 'Owner name is required'],
    trim: true,
    maxlength: [50, 'Owner name can be at most 50 characters']
  },
  phone: { type: String, trim: true, maxlength: 20 },
  make: { type: String, required: [true, 'Make is required'], trim: true, maxlength: 30 },
  model: { type: String, required: [true, 'Model is required'], trim: true, maxlength: 30 },
  color: { type: String, trim: true, maxlength: 20 },
  level: {
    type: String,
    required: [true, 'Level is required'],
    enum: { values: ['P1', 'P2', 'P3', 'P4'], message: 'Please pick a valid level' }
  },
  spotNumber: {
    type: Number,
    required: [true, 'Spot number is required'],
    min: [1, 'Spot number must be between 1 and 150'],
    max: [150, 'Spot number must be between 1 and 150']
  },
  permitType: { type: String, enum: ['Hourly', 'Daily', 'Monthly', 'Reserved'], default: 'Hourly' },
  status: { type: String, enum: ['Parked', 'Reserved', 'Checked Out'], default: 'Parked' },
  checkIn: { type: Date, default: Date.now },
  notes: { type: String, trim: true, maxlength: [200, 'Notes can be at most 200 characters'] }
}, { timestamps: true });

module.exports = mongoose.model('Vehicle', vehicleSchema);
