const express = require('express');
const router = express.Router();
const Admin = require('../model/Admin'); 
const Doctor = require('../model/Doctor'); 
const PatientModel = require('../model/Patient');
const User = require('../model/User');
const bcrypt = require('bcrypt');


router.post('/add-admin', async (req, res) => {
    try {
        const { username, password, email } = req.body;
        const salt = await bcrypt.genSalt();
        const hashedPassword = await bcrypt.hash(password, salt);
   

        // Check for existing username or email
        const existingAdmin = await Admin.findOne({ $or: [{ username }, { email }] });
        if (existingAdmin) {
            if (existingAdmin.username === username) {
                return res.status(400).json({ message: 'Username already exists' });
            } else {
                return res.status(400).json({ message: 'Email already exists' });
            }
        }

        // Create a new user with userType set to 'Admin'
        const newUser = await UserModel.create({
            username: username,
            password: hashedPassword,
            email: email,
            userType: "Admin"
        });

        // Create a new admin with the user's ID and other data
        const admin = await Admin.create({
            username: username,
            password: hashedPassword,
            email: email,
            userData: newUser._id
            
        });

        // Now you can use the newly created user and admin as needed

        res.status(201).json({ message: 'Admin added' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Try a different username or email!' });
    }
});

module.exports = router;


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
