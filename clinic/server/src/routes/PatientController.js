const PatientModel = require("../model/Patient.js");
const FamilyMemberModel = require("../model/FamilyMember.js");
const AppointmentModel = require("../model/Appointment.js");
const DoctorModel = require("../model/Doctor.js");
const PrescritptionModel = require("../model/Prescription.js");
const {default: mongoose} = require("mongoose");



// this is to create a new patient -- fares
const createPatient = async(req, res) => {
    try{
        const {username, name, email, password, dateOfBirth, gender, mobileNumber, family, emergencyContactFullName, emergencyContactMobileNumber, medicalHistory, allergies, healthPackage} = req.body;
        if(await PatientModel.findOne({email: email})) return res.status(400).send(`There already exists a patient with the email ${email}.`);
        const patient = await PatientModel.create({
            username: username,
            name: name,
            email: email,
            password: password,
            dateOfBirth: dateOfBirth,
            gender: gender,
            mobileNumber: mobileNumber,
            family: family,
            emergencyContactFullName: emergencyContactFullName,
            emergencyContactMobileNumber: emergencyContactMobileNumber,
            medicalHistory: medicalHistory,
            allergies: allergies,
            healthPackage: healthPackage
        });
        res.status(200).send(`Successfully created patient ${patient.name} with ID ${patient._id}`);
    }catch(error){
        res.status(400).send(error);
    }
};



//This is to update patient information -- fares
const updatePatient = async(req, res) => {
    try{
        const {id} = req.params;
        const {username, name, email, password, dateOfBirth, gender, mobileNumber, family, emergencyContactFullName, emergencyContactMobileNumber, medicalHistory, allergies, healthPackage} = req.body;
        const patient = await PatientModel.findById(id);
        if(!patient) return res.status(400).send(`There is no patient with ID ${id}.`);
        patient.username = username || patient.username;
        patient.name = name || patient.name;
        patient.email = email || patient.email;
        patient.password = password || patient.password;
        patient.dateOfBirth = dateOfBirth || patient.dateOfBirth;
        patient.gender = gender || patient.gender;
        patient.mobileNumber = mobileNumber || patient.mobileNumber;
        patient.family = family || patient.family;
        patient.emergencyContactFullName = emergencyContactFullName || patient.emergencyContactFullName;
        patient.emergencyContactMobileNumber = emergencyContactMobileNumber || patient.emergencyContactMobileNumber;
        patient.medicalHistory = medicalHistory || patient.medicalHistory;
        patient.allergies = allergies || patient.allergies;
        patient.healthPackage = healthPackage || patient.healthPackage;
        await patient.save();
        res.status(200).send(`Successfully updated patient ${patient.name} with ID ${patient._id}`);
    }catch(error){
        res.status(400).send(error);
    }
};

const addFamilyMember = async(req, res) => {
    console.log("Entered");
    try{
        const {id} = req.params;
        console.log(id);
        const {name, nationalID, age, gender, relation} = req.body;
        // if(FamilyMemberModel.find({name: name, nationalID: nationalID})) return res.status(400).send(`There already exists a family member with the name ${name}.`);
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
        const {name, speciality} = req.query;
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



//This is to filter doctors by specialty and or availability on date and time -- fares
const filterDoctorsBySpecialtyOrAvailability = async(req, res) => {
    try{
        const {specialty, date, time} = req.body;
        let allDoctors;
        if(specialty && !date && !time){
            allDoctors = DoctorModel.find({specialty: specialty});
        }else if(!specialty && date && !time){
            allDoctors = DoctorModel.find({availability: {$elemMatch: {date: date}}});
        }else if(!specialty && !date && time){
            allDoctors = DoctorModel.find({availability: {$elemMatch: {time: time}}});
        }else if(specialty && date && !time){
            allDoctors = DoctorModel.find({specialty: specialty, availability: {$elemMatch: {date: date}}});
        }else if(specialty && !date && time){
            allDoctors = DoctorModel.find({specialty: specialty, availability: {$elemMatch: {time: time}}});
        }else if(!specialty && date && time){
            allDoctors = DoctorModel.find({availability: {$elemMatch: {date: date, time: time}}});
        }else if(specialty && date && time){
            allDoctors = DoctorModel.find({specialty: specialty, availability: {$elemMatch: {date: date, time: time}}});
        }else{
            allDoctors = DoctorModel.find({});
        }
        res.status(200).json(allDoctors);
    }catch(error){
        res.status(400).send(error);
    }
};


//This is to select a doctor from search or filter -- fares
const selectDoctor = async(req, res) => {
    try{
        const {doctorID} = req.params;
        const selectedDoctor = DoctorModel.findById(doctorID);
        res.status(200).json(selectedDoctor);
    }catch(error){
        res.status(400).send(error);
    }
};

//This is to view all details of selected doctor including specilaty, affiliation (hospital), educational background --fares
const viewDoctorDetails = async(req, res) => {
    try{
        const {doctorID} = req.params;
        const selectedDoctor = DoctorModel.findById(doctorID);
        res.status(200).json(selectedDoctor);
    }catch(error){
        res.status(400).send(error);
    }
};


// To view a lits of my prescriptions -- fares
const viewPrescriptions = async(req, res) => {
    try{
        const {patientID} = req.params;
        const myPrescriptions = PrescritptionModel.find({patientID: patientID});
        res.status(200).json(myPrescriptions);
    }catch(error){
        res.status(400).send(error);
    }
};


//To filter prescriptions based on date or doctor or filled or unfilled -- fares
const filterPrescriptions = async(req, res) => {
    try{
        const {patientID} = req.params;
        const {date, doctor, filled} = req.query;
        const filters = {patientID: patientID};
        if(date) filters.date = date;
        if(doctor) filters.doctor = doctor;
        if(filled) filters.filled = filled;
        const filteredPrescriptions = await PrescritptionModel.find(filters);
        res.status(200).json(filteredPrescriptions);
    }catch(error){
        res.status(400).send(error);
    }
};


// To select a prescription from my list of perscriptions -- fares
const selectPrescription = async(req, res) => {
    try{
        const {prescriptionID} = req.params;
        const selectedPrescription = await PrescritptionModel.findById(prescriptionID);
        res.status(200).json(selectedPrescription);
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
    searchDoctorByNameSpecialty,
    filterDoctorsBySpecialtyOrAvailability,
    selectDoctor,
    viewDoctorDetails,
    viewPrescriptions,
    filterPrescriptions,
    selectPrescription
}

