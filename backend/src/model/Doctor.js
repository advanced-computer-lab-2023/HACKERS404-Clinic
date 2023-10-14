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
  }
}, { timestamps: true });

const doctors = mongoose.model('doctors',userSchema);
module.exports = doctors;
