const express = require('express');
const router = express.Router();
const Admin = require('../model/Admin'); 
const Doctor = require('../model/Doctor'); 
const { PatientModel } = require('../model/Patient');

router.post('/add-admin', async (req, res) => {
    try {
      const { username, password } = req.body;
      

        const existingAdmin = await Admin.findOne({ username });
        if (existingAdmin) {
            return res.status(400).json({ message: 'Username already exists' });
        }

        const newAdmin = new Admin({
            username,
            password 
        });

        await newAdmin.save();

        res.status(201).json({ message: 'Admin added' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Try a different username!' });
    }
});

router.post('/remove-user', async (req, res) => {
  try {
      const { username } = req.body;

      // Try to find and remove user in Admin model
      let user = await Admin.findOneAndDelete({ username });
      if (user) {
          return res.status(200).json({ message: 'User removed' });
      }

      // Try to find and remove user in Doctor model
      user = await Doctor.findOneAndDelete({ username });
      if (user) {
          return res.status(200).json({ message: 'User removed' });
      }

      // Try to find and remove user in Patient model
      user = await PatientModel.findOneAndDelete({ username });//line 47
      if (user) {
          return res.status(200).json({ message: 'User removed' });
      }

      // If user is not found in any model
      res.status(404).json({ message: 'User not found' });
  } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Server error' });
  }
});


module.exports = router;
