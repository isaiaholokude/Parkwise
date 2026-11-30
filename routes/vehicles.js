// routes/vehicles.js - all the vehicle pages
const express = require('express');
const router = express.Router();
const vehicleController = require('../controllers/vehicle');

// Read - list all vehicles
router.get('/', vehicleController.displayVehicleList);

module.exports = router;
