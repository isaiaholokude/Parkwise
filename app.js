// app.js
// Sets up express, the view engine, middleware and routes.
// (The database login is NOT in this file, it is in .env)
const express = require('express');
const path = require('path');
const logger = require('morgan');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const indexRouter = require('./routes/index');
const vehicleRouter = require('./routes/vehicles');

const app = express();

// view engine setup (EJS)
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// security
app.use(helmet({
  // allow plain http while running on localhost
  contentSecurityPolicy: { directives: { upgradeInsecureRequests: null } }
}));
// limit each IP to 300 requests every 15 minutes
app.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 300 }));

app.use(logger('dev'));
app.use(express.urlencoded({ extended: false, limit: '10kb' })); // read form data
app.use(express.static(path.join(__dirname, 'public')));

// bootstrap is installed with npm, so serve its files from node_modules
app.use('/bootstrap', express.static(path.join(__dirname, 'node_modules/bootstrap/dist')));
app.use('/bootstrap-icons', express.static(path.join(__dirname, 'node_modules/bootstrap-icons/font')));

// lets the header know which page we are on (to highlight the nav link)
app.use((req, res, next) => {
  res.locals.page = req.path;
  next();
});

// routes
app.use('/', indexRouter);
app.use('/vehicles', vehicleRouter);

// 404 page
app.use((req, res) => {
  res.status(404).render('error', { title: 'Page Not Found', message: "Sorry, that page doesn't exist." });
});

// error handler - don't show the real error to the user
app.use((err, req, res, next) => {
  console.log(err);
  res.status(500).render('error', { title: 'Error', message: 'Something went wrong. Please try again.' });
});

module.exports = app;
