const express = require('express');
const router = express.Router();
const Doctor = require('../model/Doctor');

router.post('/register', async (req, res) => {
  try {
    const doctor = new Doctor(req.body);
    await doctor.save();
    res.status(201).send(doctor);
  } catch (error) {
    console.error("Error saving doctor:", error);
    res.status(400).send(error);
  }
});

module.exports = router;
