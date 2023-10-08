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
    const {id} = req.params;
    const {name, nationalID, age, gender, relation} = req.body;
    const familyMember = new FamilyMemberModel({
        name: name,
        nationalID: nationalID,
        age: age,
        gender: gender,
        relation: relation
    });
};