// controllers/index.js
// Isaiah Olokude - 101021696 - INFR3120 Assignment 3
// Logic for the home (splash) page
const Vehicle = require('../models/vehicle');

const TOTAL_SPOTS = 600; // 4 levels x 150 spots

module.exports.displayHomePage = async (req, res, next) => {
  try {
    // count every vehicle that is still in the garage
    const parked = await Vehicle.countDocuments({ status: { $ne: 'Checked Out' } });
    res.render('index', {
      title: 'Home',
      parked: parked,
      open: TOTAL_SPOTS - parked,
      total: TOTAL_SPOTS,
      percent: Math.round((parked / TOTAL_SPOTS) * 100)
    });
  } catch (err) {
    next(err);
  }
};
