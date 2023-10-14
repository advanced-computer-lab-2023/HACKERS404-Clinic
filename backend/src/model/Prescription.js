const mongoose = require("mongoose");
const Schema = mongoose.Schema;


const prescritptionSchema = new Schema({patientID: {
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
diagnosis:{
    type: String,
    required: false
},
medication:{
    type: [String],
    required: false
},
filled: {
    type: Boolean,
    required: true
}
}
);


const Prescritption = mongoose.model('Prescription', prescritptionSchema );
module.exports = Prescritption;