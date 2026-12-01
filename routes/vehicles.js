// routes/vehicles.js - all the vehicle pages
// Isaiah Olokude - 101021696 - INFR3120 Assignment 3
const express = require('express');
const router = express.Router();
const vehicleController = require('../controllers/vehicle');
const { requireAuth } = require('../config/auth');

// Read - list all vehicles (anyone can see this)
router.get('/', vehicleController.displayVehicleList);

// Create, Update and Delete - you have to be logged in (requireAuth)

// Create
router.get('/add', requireAuth, vehicleController.displayAddPage);
router.post('/add', requireAuth, vehicleController.processAddPage);

// Update
router.get('/edit/:id', requireAuth, vehicleController.displayEditPage);
router.post('/edit/:id', requireAuth, vehicleController.processEditPage);

// Delete (first a confirmation page, then the POST does the delete)
router.get('/delete/:id', requireAuth, vehicleController.displayDeletePage);
router.post('/delete/:id', requireAuth, vehicleController.performDelete);

module.exports = router;
