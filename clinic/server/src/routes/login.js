// Routes/login.js
const express = require('express');
const router = express.Router();
const { checkLogin } = require('../controllers/loginController');

router.post('/', checkLogin);

module.exports = router;
