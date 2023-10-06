const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const emergencyContactSchema = new Schema({
    fullName: {
        type: String,
        required: true
    },
    mobileNumber: {
        type: String,
        required: true
    }
});

const EmergencyContact = mongoose.model('EmergencyContact', emergencyContactSchema);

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
    emergencyContact: {
        type: EmergencyContact,
        required: true
    }
});

const Patient = mongoose.model('Patient', patientSchema);
module.exports = {
    PatientModel : Patient,
    EmergencyContactModel : EmergencyContact
}