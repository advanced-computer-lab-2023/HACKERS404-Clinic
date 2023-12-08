// C:\Users\Trade For Egypt\Music\HACKERS404-Clinic\backend\src\model\PatientNotification.js

const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const patientNotificationSchema = new Schema({
    patientID: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Patient'
    },
    message: {  
        type: String,
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    },
    isRead: {
        type: Boolean,
        default: false
    }   
});

const PatientNotification = mongoose.model('PatientNotification', patientNotificationSchema);

module.exports = PatientNotification;
