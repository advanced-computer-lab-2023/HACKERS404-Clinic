const AppointmentModel = require("../model/Appointment");
const PatientModel = require("../model/Patient");
const DoctorModel = require("../model/Doctor");
const UserModel = require("../model/User");
const PrescritptionModel = require("../model/Prescription");
const {default:mongoose} = require("mongoose");
const bcrypt = require('bcrypt');
const FamilyAppointment = require("../model/FamilyAppointment");
const FamilyMemberModel = require("../model/FamilyMember");
const ChatRoomModel = require("../model/ChatRoom");
const PatientNotification = require("../model/PatientNotification");
//const { default: HealthRecords } = require("../../../frontend/src/View_HealthRecords");

const sendEmail = require('./email');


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

const getWalletBalanceDoctor = async(req, res) => {
   try {
      const doctorID = req.params.doctorID;
      const Doctor = await DoctorModel.findById(doctorID);
      res.status(200).json(Doctor.walletBalance);
   } catch (error) {
      res.status(400).json(error)
   }
}

const selectPatient = async(req, res) => {
    try{
        const {patientID} = req.params;
        const selectedPatient = PatientModel.findById(patientID);
        res.status(200).json(selectedPatient);
    }catch(error){
        res.status(400).send(error);
    }
};

const filterappointment = async(req,res)=>{
    try{
       const {doctorID} =  req.params;
       const {date}=req.body;
       const find=await appointment.find({doctorID:doctorID,Date:date});
       const filter = await find.toArray(); 
       res.status(200).json(filter);
    }catch(error){
       res.status(400).json({error:error.message});
    }
 };
 const filterbyname = async(req,res)=>{
   try{
      const {Name}=req.body;
      const find=await mongoose.connection.useDb('Clinc').collection('appointments').find({Name:Name});
      const filter = await find.toArray(); 
      res.status(200).json(filter);
   }catch(error){
      res.status(400).json({error:error.message});
   }
};

