const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const AvailableAppointmentsSchema = new Schema({
    doctorID: {
        type: mongoose.Types.ObjectId,
        required: true,
        ref: "Doctor"
    },
    date:[{
        type:String,
        required: true
    }],
    time:[{
        type:String,
        required:true
    }]
});

const AvailableAppointmentsModel = mongoose.model('AvailableAppointments', AvailableAppointmentsSchema);
module.exports = AvailableAppointmentsModel;
