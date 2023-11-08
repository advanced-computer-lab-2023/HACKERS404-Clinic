const express = require('express');
const nodemailer = require('nodemailer');
const OTP = require('../model/Otp');
const DoctorModel = require('../model/Doctor');
const PatientModel = require('../model/Patient');
const AdminModel = require('../model/Admin');
const nodemailerMailjet = require('nodemailer-mailjet-transport');
const router = express.Router();

const generateOtp = (length = 6) => {
    const numbers = '0123456789';
    let otp = '';
    for (let i = 0; i < length; i++) {
        otp += numbers.charAt(Math.floor(Math.random() * numbers.length));
    }
    return parseInt(otp);
};
const generateSecureToken = () => {
    const crypto = require('crypto');
    return crypto.randomBytes(20).toString('hex');
  };
const transporter = nodemailer.createTransport({
    host: "in-v3.mailjet.com",
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.MAILJET_API_KEY,
      pass: process.env.MAILJET_API_SECRET,
    },
  });
  

const transport = nodemailer.createTransport(nodemailerMailjet({
    auth: {
      apiKey: process.env.MAILJET_API_KEY,
      apiSecret: process.env.MAILJET_API_SECRET
    },
    connectionTimeout: 10000

  }));
  router.post('/', async (req, res) => {
    // Convert the email to lowercase to ensure case insensitivity
    const email = req.body.email.toLowerCase();

    try {
        const [isDoctor, isPatient, isAdmin] = await Promise.all([
            DoctorModel.findOne({ email }).collation({ locale: 'en', strength: 2 }).exec(),
            PatientModel.findOne({ email }).collation({ locale: 'en', strength: 2 }).exec(),
            AdminModel.findOne({ email }).collation({ locale: 'en', strength: 2 }).exec()
        ]);

        if (!isDoctor && !isPatient && !isAdmin) {
            return res.status(400).send('Email does not exist in the system');
        }

        const otp = generateOtp();
        const resetToken = generateSecureToken(); // Assuming you have a function for this
        const resetTokenExpiry = Date.now() + 3600000; // Token valid for 1 hour
        
        const otpEntry = new OTP({
            email,
            otp,
            resetToken: resetToken,
            resetTokenExpiry: resetTokenExpiry
          });
        const savedOtpEntry = await otpEntry.save();
      
        if (!otpEntry) {
            console.error('Error saving OTP to the database');
            return res.status(500).send('Server error');
        }
       
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: 'Your OTP Code',
            text: `Your OTP code is: ${otp}`
        };
        console.log('Preparing to send email with the following options:', mailOptions);

        try {
          
            let info = await transporter.sendMail(mailOptions);
          
            console.log('Email sent:', info);
            return res.status(200).send('OTP sent successfully to ' + email);
        } catch (error) {
            console.error('Error sending email:', error);
            return res.status(500).send('Error sending email');
        }
                  
    } catch (error) {
        console.error('Error generating/sending OTP:', error);
        return res.status(500).send('Server error');
    }
});


module.exports = router;