const getDoctorsPatients = async (req, res) => {
    try {
       const { doctorID } = req.params;
       console.log(`Came Here With ID ${doctorID}`);
       const allAppointments = await AppointmentModel.find({ doctorID: doctorID });
       let result = [];
 
       for (let i = 0; i < allAppointments.length; i++) {
          let patientData;
 
          // Check if familyMemberID is present
          if (allAppointments[i].familyMemberID) {
             patientData = await FamilyMemberModel.findById(allAppointments[i].familyMemberID);
          } else {
             patientData = await PatientModel.findById(allAppointments[i].patientID);
             console.log(`Entered Here with ${patientData}`);
             if(patientData === null)
                continue;
          }
           if (!result.some((patient) => patient._id.equals(patientData._id))) {
             result.push(patientData);
          }
       }
 
       res.status(200).json(result);
    } catch (error) {
        console.log(`Came Here With Error: ${error.message}`);
       res.status(400).send(error);
    }
 };

 const getPatientDoctorAppointments = async (req, res) => {
    try {
        const { doctorID } = req.params;
        const allAppointments = await AppointmentModel.find({ doctorID: doctorID });
        let result = [];

        for (let i = 0; i < allAppointments.length; i++) {
            let patientData;
            if (allAppointments[i].familyMemberID) {
                patientData = await FamilyMemberModel.findById(allAppointments[i].familyMemberID);
                if(patientData === null)
                    continue;
            } else {
                patientData = await PatientModel.findById(allAppointments[i].patientID);
                if(patientData === null)
                    continue;
            }

            const doctorData = await DoctorModel.findById(allAppointments[i].doctorID);

            const appoin = {
                _id: allAppointments[i]._id,
                patientName: patientData.name, 
                patientID: patientData._id, // Include patientID
                doctorName: doctorData.name,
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
        console.log(`Came Here with Error: ${error.message}`);
        res.status(400).send(error);
    }
};


const sendTextToPatientDoctor = async(req, res) => {
    try{
        const {patientUserID, doctorUserID} = req.query;
        const {messageBody} = req.body;
        const ChatRoom = await ChatRoomModel.findOne({firstParticipantID: patientUserID, secondParticipantID: doctorUserID});
        const Message = {
            body: messageBody,
            senderID: doctorUserID
        };
        ChatRoom.messages.push(Message);
        ChatRoom.save();
        res.status(200).json(ChatRoom.messages);
    }catch(error){
        console.log(`Came Here With Error: ${error.message}`);
        res.status(400).json(error)
    }
};

const cancelAppointmentDoctor = async (req, res) => {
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
       const doctorName = finddoctor.name;
       const Email=findpatient.email;
       let notificationMessage;
     
               notificationMessage = `Dr. ${doctorName} has cancelled your appointment scheduled for ${appointment.date.toDateString()}.`;
               
        if (!findpatient || !finddoctor) {
           return res.status(404).json({ error: "Patient or Doctor not found" });
       }
       if (findpatient.healthPackage === "Silver") {
         findpatient.walletBalance += parseInt((finddoctor.hourlyRate * 1.1) - (finddoctor.hourlyRate * 1.1 * 0.4));
     } else if (findpatient.healthPackage === "Gold") {
         findpatient.walletBalance += parseInt((finddoctor.hourlyRate * 1.1) - (finddoctor.hourlyRate * 1.1 * 0.6));
     } else if (findpatient.healthPackage === "Platinum") {
         findpatient.walletBalance += parseInt((finddoctor.hourlyRate * 1.1) - (finddoctor.hourlyRate * 1.1 * 0.8));
     } else {
         findpatient.walletBalance += 340;
     }
    
     await findpatient.save();
     appointment.status = "Cancelled";
     await appointment.save();


       res.status(200).json(appointment);

       await PatientNotification.create({
        patientID: patientID,
        message: notificationMessage,
        date: new Date()
    });


    await sendEmail(Email, 'Appointment Cancelled', notificationMessage);
   }
    catch (error) {
       console.error(error);
       res.status(500).send("Internal Server Error");
   }
};



const postponeAppointmentDoctor = async (req, res) =>{
   try{
       const {appointmentID} = req.params;
       
       const patientID = appointment.patientID;
       const doctorID = appointment.doctorID;
       const findpatient = await PatientModel.findById(patientID);
       const finddoctor = await DoctorModel.findById(doctorID);
       const appointment = await AppointmentModel.findById(appointmentID);
       appointment.status = "Postponed";
       const Email=findpatient.email;
       appointment.save();
       res.status(200).json(appointment);
       const doctorName = finddoctor.name; // Assuming doctor's name is in 'name' field
       const notificationMessage = `Dr. ${doctorName} has postponed your appointment schedule}.`;

       await PatientNotification.create({
        patientID: patientID,
        message: notificationMessage,
        date: new Date()
    });
    await sendEmail(Email, 'Appointment postponed', notificationMessage);
  
     

   }catch(error){
       res.status(400).send(error);
   }
};

const completeAppointmentDoctor = async (req, res) =>{
   try{
       const {appointmentID} = req.params;
       const appointment = await AppointmentModel.findById(appointmentID);
       appointment.status = "Completed";
       appointment.save();
       res.status(200).json(appointment);
   }catch(error){
       res.status(400).send(error);
   }
};

const changePassword = async (req, res) => {
   try {
      const { doctorID } = req.params;       
      const { password } = req.body;  
      const doctor = await DoctorModel.findById(doctorID);
      const salt = await bcrypt.genSalt();

      // Check if the doctor is found
      if (!doctor) {
         return res.status(404).json({ message: 'Doctor not found' });
      }

      const userID = doctor.userData;     
      const updatedFields = {};

      if (!password) {
         return res.status(400).json({ message: 'Password is required' });
      }
      
      if (!/(?=.*[A-Z])(?=.*\d)/.test(password)) {
         return res.status(400).json({ message: 'Password must contain at least one capital letter and one number' });
      }
      const hashedPassword = await bcrypt.hash(password, salt);

      updatedFields.password = hashedPassword;

      const doctorUser = await DoctorModel.findByIdAndUpdate(doctorID, updatedFields, { new: true });

      const regularUser = await UserModel.findByIdAndUpdate(userID, updatedFields, { new: true });

      if (!doctorUser || !regularUser) {
         return res.status(404).json({ message: 'User(s) not found' });
      }

      res.status(200).json({ doctorUser, regularUser });
   } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to update user(s)." });
   }
};


 const updateDoctorInfo = async (req, res) => {
    try {
       const userId = req.params.id; 
       const { email, hourlyRate, affiliation } = req.body;
 
       const updatedFields = {};
 
       if (email) {
          updatedFields.email = email;
       }
 
       if (hourlyRate) {
          updatedFields.hourlyRate = hourlyRate;  
       }
 
       if (affiliation) {
          updatedFields.affiliation = affiliation;
       }

       const user = await DoctorModel.findByIdAndUpdate(userId, updatedFields, { new: true });
 
       if (!user) {
          return res.status(404).json({ message: 'User not found' });
       }
 
       res.status(200).json(user);
    } catch (error) {
       console.error(error);
       res.status(500).json({ error: "Failed to update user." });
    }
 };


 const createDoctor = async (req, res) => {
   try {
      if (!req.body.username || !req.body.password) {
         return res.status(400).json({ error: 'Username and password are required' });
     }
     
     const salt = await bcrypt.genSalt();
     const hashedPassword = await bcrypt.hash(req.body.password, salt);
       const existingEntity = await DoctorModel.findOne({ username: req.body.username });
       if (existingEntity) {
           return res.status(409).json({ error: 'Username already exists' });
       }

       const newUser = await UserModel.create({
           username: req.body.username,
           password: hashedPassword,
           userType: "Doctor"
       });

       const doctor = await DoctorModel.create({
           userData: newUser._id,
           username: req.body.username,
           name: req.body.name,
           email: req.body.email,
           password: hashedPassword,
           dateOfBirth: req.body.dateOfBirth,
           hourlyRate: req.body.hourlyRate,
           specialty: req.body.specialty,
           affiliation: req.body.affiliation,
           educationBackground: req.body.educationBackground,
           idDocument: req.files.idDocument[0].path,
           medicalLicense: req.files.medicalLicense[0].path,
           medicalDegree: req.files.medicalDegree[0].path
       });

       res.status(200).json(doctor);
   } catch (error) {
      console.error("Error:", error);  
      res.status(500).json({ error: 'Internal Server Error' });
  }
  
   
};


 
 const makePrescription = async(req, res) => {
   try{
      const {patientID, doctorID} = req.params;
      const {date, diagnosis, medication, filled} = req.body;
      const newPrescription = await PrescritptionModel.create({
         patientID: patientID,
         doctorID: doctorID,
         date: date,
         diagnosis: diagnosis,
         medication: medication,
         filled: filled
      });
      res.status(201).json(newPrescription);
   }catch(error){
      res.status(400).send(error);
   }
 };

 const addHealthRecords = async (req, res) => {
   try {
      const { patientID } = req.params;
      const newHealthRecords = req.body.medicalHistory;

      const updatedPatient = await PatientModel.findByIdAndUpdate(
        patientID,
        { $push: { medicalHistory: newHealthRecords } }, 
        { new: true } // To get the updated document
      );

      if (!updatedPatient) {
         return res.status(404).json({ message: 'Patient not found' });
      }

      res.status(200).json(updatedPatient);
   } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to add health records." });
   }
};

