const AppointmentModel = require("../model/Appointment");
const PatientModel = require("../model/Patient");
const DoctorModel = require("../model/Doctor");
const UserModel = require("../model/User");
const PrescritptionModel = require("../model/Prescription");
const AvailableAppointmentsModel= require("../model/Available Appointments");
const {default:mongoose} = require("mongoose");
//const { default: HealthRecords } = require("../../../frontend/src/View_HealthRecords");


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
      const {doctorID} = req.params;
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
       const {date,time}=req.body;
       const find=await mongoose.connection.useDb('Clinc').collection('appointments').find({Date:date,Time:time});
       const filter = await find.toArray(); // Retrieve data as an array
       res.status(200).json(filter);
    }catch(error){
       res.status(400).json({error:error.message});
    }
 };
 const filterbyname = async(req,res)=>{
   try{
      const {Name}=req.body;
      const find=await mongoose.connection.useDb('Clinc').collection('appointments').find({Name:Name});
      const filter = await find.toArray(); // Retrieve data as an array
      res.status(200).json(filter);
   }catch(error){
      res.status(400).json({error:error.message});
   }
};

const getDoctorsPatients = async (req, res) => {
   try{
      const {doctorID} = req.params;
      const allAppointments = await AppointmentModel.find({doctorID: doctorID});
      let result = [];
      for(let i = 0; i < allAppointments.length; i++){
         const patient = await PatientModel.findById(allAppointments[i].patientID);
         if(result.includes(patient)){
            continue;
         }
         result.push(patient);
      }
      res.status(200).json(result);
   }catch (error){
      res.status(400).send(error);
   }
};

const getPatientDoctorAppointments = async (req, res) => {
    try {
      const {doctorID} = req.params;
        const allAppointments = await AppointmentModel.find({doctorID: doctorID});
        let result = [];
        for(let i = 0; i < allAppointments.length; i++){
            const PatientName = (await PatientModel.findById(allAppointments[i].patientID)).name;
            const DoctorName = (await DoctorModel.findById(allAppointments[i].doctorID)).name;
            const appoin = {
                _id: allAppointments[i]._id,
                patientName: PatientName,
                doctorName: DoctorName,
                date: allAppointments[i].date,
                onSite: allAppointments[i].onSite,
                location: allAppointments[i].location,
                status: allAppointments[i].status
            };
            result.push(appoin);
        }
        res.status(200).json(result);
    } catch (error) {
      res.status(400).send(error);
    }
};

const cancelAppointmentDoctor = async (req, res) =>{
   try{
       const {appointmentID} = req.params;
       const appointment = await AppointmentModel.findById(appointmentID);
       appointment.status = "Cancelled";
       appointment.save();
       res.status(200).json(appointment);
   }catch(error){
       res.status(400).send(error);
   }
};

const postponeAppointmentDoctor = async (req, res) =>{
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

      updatedFields.password = password;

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
       const userId = req.params.id; // Extract the user ID from the request parameters
       const { email, hourlyRate, affiliation } = req.body; // Extract the updates from the request body
 
       // Create an object to hold the fields to update
       const updatedFields = {};
 
       if (email) {
          updatedFields.email = email;
       }
 
       if (hourlyRate) {
          updatedFields.hourlyRate = hourlyRate; // Corrected variable name
       }
 
       if (affiliation) {
          updatedFields.affiliation = affiliation;
       }
 
       // Find the user by ID and update the specified fields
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
     
       const existingEntity = await DoctorModel.findOne({ username: req.body.username });
       if (existingEntity) {
           return res.status(409).json({ error: 'Username already exists' });
       }

       const newUser = await UserModel.create({
           username: req.body.username,
           password: req.body.password,
           userType: "Doctor"
       });

       const doctor = await DoctorModel.create({
           userData: newUser._id,
           ...req.body,
           idDocument: req.files.idDocument[0].path,
           medicalLicense: req.files.medicalLicense[0].path,
           medicalDegree: req.files.medicalDegree[0].path
       });

       res.status(200).json(doctor);
   } catch (error) {
      console.error("Error:", error); // Detailed error message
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
      const { date, time } = req.body;

      
      let doctor = await AvailableAppointmentsModel.findOne({ doctorID });

      if (!doctor) {
        
         doctor = await AvailableAppointmentsModel.create({
            doctorID,
            date: [date],
            time: [time],
         });
      } else {
        
         doctor.date.push(date);
         doctor.time.push(time);
         await doctor.save();
      }

      res.status(200).json(doctor);
   } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to add Available Appointments." });
   }
};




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
    getWalletBalanceDoctor
}

