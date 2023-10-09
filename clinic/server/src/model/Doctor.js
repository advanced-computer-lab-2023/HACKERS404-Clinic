const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const doctorSchema = new Schema({
    username: {
        type: String,
       
    },
    name: {
        type: String,
    
    },
    email: {
        type: String,
       
    },  
    password: {
        type: String,
       
    },
    dateOfBirth: {
        type: Date,
       
    },
    hourlyRate: {
        type: String,
       
    },
    speciality:{
        type: String,
        required: false
    },
    affiliation: {
        type: String,
        required: true
    },
    educationalBackground: {
        type: String,
        required: true
    }
}, { collection: 'Doctor' }); 
const Doctor = mongoose.models.Doctor || mongoose.model('Doctor', doctorSchema,'');

module.exports = Doctor;
