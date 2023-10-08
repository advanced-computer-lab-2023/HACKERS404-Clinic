const PatientModel = require("../model/Patient.js");
const FamilyMemberModel = require("../model/FamilyMember.js");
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
        const familyMember = new FamilyMemberModel({
            name: name,
            nationalID: nationalID,
            age: age,
            gender: gender,
            relation: relation
        });
        const patient = await PatientModel.findById(id);
        patient.family.push(familyMember);
        // PatientModel.findByIdAndUpdate(id, {
        //     username: patient.username,
        //     name: patient.name,
        //     email: patient.email,
        //     password: patient.password,
        //     dateOfBirth: patient.dateOfBirth,
        //     gender: patient.gender,
        //     mobileNumber: patient.mobileNumber,
        //     emergencyContactFullName: patient.emergencyContactFullName,
        //     emergencyContactMobileNumber: patient.emergencyContactMobileNumber,
        //     medicalHistory: patient.medicalHistory,
        //     allergies: patient.allergies,
        //     healthPackage: patient.healthPackage,
        //     family: patient.family
        // });
        patient.save();
        res.status(200).send("Successfully added family member to the patient");
    }catch(error){
        res.status(400).send(error);
    }
};

module.exports = {
    createPatient,
    updatePatient,
    addFamilyMember
}