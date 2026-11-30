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

// Delete (first a confirmation page, then the POST does the delete)
router.get('/delete/:id', vehicleController.displayDeletePage);
router.post('/delete/:id', vehicleController.performDelete);

module.exports = router;
