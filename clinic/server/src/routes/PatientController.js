const PatientModel = require("../model/Patient.js");
const FamilyMemberModel = require("../model/FamilyMember.js");
const AppointmentModel = require("../model/Appointment.js");
const DoctorModel = require("../model/Doctor.js");
const {default: mongoose} = require("mongoose");

const createPatient = async(req, res) => {
    //TODO INSERTING NEW PATIENT
};

const updatePatient = async(req, res) => {
    //TODO UPDATE PATIENT IF REQUIRED
};

const addFamilyMember = async(req, res) => {
    try{
        const {id} = req.params;
        const {name, nationalID, age, gender, relation} = req.body;
        if(FamilyMemberModel.find({name: name, nationalID: nationalID})) return res.status(400).send(`There already exists a family member with the name ${name}.`);
        const familyMember = await FamilyMemberModel.create({
            name: name,
            nationalID: nationalID,
            age: age,
            gender: gender,
            relation: relation,
            patientID: id
        });
        res.status(200).send(`Successfully added family member ${familyMember.name} to the patient`);
    }catch(error){
        res.status(400).send(error);
    }
};

const viewResgisteredFamilyMembers = async(req, res) => {
    try{
        const {patientID} = req.params;
        const registeredFamilyMembers = await FamilyMemberModel.find({patientID: patientID});
        res.status(200).json(registeredFamilyMembers);
    }catch(error){
        res.status(400).send(error);
    }
};

const makeAppointmentWithDoctor = async(req, res) => {
    try{
        const {patientID, doctorID} = req.params;
        const {date, onSite, location} = req.body;
        if(onSite && (!location || location === "")){
            res.status(400).send("location with not entered");
            return;
        }
        const appointment = await AppointmentModel.create({
            patientID,
            doctorID,
            date,
            onSite,
            location
        });
        res.status(200).send(`Successfully Created the Appointment with ID ${appointment._id}.`);
    }catch(error){
        res.status(400).send(error);
    }
};

const filterAppointmentsByDateOrStatusPatient = async(req, res) => {
    try{
        const {patientID} = req.params;
        const {date, status} = req.body;
        const allAppointments = await AppointmentModel.find({patientID: patientID, date: date, status: status});
        res.status(200).json(allAppointments);
    }catch(error){
        res.status(400).send(error);
    }
};

const searchDoctorByNameSpecialty = async(req, res) => {
    try{
        const {name, speciality} = req.body;
        let allDoctors;
        if(name && !speciality){
            allDoctors = DoctorModel.find({name: name});
        }else if(!name && speciality){
            allDoctors = DoctorModel.find({speciality: speciality});
        }else if(name && speciality){
            allDoctors = DoctorModel.find({name: name, speciality: speciality});
        }else {
            allDoctors = DoctorModel.find({});
        }
        res.status(200).json(allDoctors);
    }catch(error){
        res.status(400).send(error);
    }
};

module.exports = {
    createPatient,
    updatePatient,
    addFamilyMember,
    viewResgisteredFamilyMembers,
    makeAppointmentWithDoctor,
    filterAppointmentsByDateOrStatusPatient,
    searchDoctorByNameSpecialty
}