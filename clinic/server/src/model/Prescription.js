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
    required: true
},
medication:{
    type: [String],
    required: true
}}
);

const Prescritption = mongoose.Model('Prescription', prescritptionSchema );
module.exports = Prescritption;