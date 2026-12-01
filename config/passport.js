// config/passport.js
// Isaiah Olokude - 101021696 - INFR3120 Assignment 3
// Sets up logging in with Google and GitHub using Passport.
// The client IDs and secrets come from the .env file.
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;
const User = require('../models/user');

// The callback URLs. If BASE_URL is empty, the URL is relative (just "/auth/.../callback")
// and Passport adds the site's own address from the request, so it works on localhost
// and on Render without changing anything. (trailing "/" removed so we don't get "//auth")
const BASE_URL = (process.env.BASE_URL || '').trim().replace(/\/+$/, '');

// finds the user in the database, or adds them the first time they log in
async function findOrCreateUser(provider, profile, done) {
  try {
    let user = await User.findOne({ provider: provider, providerId: String(profile.id) });
    if (!user) {
      user = await User.create({
        provider: provider,
        providerId: String(profile.id),
        displayName: profile.displayName || profile.username,
        email: profile.emails && profile.emails.length > 0 ? profile.emails[0].value : ''
      });
    }
    done(null, user);
  } catch (err) {
    done(err);
  }
}

// Google login (only turned on if the keys are in .env)
if (process.env.GOOGLE_CLIENT_ID) {
  passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: BASE_URL + '/auth/google/callback'
  }, (accessToken, refreshToken, profile, done) => {
    findOrCreateUser('google', profile, done);
  }));
}

// GitHub login (only turned on if the keys are in .env)
if (process.env.GITHUB_CLIENT_ID) {
  passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: BASE_URL + '/auth/github/callback',
    scope: ['user:email']
  }, (accessToken, refreshToken, profile, done) => {
    findOrCreateUser('github', profile, done);
  }));
}

// only the user's id is saved in the session
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// on each request, get the full user back from the database using the id
passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err);
  }
});

module.exports = passport;
