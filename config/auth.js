// config/auth.js
// Isaiah Olokude - 101021696 - INFR3120 Assignment 3
// Middleware that only lets logged in users continue.
// Anyone who is not logged in gets sent to the login page.
module.exports.requireAuth = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect('/login?msg=required');
};
