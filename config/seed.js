// config/seed.js
// Isaiah Olokude - 101021696 - INFR3120 Assignment 3
// Adds some sample vehicles so the directory isn't empty.
// Run with: npm run seed   (this deletes all existing vehicles first!)
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./db');
const Vehicle = require('../models/vehicle');

const sampleVehicles = [
  { plateNumber: 'CAVX 482', ownerName: 'Amara Okafor', phone: '905-555-0142', make: 'Toyota', model: 'RAV4', color: 'Silver', level: 'P1', spotNumber: 12, permitType: 'Monthly' },
  { plateNumber: 'BKRT 901', ownerName: 'Liam Chen', make: 'Honda', model: 'Civic', color: 'Blue', level: 'P1', spotNumber: 27 },
  { plateNumber: 'MOTO 55', ownerName: 'Priya Patel', make: 'Kawasaki', model: 'Ninja 400', color: 'Green', level: 'P1', spotNumber: 140, permitType: 'Daily' },
  { plateNumber: 'EV 2024', ownerName: 'Sofia Martinez', make: 'Tesla', model: 'Model 3', color: 'White', level: 'P2', spotNumber: 4, permitType: 'Daily', notes: 'Using EV charger' },
  { plateNumber: 'TRK 7731', ownerName: 'Daniel Brooks', make: 'Ford', model: 'F-150', color: 'Black', level: 'P3', spotNumber: 88, status: 'Checked Out' },
  { plateNumber: 'RSV 1001', ownerName: 'Faculty Office', make: 'Hyundai', model: 'Ioniq 5', color: 'Grey', level: 'P4', spotNumber: 1, permitType: 'Reserved', status: 'Reserved' }
];

async function seed() {
  await connectDB();
  await Vehicle.deleteMany({});
  await Vehicle.insertMany(sampleVehicles);
  console.log('Added ' + sampleVehicles.length + ' vehicles');
  await mongoose.disconnect();
}

seed();
