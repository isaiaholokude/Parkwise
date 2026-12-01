// controllers/vehicle.js
// Isaiah Olokude - 101021696 - INFR3120 Assignment 3
// All the CRUD logic for vehicles (list, add, edit, delete)
const mongoose = require('mongoose');
const Vehicle = require('../models/vehicle');

// values for the dropdowns in the form
const levels = ['P1', 'P2', 'P3', 'P4'];
const permits = ['Hourly', 'Daily', 'Monthly', 'Reserved'];
const statuses = ['Parked', 'Reserved', 'Checked Out'];

// messages shown at the top of the list after an action
const messages = {
  added: 'Vehicle checked in successfully.',
  updated: 'Vehicle updated successfully.',
  deleted: 'Vehicle deleted successfully.',
  login: 'You are now logged in.',
  logout: 'You have been logged out.'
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

// checks if another vehicle is already using the same level + spot
async function spotTaken(vehicle) {
  if (vehicle.status === 'Checked Out') return false;
  const other = await Vehicle.findOne({
    _id: { $ne: vehicle._id },
    level: vehicle.level,
    spotNumber: vehicle.spotNumber,
    status: { $ne: 'Checked Out' }
  });
  return other != null;
}

// shows the form again with the error messages
function showForm(res, title, vehicle, errors) {
  res.render('vehicles/form', { title, vehicle, errors, levels, permits, statuses });
}

function notFound(res) {
  res.status(404).render('error', { title: 'Not Found', message: 'That vehicle could not be found.' });
}

/* ---------- READ ---------- */

// GET /vehicles - list of all vehicles (with search and level filter)
module.exports.displayVehicleList = async (req, res, next) => {
  try {
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    const level = levels.includes(req.query.level) ? req.query.level : '';

    const filter = {};
    if (search) {
      // escape special characters so the search is treated as normal text
      const safe = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.$or = [
        { plateNumber: new RegExp(safe, 'i') },
        { ownerName: new RegExp(safe, 'i') },
        { make: new RegExp(safe, 'i') }
      ];
    }
    if (level) filter.level = level;

    const vehicles = await Vehicle.find(filter).sort({ level: 1, spotNumber: 1 });

    // count how many spots are used on each level
    const inGarage = await Vehicle.find({ status: { $ne: 'Checked Out' } });
    const counts = { P1: 0, P2: 0, P3: 0, P4: 0 };
    inGarage.forEach((v) => counts[v.level]++);

    res.render('vehicles/list', {
      title: 'Vehicle Directory',
      vehicles,
      counts,
      search,
      level,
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
    await vehicle.validate();
    if (await spotTaken(vehicle)) {
      return showForm(res, 'Check In Vehicle', vehicle, ['Spot ' + vehicle.level + '-' + vehicle.spotNumber + ' is already taken.']);
    }
    await vehicle.save();
    res.redirect('/vehicles?msg=added');
  } catch (err) {
    if (err.name === 'ValidationError') {
      return showForm(res, 'Check In Vehicle', req.body, getErrors(err));
    }
    next(err);
  }
};

/* ---------- UPDATE ---------- */

// GET /vehicles/edit/:id - show the form filled in
module.exports.displayEditPage = async (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);
  try {
    const vehicle = await Vehicle.findById(req.params.id);
    if (!vehicle) return notFound(res);
    showForm(res, 'Edit Vehicle', vehicle, []);
  } catch (err) {
    next(err);
  }
};

// POST /vehicles/edit/:id - save the changes
module.exports.processEditPage = async (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);
  try {
    const vehicle = await Vehicle.findById(req.params.id);
    if (!vehicle) return notFound(res);

    vehicle.set(getFormData(req.body));
    try {
      await vehicle.validate();
    } catch (err) {
      return showForm(res, 'Edit Vehicle', { ...req.body, _id: vehicle._id }, getErrors(err));
    }
    if (await spotTaken(vehicle)) {
      return showForm(res, 'Edit Vehicle', vehicle, ['Spot ' + vehicle.level + '-' + vehicle.spotNumber + ' is already taken.']);
    }
    await vehicle.save();
    res.redirect('/vehicles?msg=updated');
  } catch (err) {
    next(err);
  }
};

/* ---------- DELETE ---------- */

// GET /vehicles/delete/:id - ask the user to confirm
module.exports.displayDeletePage = async (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);
  try {
    const vehicle = await Vehicle.findById(req.params.id);
    if (!vehicle) return notFound(res);
    res.render('vehicles/delete', { title: 'Delete Vehicle', vehicle });
  } catch (err) {
    next(err);
  }
};

// POST /vehicles/delete/:id - actually delete it
module.exports.performDelete = async (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);
  try {
    await Vehicle.findByIdAndDelete(req.params.id);
    res.redirect('/vehicles?msg=deleted');
  } catch (err) {
    next(err);
  }
};
