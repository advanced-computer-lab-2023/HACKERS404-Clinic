// C:\Users\Trade For Egypt\Music\HACKERS404-Clinic\backend\src\model\DoctorNotification.js

const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const doctorNotificationSchema = new Schema({
    doctorID: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Doctor'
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

const DoctorNotification = mongoose.model('DoctorNotification', doctorNotificationSchema);

module.exports = DoctorNotification;
