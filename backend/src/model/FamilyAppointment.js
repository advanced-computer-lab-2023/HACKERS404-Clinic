const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const familyAppointmentSchema = new Schema({
    familyMemberID: {
        type: mongoose.Types.ObjectId,
        required: true,
        ref: "FamilyMember"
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
    onSite: {
        type: Boolean,
        required: false,
        default: false
    },
    location: {
        type: String,
        required: false,
        default: ""
    },
    status: {
        type: String,
        required: false,
        enum: ["Pending", "Cancelled", "Postponed", "Completed"],
        default: "Pending"
    },
    type: {
        type: String,
        enum: ['Appointment', 'Follow Up'],
        default: 'Appointment'
    },
    patientID: {
        type: mongoose.Types.ObjectId,
        required: false,
        ref: "Patient"
    }
    
});

const FamilyAppointment = mongoose.model('FamilyAppointment', familyAppointmentSchema);
module.exports = FamilyAppointment;