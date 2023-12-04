const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const prescriptionSchema = new Schema({
    patientID: {
        type: mongoose.Types.ObjectId,
        required: true,
        ref: "Patient"
    },
    doctorID: {
        type: mongoose.Types.ObjectId,
        required: true,
        ref: "Doctor"
    },
    date: {
        type: Date,
        required: true
    },
    diagnosis: {
        type: String,
        required: false
    },
    medication: [{
        medicine: {
            type: String,
            required: true
        },
        dosage: {
            type: String,
            required: true
        }
    }],
    filled: {
        type: Boolean,
        required: true
    }
});

const Prescription = mongoose.model('Prescription', prescriptionSchema);
module.exports = Prescription;
