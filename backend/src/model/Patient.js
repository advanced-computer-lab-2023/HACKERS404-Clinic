const { Double } = require("mongodb");
const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const patientSchema = new Schema({
    userData: {
        type: mongoose.Types.ObjectId,
        required: true,
        ref: "User"
    },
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
    emergencyContactFullName: {
        type: String,
        required: true
    },
    emergencyContactMobileNumber:{
        type: String,
        required: true
    },
    emergencyContactRelation: {
        type: String,
        required: false,
        default: "NA"
    },
    deliveryAddresses: {
        type: [String],
        required: false,
        default: []
    },
    currentAddress: {
        type: String,
        required: false,
        default: "NA"
    },
    medicalHistory:[{
        type: String,
        required: false
    }],
    allergies:{
        type: String,
        required: false
    },
    healthPackage: {
        type: String,
        enum: ['None','Silver', 'Gold', 'Platinum'],
        default: 'None'
    },
    documents: {
        type: [String],
        required: false
    },
    walletBalance: {
        type: Number,
        required: false,
        default: 10000
    }
});

const PatientModel = mongoose.model('Patient', patientSchema);
module.exports = PatientModel;
