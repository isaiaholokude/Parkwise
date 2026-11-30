// controllers/vehicle.js
// Logic for the vehicle pages
const Vehicle = require('../models/vehicle');

const levels = ['P1', 'P2', 'P3', 'P4'];

/* ---------- READ ---------- */

// GET /vehicles - list of all vehicles
module.exports.displayVehicleList = async (req, res, next) => {
  try {
    const vehicles = await Vehicle.find().sort({ level: 1, spotNumber: 1 });

    // count how many spots are used on each level
    const inGarage = await Vehicle.find({ status: { $ne: 'Checked Out' } });
    const counts = { P1: 0, P2: 0, P3: 0, P4: 0 };
    inGarage.forEach((v) => counts[v.level]++);

    res.render('vehicles/list', {
      title: 'Vehicle Directory',
      vehicles,
      counts,
      levels
    });
  } catch (err) {
    next(err);
  }
};
