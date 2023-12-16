const PatientModel = require("../model/Patient.js");
const SubscriptionModel = require('../model/Subscription.js');
const FamilyMemberModel = require("../model/FamilyMember.js");
const AppointmentModel = require("../model/Appointment.js");
const DoctorModel = require("../model/Doctor.js");
const PrescritptionModel = require("../model/Prescription.js");
const UserModel = require("../model/User.js");
const FamilyAppointmentModel = require("../model/FamilyAppointment.js");
const HealthPackage = require('../model/HealthPackage');
const ChatRoomModel = require('../model/ChatRoom.js');
const {default: mongoose} = require("mongoose");
const { default: Stripe } = require("stripe");
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcrypt');
const sendEmail = require('./email');


const DoctorNotification = require("../model/DoctorNotification");

require('dotenv').config();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const uploadFile = async(req, res) => {
    try{
        const {patientID} = req.params;
        const Patient = await PatientModel.findById(patientID);
        Patient.documents.push(req.file.filename);
        Patient.save();
        res.status(200).json(Patient);
    }catch(error){
        res.status(400).json({error: error});
    }
};

const deleteUploadedFile = async(req, res) => {
    try {
        const {patientID, fileName} = req.params;
        const Patient = await PatientModel.findById(patientID);
        let newDocuments = [];
        for(let i = 0; i < Patient.documents.length; i++){
            if(Patient.documents[i] != fileName){
                newDocuments.push(Patient.documents[i]);
            }
        }
        Patient.documents = newDocuments;
        Patient.save();
        fs.unlink(`../uploads/patient_documents/${fileName}`, (error) => {
            console.log(error);
        });
        res.status(200).json({message: "File Deleted Successfully"});
    } catch (error) {
        console.log(error.message);
        res.status(400).json(error);
    }
};

const getUploadedFiles = async(req, res) => {
    try {
        const {patientID} = req.params;
        const Patient = await PatientModel.findById(patientID);
        res.status(200).json(Patient.documents);
    } catch (error) {
        res.status(400).json(error);
    }
};

const createCheckoutSessionForFamily = async (req, res) => {
    try {
        const {patientID, doctorID, date, sessionPrice, location, onSite, nationalID} = req.body;
        const Doctor = await DoctorModel.findById(doctorID);
        const FamilyMember = await FamilyMemberModel.findOne({nationalID, patientID});
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            mode: 'payment',
            line_items: [{
                price_data: {
                    currency: 'egp',
                    product_data: {
                        name: `Appointment With Doctor ${Doctor.username} on ${date} For ${FamilyMember.name}`
                    },
                    unit_amount: sessionPrice * 100
                },
                quantity: 1
            }],
            success_url: `http://localhost:3000/patient-dashboard/${patientID}/selectDoctor/${doctorID}/bookFamilyAppointment/success?location=${location}&&sessionPrice=${sessionPrice}&&date=${date}&&onSite=${onSite}&&nationalID=${nationalID}`,
            cancel_url: `http://localhost:3000/patient-dashboard/${patientID}`
        });
        res.status(200).json({url: session.url});
    } catch (error) {
        console.log(error.message);
        res.status(400).json(error);
    }
};

const createCheckoutSession = async (req, res) => {
    try {
        const {patientID, doctorID, date, sessionPrice, location, onSite} = req.body;
        const Doctor = await DoctorModel.findById(doctorID);
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            mode: 'payment',
            line_items: [{
                price_data: {
                    currency: 'egp',
                    product_data: {
                        name: `Appointment With Doctor ${Doctor.name} On ${date}`
                    },
                    unit_amount: sessionPrice * 100
                },
                quantity: 1
            }],
            success_url: `http://localhost:3000/patient-dashboard/${patientID}/selectDoctor/${doctorID}/bookSelfAppointment/success?location=${location}&&sessionPrice=${sessionPrice}&&date=${date}&&onSite=${onSite}`,
            cancel_url: `http://localhost:3000/patient-dashboard/${patientID}`,
        });
        res.status(200).json({url: session.url});
    } catch (error) {
        console.log(error.message);
        res.status(400).json(error);
    }
};

const hasAppointmentWithDoctor = async (req, res) => {
    try{
        const {patientID, doctorID} = req.params;
        const Appointments = await AppointmentModel.find({patientID: patientID, doctorID: doctorID});
        if(Appointments.length == 0) return res.status(200).json({found: false});
        else return res.status(200).json({found: true});
    }catch(error){
        res.status(400).json(error);
    }
};

