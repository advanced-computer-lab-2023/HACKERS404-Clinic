const express = require('express');
const OTP = require('../model/Otp');
const User = require('../model/User');
const router = express.Router();
const Doctor = require('../model/Doctor');
const Patient = require('../model/Patient');
const Admin = require('../model/Admin');
const bcrypt = require('bcrypt');


const generateInsecureToken = () => {
  const crypto = require('crypto');
  return crypto.randomBytes(20).toString('hex');
};

router.post('/verify-otp', async (req, res) => {
  const { email, otp } = req.body;
  const lowerCaseEmail = email.toLowerCase();

  const numericOtp = parseInt(otp, 10);
  if (isNaN(numericOtp)) {
    return res.status(400).json({ success: false, message: 'OTP must be a number' });
  }

  try {
    const otpEntry = await OTP.findOne({ email: lowerCaseEmail, otp: numericOtp });
    if (!otpEntry) {
      return res.status(400).json({ success: false, message: 'Invalid or expired OTP' });
    }

    const tempToken = generateInsecureToken();
    await OTP.updateOne({ _id: otpEntry._id }, { resetToken: tempToken, resetTokenExpiry: Date.now() + 3600000 }); // 1 hour expiry

    res.json({ success: true, message: 'OTP verified successfully', tempToken: tempToken }); 
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});
router.post('/reset-password', async (req, res) => {
  const { email, password } = req.body;
  const lowerCaseEmail = email.toLowerCase();

  try {
    await OTP.deleteOne({ email: lowerCaseEmail });

    const doctorAccount = await Doctor.findOne({ email: lowerCaseEmail });
    const patientAccount = await Patient.findOne({ email: lowerCaseEmail });
    const adminAccount = await Admin.findOne({ email: lowerCaseEmail });
    let userType;
    let userId;

    
    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(password, salt);

    if (adminAccount) {
      await Admin.updateOne({ email: lowerCaseEmail }, { password: hashedPassword });
      
      // Assuming 'userData' is the field in Admin model that refers to User model
      await User.updateOne({ _id: adminAccount.userData }, { password: hashedPassword });

      userType = 'Admin';
      userId = adminAccount._id;
    } else if (doctorAccount || patientAccount) {
      const roleAccount = doctorAccount || patientAccount;
      const roleUpdate = roleAccount instanceof Doctor ? 
        Doctor.updateOne({ email: lowerCaseEmail }, { password: hashedPassword }) : 
        Patient.updateOne({ email: lowerCaseEmail }, { password: hashedPassword });
      await roleUpdate;

      await User.updateOne({ username: roleAccount.username }, { password: hashedPassword });

      userType = roleAccount instanceof Doctor ? 'Doctor' : 'Patient';
      userId = roleAccount._id;
    } else {
      return res.status(400).json({ success: false, message: 'No corresponding account found' });
    }

    res.json({
      success: true,
      message: 'Password updated successfully',
      userType: userType,
      ID: userId
    });
    
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});


module.exports = router;



