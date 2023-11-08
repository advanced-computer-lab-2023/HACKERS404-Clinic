const mongoose = require('mongoose');

// Define the OTP schema
const otpSchema = new mongoose.Schema({
    email: String,
    otp: Number,
    createdAt: { type: Date, expires: '5m', default: Date.now },
    resetToken: String, 
    resetTokenExpiry: Date ,
  });
  

const OTP = mongoose.model('OTP', otpSchema);

module.exports = OTP;
