// controllers/vehicle.js
// Logic for the vehicle pages
const Vehicle = require('../models/vehicle');

// values for the dropdowns in the form
const levels = ['P1', 'P2', 'P3', 'P4'];
const permits = ['Hourly', 'Daily', 'Monthly', 'Reserved'];
const statuses = ['Parked', 'Reserved', 'Checked Out'];

// messages shown at the top of the list after an action
const messages = {
  added: 'Vehicle checked in successfully.'
};

// only take the fields we actually want from the form
// (so nobody can add extra fields to the database)
function getFormData(body) {
  return {
    plateNumber: body.plateNumber,
    ownerName: body.ownerName,
    phone: body.phone,
    make: body.make,
    model: body.model,
    color: body.color,
    level: body.level,
    spotNumber: body.spotNumber,
    permitType: body.permitType,
    status: body.status,
    notes: body.notes
  };
}

// turns mongoose validation errors into a simple list of messages
function getErrors(err) {
  return Object.values(err.errors).map((e) => {
    if (e.name === 'CastError') return e.path + ' has an invalid value';
    return e.message;
  });
}

// shows the form again with the error messages
function showForm(res, title, vehicle, errors) {
  res.render('vehicles/form', { title, vehicle, errors, levels, permits, statuses });
}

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
      levels,
      message: messages[req.query.msg]
    });
  } catch (err) {
    next(err);
  }
};

/* ---------- CREATE ---------- */

// GET /vehicles/add - show the empty form
module.exports.displayAddPage = (req, res) => {
  showForm(res, 'Check In Vehicle', {}, []);
};

// POST /vehicles/add - save the new vehicle
module.exports.processAddPage = async (req, res, next) => {
  const vehicle = new Vehicle(getFormData(req.body));
  try {
    await vehicle.save();
    res.redirect('/vehicles?msg=added');
  } catch (err) {
    if (err.name === 'ValidationError') {
      return showForm(res, 'Check In Vehicle', req.body, getErrors(err));
    }
    next(err);
  }
};
