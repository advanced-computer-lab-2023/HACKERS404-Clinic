  const mongoose = require('mongoose');
  const Schema = mongoose.Schema;

  const userSchema = new Schema({
    userData: {
      type: mongoose.Types.ObjectId,
      required: true,
      ref: "User"
    },
    username:{
      type:String,
      required:true,
    },
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true
    },
    password:{
      type:String,
      required:true,
    },
    dateOfBirth: {
      type: Date,
      required: true,
    },
    hourlyRate: {
      type: Number,
      required: true,
    },
    specialty: {
      type: String,
      required: true
    },
    affiliation: {
      type: String,
      required: true,
    },
    educationBackground: {
      type: String,
      required: true,
    },idDocument: {
      type: String,  
      required: true,
   },
   medicalLicense: {
      type: String,
      required: true,
   },
   medicalDegree: {
      type: String,
      required: true,
   },
   availableSlots: [{
      type: Date,
      required: false,
      default: []
   }],
   status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending',
  },
  walletBalance: {
    type: Number,
    required: false,
    default: 10000
  },
  markup:{
    type:Number,
    required:false,
  },
  contractstatus:{
    type:String,
    enum:['pending','accepted'],
    default: 'pending',
    required: false,
  },
  
  }, { timestamps: true });

  const doctors = mongoose.model('doctors', userSchema);
  module.exports = doctors;