const getWalletBalance = async(req, res) => {
    try {
        const {patientID} = req.params;
        const Patient = await PatientModel.findById(patientID);
        res.status(200).json(Patient.walletBalance);
    } catch (error) {
        res.status(400).json(error);
    }
};

const addFamilyMember = async(req, res) => {
    try{
        const {id} = req.params;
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

const linkPatientAsFamilyMember = async(req, res) => {
    try {
        const {patientID} = req.params;
        const {email, mobilePhone, relation, nationalID} = req.body;
        if(email && !mobilePhone){
            const Patient = await PatientModel.findOne({email});
            const age = (new Date(Date.now()).getFullYear() - new Date(Patient.dateOfBirth.getFullYear()));
            const result = await FamilyMemberModel.create({
                name: Patient.name,
                nationalID: nationalID,
                age: age,
                gender: Patient.gender,
                relation: relation,
                patientID: patientID
            });
            return res.status(200).json({message: "Created Successfully", result});
        }else if(!email && mobilePhone){
            const Patient = await PatientModel.findOne({mobileNumber: mobilePhone});
            const age = (new Date(Date.now()).getFullYear() - new Date(Patient.dateOfBirth.getFullYear()));
            const result = await FamilyMemberModel.create({
                name: Patient.name,
                nationalID: nationalID,
                age: age,
                gender: Patient.gender,
                relation: relation,
                patientID: patientID
            });
            return res.status(200).json({message: "Created Successfully", result});
        }else if(email && mobilePhone){
            const Patient = await PatientModel.findOne({email, mobileNumber: mobilePhone});
            const age = (new Date(Date.now()).getFullYear() - new Date(Patient.dateOfBirth.getFullYear()));
            const result = await FamilyMemberModel.create({
                name: Patient.name,
                nationalID: nationalID,
                age: age,
                gender: Patient.gender,
                relation: relation,
                patientID: patientID
            });
            return res.status(200).json({message: "Created Successfully", result});
        }else {
            return res.status(400).json({message: "Missing Inputs"});
        }
    } catch (error) {
        return res.status(400).json({message: error});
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

const makeAppointmentForFamilyWithWallet = async(req, res) => {
    try{
        const { patientID, doctorID } = req.params;
        const { nationalID, location, date, onSite, sessionPrice, credit } = req.query;
        const Patient = await PatientModel.findById(patientID);
        const Doctor = await DoctorModel.findById(doctorID);
        const FamilyMember = await FamilyMemberModel.findOne({ nationalID, patientID });
       const Email = Doctor.email;
        if (Patient.walletBalance < sessionPrice && !credit) {
            return res.status(400).json({ message: "Not Enough Balance In The Wallet" });
        }

        const theDate = new Date(date);
        if (onSite && (!location || location === "")) {
            return res.status(400).json({ message: "Location was not entered" });
        }

        const FamilyAppointment = await AppointmentModel.create({
            familyMemberID: FamilyMember._id,
            doctorID,
            patientID,
            date: theDate,
            onSite: (onSite == "Yes") ? true : false,
            location: (onSite == "Yes") ? location : ""
        });

        let newAvailableSlots = [];
        for (let i = 0; i < Doctor.availableSlots.length; i++) {
            if (Doctor.availableSlots[i].getTime() !== theDate.getTime()) {
                newAvailableSlots.push(Doctor.availableSlots[i]);
            }
        }

        if (!credit) {
            Patient.walletBalance -= parseInt(sessionPrice);
        }
        Doctor.walletBalance += parseInt(sessionPrice);
        Doctor.availableSlots = newAvailableSlots;

        await Patient.save();
        await Doctor.save();

        // Create and save the notification for the doctor
        const notificationMessage = `New appointment for family member ${FamilyMember.name} scheduled on ${theDate.toDateString()}.`;
        await DoctorNotification.create({
            doctorID: doctorID,
            message: notificationMessage,
            date: new Date()
        });

        await sendEmail(Email, 'Appointment made for Family Member', notificationMessage);

        res.status(200).json({ message: `Successfully created the appointment with ID ${FamilyAppointment._id}.` });
    } catch (error) {
        console.log(error.message);
        res.status(400).json({ message: error.message });
    }
};

const getPatientUserDataID = async(req, res) => {
    try{
        const {patientID, doctorID} = req.query;
        const Patient = await PatientModel.findById(patientID);
        const Doctor = await DoctorModel.findById(doctorID);
        res.status(200).json({patientUserID: Patient.userData, doctorUserID: Doctor.userData});
    }catch(error){
        res.status(400).json(error);
    }
};

const sendTextToDoctorPatient = async(req, res) => {
    try{
        const {patientUserID, doctorUserID} = req.query;
        const {messageBody} = req.body;
        const ChatRoom = await ChatRoomModel.findOne({firstParticipantID: patientUserID, secondParticipantID: doctorUserID});
        const Message = {
            body: messageBody,
            senderID: patientUserID
        };
        ChatRoom.messages.push(Message);
        ChatRoom.save();
        res.status(200).json(ChatRoom.messages);
    }catch (error){
        res.status(400).json(error);
    }
}

const makeAppointmentWithDoctor = async (req, res) => {
    try {
        const { patientID, doctorID } = req.params;
        const Patient = await PatientModel.findById(patientID);
        const Doctor = await DoctorModel.findById(doctorID);
        const { date, onSite, location, sessionPrice, credit } = req.query;
        const Email = Doctor.email;
        if (Patient.walletBalance < sessionPrice && !credit) {
            return res.status(400).json({ message: "Not enough balance in the wallet" });
        }

        const theDate = new Date(date);
        if (onSite && (!location || location === "")) {
            return res.status(400).json({ message: "Location was not entered" });
        }

        const appointment = await AppointmentModel.create({
            patientID,
            doctorID,
            date: theDate,
            onSite: onSite === "Yes",
            location: onSite === "Yes" ? location : ""
        });

        let newAvailableSlots = Doctor.availableSlots.filter(slot => slot.getTime() !== theDate.getTime());
        Doctor.availableSlots = newAvailableSlots;

        if (!credit) {
            Patient.walletBalance -= parseInt(sessionPrice);
        }
        Doctor.walletBalance += parseInt(sessionPrice);

        await Patient.save();
        await Doctor.save();

        const ChatRoomCheck = await ChatRoomModel.findOne({ firstParticipantID: Patient.userData, secondParticipantID: Doctor.userData });
        if (!ChatRoomCheck) {
            await ChatRoomModel.create({
                firstParticipantID: Patient.userData,
                secondParticipantID: Doctor.userData
            });
        }
        appointment.status = "Pending";
        const notificationMessage = `New appointment scheduled with patient ${Patient.name} on ${appointment.date.toDateString()}.`;
        await DoctorNotification.create({
            doctorID: doctorID,
            message: notificationMessage,
            date: new Date()
        });
        await sendEmail(Email, 'Appointment Made', notificationMessage);
        res.status(200).json({ message: `Successfully created the appointment with ID ${appointment._id} and chat room.` });
    } catch (error) {
        console.error(error);
        res.status(400).json({ message: error.message });
    }
};


const getAppointmentsPatient = async (req, res) => {
    try {
        const { patientID } = req.params;
        const allAppointments = await AppointmentModel.find({ patientID: patientID });
        let result = [];

        for (let i = 0; i < allAppointments.length; i++) {
            let patientName, familyMemberName;
            if (allAppointments[i].familyMemberID) {
                familyMemberName = (await FamilyMemberModel.findById(allAppointments[i].familyMemberID)).name;
            } else {
                patientName = (await PatientModel.findById(allAppointments[i].patientID)).name;
            }

            const DoctorName = (await DoctorModel.findById(allAppointments[i].doctorID)).name;

            const appoin = {
                _id: allAppointments[i]._id,
                patientName: familyMemberName || patientName, 
                doctorName: DoctorName,
                date: allAppointments[i].date,
                onSite: allAppointments[i].onSite,
                location: allAppointments[i].location,
                status: allAppointments[i].status,
                type: allAppointments[i].type
            };
            result.push(appoin);
        }

        res.status(200).json(result);
    } catch (error) {
        res.status(400).send(error);
    }
};

const getAppointmentsFamilyMember = async (req, res) => {
    try {
        const { patientID } = req.params;
        const allAppointments = await FamilyAppointmentModel.find({ patientID: patientID });
        let result = [];
        for (let i = 0; i < allAppointments.length; i++) {
            const PatientName = (await FamilyMemberModel.findById(allAppointments[i].familyMemberID)).name;
            const DoctorName = (await DoctorModel.findById(allAppointments[i].doctorID)).name;
            const appoin = {
                _id: allAppointments[i]._id,
                patientName: PatientName,
                doctorName: DoctorName,
                date: allAppointments[i].date,
                onSite: allAppointments[i].onSite,
                location: allAppointments[i].location,
                status: allAppointments[i].status,
                type: allAppointments[i].type
            };
            result.push(appoin);
        }
        res.status(200).json(result);
    } catch (error) {
        res.status(400).send(error);  }
    };



const cancelAppointmentPatient = async (req, res) => {
    try {
        const { appointmentID } = req.params;
        const appointment = await AppointmentModel.findById(appointmentID);
        
        if (!appointment) {
            return res.status(404).json({ error: "Appointment not found" });
        }

        const patientID = appointment.patientID;
        const doctorID = appointment.doctorID;
        const findpatient = await PatientModel.findById(patientID);
        const finddoctor = await DoctorModel.findById(doctorID);
        const Email = finddoctor.email;
        if (!findpatient || !finddoctor) {
            return res.status(404).json({ error: "Patient or Doctor not found" });
        }

        const patientName = findpatient.name;
        appointment.status = "Cancelled";
        await appointment.save(); 

        const notificationMessage = `Your Patient, ${patientName}, has cancelled the appointment scheduled for ${appointment.date.toDateString()}.`;

        await DoctorNotification.create({
            doctorID: doctorID,
            message: notificationMessage,
            date: new Date()
        });
        await sendEmail(Email, 'Appointment Cancelled', notificationMessage);
        res.status(200).json(appointment); 
    } catch (error) {
        console.error(error);
        if (!res.headersSent) {
            res.status(500).send("Internal Server Error");
        }
    }
};


const cancelAppointmentfamilymemeber = async (req, res) => {
    try {
        const { appointmentID } = req.params;
        const appointment = await AppointmentModel.findById(appointmentID);

        if (!appointment) {
            return res.status(404).json({ error: "Appointment not found" });
        }

        const familyMemberID = appointment.familyMemberID;
        const doctorID = appointment.doctorID;
        const findFamilyMember = await FamilyMemberModel.findById(familyMemberID);
        const finddoctor = await DoctorModel.findById(doctorID);
        const Email=finddoctor.email;
     
        if (!findFamilyMember || !finddoctor) {
            return res.status(404).json({ error: "Family Member or Doctor not found" });
        }

        const familyMemberName = findFamilyMember.name;
        appointment.status = "Cancelled";
        await appointment.save();

        const notificationMessage = `The family member, ${familyMemberName}, has cancelled the appointment scheduled for ${appointment.date.toDateString()}.`;

        await DoctorNotification.create({
            doctorID: doctorID,
            message: notificationMessage,
            date: new Date()
        });
        await sendEmail(Email, 'Appointment Cancelled for family member', notificationMessage);
        res.status(200).json(appointment);
    } catch (error) {
        console.error(error);
        if (!res.headersSent) {
            res.status(500).send("Internal Server Error");
        }
    }
};


const postponeAppointmentPatient = async (req, res) =>{
    try{
        const {appointmentID} = req.params;
        const appointment = await AppointmentModel.findById(appointmentID);
        appointment.status = "Postponed";
        appointment.save();
        res.status(200).json(appointment);
        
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

const selectDoctor = async(req, res) => {
    try{
        const {doctorID} = req.params;
        const selectedDoctor = await DoctorModel.findById(doctorID);
        res.status(200).json([selectedDoctor]);
    }catch(error){
        res.status(400).send(error);
    }
};


const viewPrescriptions = async(req, res) => {
    try{
        const {patientID} = req.params;
        let myPrescriptions = await PrescritptionModel.find({patientID: patientID});
        let results = [];
        for(let i = 0; i < myPrescriptions.length; i++){
           
            const patientName = (await PatientModel.findById(myPrescriptions[i].patientID)).name;
            const doctorName = (await DoctorModel.findById(myPrescriptions[i].doctorID)).name;
            const newPres = {
                _id: myPrescriptions[i]._id,
                patientName: patientName,
                doctorName: doctorName,
                date: myPrescriptions[i].date,
                diagnosis: myPrescriptions[i].diagnosis,
                medication: myPrescriptions[i].medication,
                filled: myPrescriptions[i].filled
            };
            results.push(newPres);
        }
        res.status(200).json(results);
    }catch(error){
        res.status(400).send(error);
    }
};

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

const selectPrescription = async(req, res) => {
    try{
        const {prescriptionID} = req.params;
        const selectedPrescription = await PrescritptionModel.findById(prescriptionID);
        const result = {
            _id: selectedPrescription._id,
            patientName: (await PatientModel.findById(selectedPrescription.patientID)).name,
            doctorName: (await DoctorModel.findById(selectedPrescription.doctorID)).name,
            date: selectedPrescription.date,
            diagnosis: selectedPrescription.diagnosis,
            medication: selectedPrescription.medication,
            filled: selectedPrescription.filled
        }
        res.status(200).json([result]);
    }catch(error){
        res.status(400).send(error);
    }
};

const viewDoctorsBasedOnSpecialtyAndSessionPrice = async(req, res) => {
    try{
        const patient = await PatientModel.findById(req.params.patientID);
        let sessionPrice = 0;
        const allDoctors = await DoctorModel.find();
        let result = [];
        for(let i = 0; i < allDoctors.length; i++){
            if(patient.healthPackage === "Silver"){
                sessionPrice = parseInt(`${(allDoctors[i].hourlyRate * 1.1) - (allDoctors[i].hourlyRate * 1.1) * 0.4}`);
            }else if(patient.healthPackage === "Gold"){
                sessionPrice = parseInt(`${(allDoctors[i].hourlyRate * 1.1) - (allDoctors[i].hourlyRate * 1.1) * 0.6}`);
            }else if(patient.healthPackage === "Platinum"){
                sessionPrice = parseInt(`${(allDoctors[i].hourlyRate * 1.1) - (allDoctors[i].hourlyRate * 1.1) * 0.8}`);
            }
            else{
                sessionPrice = allDoctors[i].hourlyRate;
            }
            const doctorDetails = {
                name: allDoctors[i].name,
                specialty: allDoctors[i].specialty,
                sessionPrice: sessionPrice,
                doctorID: allDoctors[i]._id
            };
            result.push(doctorDetails);
        }
        res.status(200).json(result);
    }catch(error){
        res.status(400).send(error);
    }
}

const viewHealthRecords = async(req,res) => {
try{
    const {patientID} = req.params;
    const patient = await PatientModel.findById(patientID);
    if(!patient){
        return null;
    }
    const healthrecords = patient.medicalHistory;
    res.status(200).json(healthrecords);
}
catch(error){
    console.error(error);
       res.status(500).json({ error: "Failed to find patient." });
}
};

const changePasswordforpatient = async (req, res) => {
    try {
       const { patientID } = req.params;
       const { password } = req.body;
       const salt = await bcrypt.genSalt();

       const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
 
       if (!passwordRegex.test(password)) {
          return res.status(400).json({ message: 'Password does not meet the required criteria' });
       }
 
       const patient = await PatientModel.findById(patientID);
 
       if (!patient) {
          return res.status(404).json({ message: 'Patient not found' });
       }
 
       const userID = patient.userData;
 
       const updatedFields = {};
       
       if (password) {
        const hashedPassword = await bcrypt.hash(password, salt);

          updatedFields.password = hashedPassword;
       }

       const patientUser = await PatientModel.findByIdAndUpdate(patientID, updatedFields, { new: true });
 
       
       const regularUser = await UserModel.findByIdAndUpdate(userID, updatedFields, { new: true });
 
       if (!patientUser || !regularUser) {
          return res.status(404).json({ message: 'User(s) not found' });
       }

       res.status(200).json({ patientUser, regularUser });
    } catch (error) {
       console.error(error);
       res.status(500).json({ error: "Failed to update user(s)." });
    }
 };
 const purchasePackageWithWallet = async(req, res) => {
    try{
        const {patientID, packageID} = req.params;
        const Patient = await PatientModel.findById(patientID);
        const healthPackage = await HealthPackage.findById(packageID); // renamed variable
        if(Patient.walletBalance < healthPackage.price){ // use renamed variable
            return res.status(400).json({message: "Not Enough Balance In The Wallet"});
        }
        Patient.walletBalance -= parseInt(healthPackage.price); // use renamed variable
        Patient.save();
        res.status(200).json({message: `Successfully Purchased the Health Package with ID ${healthPackage._id}.`}); // use renamed variable
    }catch(error){
        console.log(error.message);
        res.status(400).json({message: error.message});
    }
}

const createCheckoutSessionForPackage = async (req, res) => {
  try {
    const {patientID, packageID} = req.body;
    const healthPackage = await HealthPackage.findById(packageID);
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items: [{
        price_data: {
          currency: 'egp',
          product_data: {
            name: `Health Package ${healthPackage.name}`
          },
          unit_amount: healthPackage.price * 100
        },
        quantity: 1
      }],
      success_url: `http://localhost:3000/patient-dashboard/${patientID}/success?healthPackageID=${packageID}`,
      cancel_url: `http://localhost:3000/patient-dashboard/${patientID}`,
    });
    res.status(200).json({url: session.url});
  } catch (error) {
    console.log(error.message);
    res.status(400).json(error);
  }
};
const viewuploadeddocuments = async (req, res) => {
    try {
        const { patientID } = req.params;
        const patientDocumentsFolder = path.join(__dirname, '../../uploads/patient_documents');
    
        fs.readdir(patientDocumentsFolder, (err, files) => {
          if (err) {
            console.error('Error reading patient_documents folder:', err);
            return res.status(500).json({ error: 'Failed to get documents' });
          }
    
          const documents = files.map((filename) => {
            const filePath = path.join(patientDocumentsFolder, filename);
            return `/uploads/patient_documents/${filename}`;
          });
    
          res.status(200).json({ documents });
        });
      } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to get documents' });
      }
};

    
    const viewSubscribedPackages = async (req, res) => {
        try {
            const { patientID } = req.params;
            const subscriptions = await SubscriptionModel.find({ patientID });
            
            const healthPackages = await Promise.all(subscriptions.map(async (subscription) => {
                const healthPackage = await HealthPackage.findById(subscription.healthPackageID);
                return healthPackage;
            }));

            const filteredPackages = healthPackages.filter((package) => package !== null);

            // Get the last (latest) health package
            const latestPackage = filteredPackages[filteredPackages.length - 1];

            res.status(200).json(latestPackage);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    };

    const requestFollowUpAppointment = async (req, res) => {
        try {
            const { appointmentID } = req.params;
            const { date, onSite } = req.body; 
    
            const originalAppointment = await AppointmentModel.findById(appointmentID);
    
            if (!originalAppointment) {
                console.error('Appointment not found');
                return res.status(404).json({ error: "Appointment not found" });
            }
    
            const doctorID = originalAppointment.doctorID;
            const patientID = originalAppointment.patientID;
    
            // Fetch doctor and patient details for the notification message
            const finddoctor = await DoctorModel.findById(doctorID);
            const findpatient = await PatientModel.findById(patientID);
            const Email = finddoctor.email;
            if (!finddoctor || !findpatient) {
                return res.status(404).json({ error: "Doctor or Patient not found" });
            }
    
            const followUpAppointment = new AppointmentModel({
                doctorID: doctorID,
                patientID: patientID,
                familyMemberID: originalAppointment.familyMemberID,
                date: new Date(date),
                onSite: onSite, 
                location: "Same Location (Follow-Up Appointment)",
                type: 'Follow Up'
            });
    
            await followUpAppointment.save();
    
            const notificationMessage = `A follow-up appointment with ${findpatient.name} has been requested for ${followUpAppointment.date.toDateString()} at ${followUpAppointment.location}.`;
            await sendEmail(Email, 'A follow-up appointment', notificationMessage);
            // Create a notification for the doctor
            await DoctorNotification.create({
                doctorID: doctorID,
                message: notificationMessage,
                date: new Date()
            });
    
            res.status(200).json(followUpAppointment);
        } catch (error) {
            console.error(`Error: ${error}`);
            res.status(500).json({ error: "Failed to request follow-up appointment" });
        }
    };
    




module.exports = {
    addFamilyMember,
    viewResgisteredFamilyMembers,
    makeAppointmentWithDoctor,
    getAppointmentsPatient,
    searchDoctorByNameSpecialty,
    filterDoctorsBySpecialtyOrAvailability,
    selectDoctor,
    viewPrescriptions,
    filterPrescriptions,
    selectPrescription,
    viewDoctorsBasedOnSpecialtyAndSessionPrice,
    cancelAppointmentPatient,
    postponeAppointmentPatient,
    uploadFile,
    linkPatientAsFamilyMember,
    viewHealthRecords,
    getWalletBalance,
    changePasswordforpatient,
    createCheckoutSession,
    makeAppointmentForFamilyWithWallet,
    createCheckoutSessionForFamily,
    getUploadedFiles,
    deleteUploadedFile,
    purchasePackageWithWallet,
    createCheckoutSessionForPackage,
    viewuploadeddocuments,
    viewSubscribedPackages,
    requestFollowUpAppointment,
    hasAppointmentWithDoctor,
    getAppointmentsFamilyMember,
    cancelAppointmentfamilymemeber,
    getPatientUserDataID,
    sendTextToDoctorPatient
}
