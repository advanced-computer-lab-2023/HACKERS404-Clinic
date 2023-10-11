const express = require('express');
const router = express.Router();
const PatientModel = require('../model/Patient');
const UserModel = require("../model/User");

router.post('/register', async (req, res) => {
  try {
    const user = await UserModel.find({username: req.body.username});
    // if(user) return res.status(400).send("Username Already Exists");
    const newUser = await UserModel.create({
      username: req.body.username,
      password: req.body.password
    });
    const newPatient = await PatientModel.create({
      userData: newUser._id,
      username: req.body.username,
      name: req.body.name,
      email: req.body.email,
      password: req.body.password,
      dateOfBirth: req.body.dateOfBirth,
      gender: req.body.gender,
      mobileNumber: req.body.mobileNumber,
      emergencyContactFullName: req.body.emergencyContactFullName,
      emergencyContactMobileNumber: req.body.emergencyContactMobileNumber
    });
    // const patient = new PatientModel(req.body);
    // await patient.save();
    res.status(201).send(newPatient);
  } catch (error) {
    console.error("Error saving patient:", error);
    res.status(400).send(error);
  }
});

module.exports = router;
