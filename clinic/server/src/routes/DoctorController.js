const AppointmentModel = require("../model/Appointment");
const PatientModel = require("../model/Patient");
const DoctorModel = require("../model/Doctor");
const {default:mongoose} = require("mongoose");

const filterAppointmentsByDateOrStatusDoctor = async(req, res) => {
    try{
        const {doctorID} = req.params;
        const {date, status} = req.body;
        const allAppointments = await AppointmentModel.find({doctorID: doctorID, date: date, status: status});
        res.status(200).json(allAppointments);
    }catch(error){
        res.status(400).send(error);
    }
};

const selectPatient = async(req, res) => {
    try{
        const {patientID} = req.params;
        const selectedPatient = PatientModel.findById(patientID);
        res.status(200).json(selectedPatient);
    }catch(error){
        res.status(400).send(error);
    }
};



module.exports = {
    filterAppointmentsByDateOrStatusDoctor,
    selectPatient
}


