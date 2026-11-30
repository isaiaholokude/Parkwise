// routes/vehicles.js - all the vehicle pages
const express = require('express');
const router = express.Router();
const vehicleController = require('../controllers/vehicle');

// Read - list all vehicles
router.get('/', vehicleController.displayVehicleList);

// Create
router.get('/add', vehicleController.displayAddPage);
router.post('/add', vehicleController.processAddPage);

// Update
router.get('/edit/:id', vehicleController.displayEditPage);
router.post('/edit/:id', vehicleController.processEditPage);

module.exports = router;
