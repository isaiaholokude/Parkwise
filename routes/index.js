// routes/index.js - home page
// Isaiah Olokude - 101021696 - INFR3120 Assignment 3
const express = require('express');
const router = express.Router();
const indexController = require('../controllers/index');

router.get('/', indexController.displayHomePage);

// privacy policy page (Google asks for this link)
router.get('/privacy', (req, res) => {
  res.render('privacy', { title: 'Privacy Policy' });
});

module.exports = router;
