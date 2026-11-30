// controllers/index.js
// Logic for the home (splash) page
const TOTAL_SPOTS = 600; // 4 levels x 150 spots

module.exports.displayHomePage = (req, res) => {
  // no database yet, so everything is open for now
  res.render('index', {
    title: 'Home',
    parked: 0,
    open: TOTAL_SPOTS,
    total: TOTAL_SPOTS,
    percent: 0
  });
};
