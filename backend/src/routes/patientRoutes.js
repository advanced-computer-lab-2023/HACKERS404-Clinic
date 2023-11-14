const express = require('express');
const router = express.Router();
const PatientModel = require('../model/Patient');
const UserModel = require("../model/User");
const bcrypt = require('bcrypt');


router.post('/register', async (req, res) => {
  try {


    
    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(req.body.password, salt);
   
    const newUser = await UserModel.create({
      username: req.body.username,
      password: hashedPassword,
      userType: "Patient"
    });
    const newPatient = await PatientModel.create({
      userData: newUser._id,
      username: req.body.username,
      name: req.body.name,
      email: req.body.email,
      password: hashedPassword,
      dateOfBirth: req.body.dateOfBirth,
      gender: req.body.gender,
      mobileNumber: req.body.mobileNumber,
      emergencyContactFullName: req.body.emergencyContactFullName,
      emergencyContactMobileNumber: req.body.emergencyContactMobileNumber,
      medicalHistory: req.body.medicalHistory,
      allergies: req.body.allergies
    });
    // const patient = new PatientModel(req.body);
    // await patient.save();
    console.log(newPatient);
    res.status(201).send(newPatient);
  } catch (error) {
    console.error("Error saving patient:", error);
    res.status(400).send(error);
  }
});

module.exports = router;