const addAvailableAppointments = async (req, res) => {
   try {
      const { doctorID } = req.params;
      const timeslots = req.body.availableSlots;

      const updatedPatient = await DoctorModel.findByIdAndUpdate(
        doctorID,
        { $push: { availableSlots: timeslots } }, 
        { new: true } // To get the updated document
      );

      if (!updatedPatient) {
         return res.status(404).json({ message: 'Doctor not found' });
      }

      res.status(200).json(updatedPatient);
   } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to add Time slots." });
   }
};

const addPrescription = async (req, res) => {
   try {
       const { patientID, doctorID } = req.params;
       const { date, diagnosis, medication, filled } = req.body;

       let existingPrescription = await PrescritptionModel.findOne({
           patientID: patientID,
           doctorID: doctorID,
           diagnosis: diagnosis,
       });

       if (existingPrescription) {
           const existingMedicine = existingPrescription.medication.find(
               (med) => med.medicine === medication.medicine
           );

           if (existingMedicine) {
               existingMedicine.dosage = medication.dosage;
           } else {
               // If the medicine does not exist, add it to the medication array
               existingPrescription.medication.push({
                   medicine: medication.medicine,
                   dosage: medication.dosage,
               });
           }
       } else {
           // If no existing prescription, create a new one
           existingPrescription = await PrescritptionModel.create({
               patientID: patientID,
               doctorID: doctorID,
               date: date,
               diagnosis: diagnosis,
               medication: [{ medicine: medication.medicine, dosage: medication.dosage }],
               filled: filled,
           });
       }
       console.log('Received data:', req.body);
       const updatedPrescription = await existingPrescription.save();
       res.status(201).json(updatedPrescription);
      } catch (error) {
         console.error(error);
         res.status(500).json({ error: "Failed to add prescription", details: error.message });
      }
};


