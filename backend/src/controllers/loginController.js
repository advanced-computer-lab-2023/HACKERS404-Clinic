const Admin = require('../model/Admin');
const Doctor = require('../model/Doctor');
const PatientModel = require('../model/Patient');
const UserModel = require('../model/User');
const bcrypt = require('bcrypt');

const checkLogin = async (req, res) => {
  const { username, password } = req.body;

  try {
    let userType = null;
    let user = await UserModel.findOne({ username });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    userType = user.userType;

    if (userType === "Admin") {
      const admin = await Admin.findOne({ userData: user._id });
      if (admin) user = admin;
    } else if (userType === "Patient") {
      const patient = await PatientModel.findOne({ userData: user._id });
      if (patient) user = patient;
    } else if (userType === "Doctor") {
      const doctor = await Doctor.findOne({ userData: user._id });
      if (doctor) {
        if (doctor.status === 'pending') {
          return res.status(401).json({ message: 'Your application to join the platform is pending' });
        } else if (doctor.status === 'rejected') {
          return res.status(401).json({ message: 'Your application to join the platform has been rejected' });
        }
        user = doctor;
      }
    }

    if (await bcrypt.compare(password, user.password)) {
      req.session.user = { id: user._id, userType: userType };
      res.status(200).json({ message: 'Login successful', userType: userType, ID: user._id });
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }
  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = checkLogin;
