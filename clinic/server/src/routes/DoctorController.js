const AppointmentModel = require("../model/Appointment");
const DoctorModel = require("../model/Doctor");
const {default:mongoose} = require("mongoose");

const filterAppointmentsByDateOrStatus = async(req, res) => {
    try{
        const {doctorID} = req.params;
        const {date, status} = req.body;
        const allAppointments = await AppointmentModel.find({doctorID: doctorID, date: date, status: status});
        res.status(200).json(allAppointments);
    }catch(error){
        res.status(400).send(error);
    }
};

module.exports = {
    filterAppointmentsByDateOrStatus
}