const followupappointment = async (req, res) => {
    try {
        const { appointmentID } = req.params;
        const { date } = req.body;

        if (!date || isNaN(new Date(date))) {
            return res.status(400).json({ error: "Invalid date format" });
        }

        const appointment = await AppointmentModel.findById(appointmentID);
        if (!appointment) {
            return res.status(404).json({   error: "Appointment not found" });
        }

        // Define patientID and doctorID after confirming the appointment exists
        const patientID = appointment.patientID;
        const doctorID = appointment.doctorID;

        const findpatient = await PatientModel.findById(patientID);
        const finddoctor = await DoctorModel.findById(doctorID);
        if (!findpatient || !finddoctor) {
            return res.status(404).json({ error: "Patient or Doctor not found" });
        }

        appointment.date = new Date(date);
        appointment.status = "Rescheduled";
        await appointment.save();
        const Email=findpatient.email;
        const notificationMessage = `Your appointment with Dr. ${finddoctor.name} has been rescheduled to ${appointment.date.toDateString()}.`;
        res.status(200).json(appointment);

        await PatientNotification.create({
            patientID: patientID,
            message: notificationMessage,
            date: new Date()
        });
        
        await sendEmail(Email, 'Appointment Rescheduled', notificationMessage);


    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to follow up appointment" });
    }
};


