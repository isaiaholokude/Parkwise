// routes/auth.js
// Isaiah Olokude - 101021696 - INFR3120 Assignment 3
// Login and logout routes for Google and GitHub
const express = require('express');
const router = express.Router();
const passport = require('passport');

// GET /login - page with the Google and GitHub buttons
router.get('/login', (req, res) => {
  let message = null;
  if (req.query.msg == 'required') message = 'Please log in to add, edit or delete vehicles.';
  if (req.query.msg == 'failed') message = 'Login failed. Please try again.';
  res.render('login', {
    title: 'Log In',
    message: message,
    googleOn: !!process.env.GOOGLE_CLIENT_ID,
    githubOn: !!process.env.GITHUB_CLIENT_ID
  });
});

// Google - send the user to Google, then Google sends them back to the callback
router.get('/auth/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get('/auth/google/callback',
  passport.authenticate('google', { failureRedirect: '/login?msg=failed' }),
  (req, res) => res.redirect('/vehicles?msg=login')
);

// GitHub - same idea as Google
router.get('/auth/github', passport.authenticate('github'));
router.get('/auth/github/callback',
  passport.authenticate('github', { failureRedirect: '/login?msg=failed' }),
  (req, res) => res.redirect('/vehicles?msg=login')
);

// POST /logout - log out and go back to the directory
router.post('/logout', (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    res.redirect('/vehicles?msg=logout');
  });
});

module.exports = router;
