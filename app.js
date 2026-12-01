// app.js
// Isaiah Olokude - 101021696 - INFR3120 Assignment 3
// Sets up express, the view engine, middleware and routes.
// (The database login is NOT in this file, it is in .env)
const express = require('express');
const path = require('path');
const logger = require('morgan');
const helmet = require('helmet');
const session = require('express-session');
const { MongoStore } = require('connect-mongo');
const rateLimit = require('express-rate-limit');

const passport = require('./config/passport');

const indexRouter = require('./routes/index');
const authRouter = require('./routes/auth');
const vehicleRouter = require('./routes/vehicles');

const app = express();

// needed when the site is deployed behind a proxy (like Render) so secure cookies work
app.set('trust proxy', 1);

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

// sessions - saved in MongoDB so users stay logged in
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: process.env.MONGO_URI }),
  cookie: {
    httpOnly: true, // javascript in the browser can't read the cookie
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production', // https only when deployed
    maxAge: 24 * 60 * 60 * 1000 // 1 day
  }
}));

// passport (Google and GitHub login)
app.use(passport.initialize());
app.use(passport.session());

// variables every page can use
app.use((req, res, next) => {
  res.locals.page = req.path; // to highlight the nav link
  res.locals.user = req.user; // the logged in user (or undefined)
  next();
});

// routes
app.use('/', indexRouter);
app.use('/', authRouter);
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
