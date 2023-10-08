const mongoose = require("mongoose");
// mongoose.connection = mongoose.connection.useDb("Clinic");
const Schema = mongoose.Schema;

const patientSchema = new Schema({
    username: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    dateOfBirth: {
        type: Date,
        required: true
    },
    gender: {
        type: String,
        required: true
    },
    mobileNumber: {
        type: String,
        required: true
    },
    family: {
        type: Array,
        required: false
    },
    emergencyContactFullName: {
        type: String,
        required: true
    },
    emergencyContactMobileNumber:{
        type: String,
        required: true
    },
    medicalHistory:{
        type: String,
        required: true
    },
    allergies:{
        type: String,
        required: true
    },
    healthPackage: {
        type: String,
        enum: ['Silver', 'Gold', 'Platinum'],
        default: 'null'
    }

});

const Patient = mongoose.model('Patient', patientSchema);
module.exports = Patient;