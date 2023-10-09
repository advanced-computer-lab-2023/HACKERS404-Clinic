const express = require('express');
const router = express.Router();
const { PatientModel, EmergencyContactModel } = require('../model/Patient');

router.post('/register', async (req, res) => {
  try {
    const patient = new PatientModel(req.body);
    await patient.save();
    res.status(201).send(patient);
  } catch (error) {
    console.error("Error saving patient:", error);
    res.status(400).send(error);
  }
});

module.exports = router;
