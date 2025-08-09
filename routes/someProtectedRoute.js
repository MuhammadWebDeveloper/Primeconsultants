const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth'); // your auth middleware that verifies JWT
const roleCheck = require('../middleware/roleCheck');

router.get('/admin', auth, roleCheck(['admin']), (req, res) => {
  res.send('Welcome, admin!');
});

module.exports = router;