const followupappointment2 = async (req, res) => {
    try {
        const { appointmentID } = req.params;
        const { date, onSite } = req.body;  
        const originalAppointment = await AppointmentModel.findById(appointmentID);

        if (!originalAppointment) {
            console.error('Appointment not found');
            return res.status(404).json({ error: "Appointment not found" });
        }

        const patientID = originalAppointment.patientID;
        const doctorID = originalAppointment.doctorID;

        // Fetch doctor's data to get the name
        const doctor = await DoctorModel.findById(doctorID);
        const patient = await PatientModel.findById(patientID);
        if (!doctor) {
            return res.status(404).json({ error: "Doctor not found" });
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
        const Email=patient.email;
        await followUpAppointment.save();
        originalAppointment.status = "Rescheduled2";
        await originalAppointment.save();
        const notificationMessage = `A follow-up appointment with Dr. ${doctor.name} has been rescheduled to ${followUpAppointment.date.toDateString()} `;
        await PatientNotification.create({
            patientID: patientID,
            message: notificationMessage,
            date: new Date()
        });
        await sendEmail(Email, 'Same Location (Follow-Up Appointment)', notificationMessage);


        res.status(200).json(followUpAppointment);
    } catch (error) {
        console.error(`Error: ${error}`);
        res.status(500).json({ error: "Failed to request follow-up appointment" });
    }
};



const acceptFollowUp = async (req, res) => {
   try {
       const { appointmentID } = req.params;
       const appointment = await AppointmentModel.findById(appointmentID);

       if (!appointment) {
           return res.status(404).json({ error: "Appointment not found" });
       }

       if (appointment.type !== 'Follow Up') {
           return res.status(400).json({ error: "Not a follow-up appointment" });
       }
       appointment.status = 'Pending'
       appointment.type = 'Appointment'; // Change the type to 'Appointment'
       await appointment.save();

       res.status(200).json(appointment);
   } catch (error) {
       console.error(error);
       res.status(500).json({ error: "Failed to accept follow-up request" });
   }
};

const revokeFollowUp = async (req, res) => {
   try {
       const { appointmentID } = req.params;
       const appointment = await AppointmentModel.findById(appointmentID);

       if (!appointment) {
           return res.status(404).json({ error: "Appointment not found" });
       }

       if (appointment.type !== 'Follow Up') {
           return res.status(400).json({ error: "Not a follow-up appointment" });
       }

       appointment.status = 'Rejected'; // Change the status to 'Rejected'
       await appointment.save();

       res.status(200).json(appointment);
   } catch (error) {
       console.error(error);
       res.status(500).json({ error: "Failed to revoke follow-up request" });
   }
};

const viewPrescriptionsForDoctor = async(req, res) => {
    try{
        const {doctorID} = req.params;
        let myPrescriptions = await PrescritptionModel.find({doctorID:doctorID});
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
        if (results.length === 0) {
            res.status(404).json({ message: 'No prescriptions found for the specified doctor.' });
        } else {
            res.status(200).json(results);
        }
    }catch(error){
        res.status(400).send(error);
    }
};

const acceptContract = async(req,res)=>{
    try{
        const {doctorID} = req.params;
        const doctor = await DoctorModel.findById(doctorID);
        const userID = doctor.userData;     
        const user = await UserModel.findById(userID);
        if (!doctor) {
            return res.status(404).json({ error: 'Doctor not found' });
        }
        user.contractstatus = 'accepted';
        doctor.contractstatus = 'accepted';
        await doctor.save();
        await user.save();
        res.json({ message: 'Contract approved', doctor });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

const rejectContract = async(req,res)=>{
    try{
        const {doctorID} = req.params;
        const doctor = await DoctorModel.findById(doctorID);
        if (!doctor) {
            return res.status(404).json({ error: 'Doctor not found' });
        }
        doctor.contractstatus = 'rejected';
        await doctor.save();
        res.json({ message: 'Contract approved', doctor });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

const getdoctor = async (req,res) => {
    try{
        const {doctorID} = req.params;
        const doctor = await DoctorModel.findById(doctorID);
        res.status(200).json(doctor);

    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}




module.exports = {
    filterAppointmentsByDateOrStatusDoctor,
    selectPatient,
    updateDoctorInfo,
    filterbyname,
    getPatientDoctorAppointments,
    filterappointment,
    createDoctor,
    makePrescription,
    getDoctorsPatients,
    cancelAppointmentDoctor,
    postponeAppointmentDoctor,
    completeAppointmentDoctor,
    changePassword,
    addHealthRecords,
    addAvailableAppointments,
    getWalletBalanceDoctor,
    followupappointment,
    addPrescription,
    acceptFollowUp,
    revokeFollowUp,
    followupappointment2,
    sendTextToPatientDoctor,
    acceptContract,
    rejectContract,
    getdoctor,
    viewPrescriptionsForDoctor
}