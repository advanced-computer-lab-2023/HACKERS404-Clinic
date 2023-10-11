const AppointmentModel = require("../model/Appointment");
const PatientModel = require("../model/Patient");
const DoctorModel = require("../model/Doctor");
const UserModel = require("../model/User");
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
const getPatientDoctorAppointments = async (req, res) => {
    try {
      const appointmentsCursor = await mongoose.connection.useDb('Clinc').collection('appointments').find({});
      const appointments = await appointmentsCursor.toArray(); // Retrieve data as an array
       
      res.status(200).json(appointments);
    } catch (error) {
      res.status(400).json({ error: error.message });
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
   const { username, name, email, password, dateofBirth, hourlyRate, affiliation, educationBackground } = req.body;
   try {
      const existingUser = await UserModel.find({username: username});
      // if(existingUser != []) return res.status(400).send("Username Already Exists");
      const newUser = await UserModel.create({
         username: username,
         password: password
      });
     const user = await DoctorModel.create({
      userData: newUser._id,
      username: username,
      name: name,
      email: email,
      password: password,
      dateofBirth: dateofBirth,
      hourlyRate: hourlyRate,
      affiliation: affiliation,
      educationBackground: educationBackground,
     });
 
     console.log(user);
     res.status(200).json(user);
   } catch (error) {
     console.error(error);
     res.status(400).json({ error: error.message });
   }
 };

module.exports = {
    filterAppointmentsByDateOrStatusDoctor,
    selectPatient,
    updateDoctorInfo,
    filterbyname,
    getPatientDoctorAppointments,
    filterappointment,
    createDoctor
}
