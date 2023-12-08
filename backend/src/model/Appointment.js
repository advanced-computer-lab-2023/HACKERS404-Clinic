const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const appointmentSchema = new Schema({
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
    familyMemberID: {
        type: mongoose.Types.ObjectId,
        required: false,
        ref: "FamilyMember"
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
        enum: ["Pending", "Cancelled","Cancelled2", "Postponed", "Completed", "Rejected","Rescheduled","Rescheduled2"],
        default: "Pending"
    },
    type: {
        type: String,
        enum: ['Appointment', 'Follow Up'],
        default: 'Appointment'
    }
});

const Appointment = mongoose.model('Appointment', appointmentSchema);
module.exports = Appointment;