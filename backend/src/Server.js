const express = require('express');
const cors = require('cors');
const Doctor = require('./model/Doctor');
const mongoose = require('mongoose');
const multer = require('multer');

const { getDoctors,
  addHealthPackage,
  updateHealthPackage,
  deleteHealthPackage,
  getHealthPackages } = require("./routes/Adminstrator");
const {addFamilyMember,
  makeAppointmentWithDoctor,
  viewResgisteredFamilyMembers,
  getAppointmentsPatient,
  searchDoctorByNameSpecialty,
  viewDoctorsBasedOnSpecialtyAndSessionPrice,
  viewPrescriptions,
  selectPrescription,
  selectDoctor,
  cancelAppointmentPatient,
  postponeAppointmentPatient,
  uploadFile,
  linkPatientAsFamilyMember} = require("./routes/PatientController");
  const {filterAppointmentsByDateOrStatusDoctor,
    createDoctor,
    selectPatient,
    updateDoctorInfo,
    filterbyname,
    getPatientDoctorAppointments,
    filterappointment,
    makePrescription,
    getDoctorsPatients,
    postponeAppointmentDoctor,
    cancelAppointmentDoctor,
    completeAppointmentDoctor} = require("./routes/DoctorController");

const storage = multer.diskStorage({
    destination: async (req, file, cb) => {
        return cb(null, "../uploads/patient_documents");
    },
    filename: async (req, file, cb) => {
        return cb(null, `${Date.now()}_${file.originalname}`);
    }
});

const upload = multer({storage});
    

mongoose.set('strictQuery', false);
require("dotenv").config();

const MongoURI = process.env.MONGO_URI;

const app = express(); // Initialize the Express app here
const PORT = process.env.PORT || "8000";


app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something went wrong!');
});


mongoose.connect(MongoURI)
  .then(() => {
    console.log("MongoDB is now connected!");

    // Start the server after the database connection is established
    app.listen(PORT, () => {
      console.log(`Listening to requests on http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.log(err));

app.get("/home", async (req, res) => {
  res.status(200).send("Everything is Here");
});

app.get("/api/adminstrator/doctors", getDoctors);
app.post("/api/administrator/health-packages", addHealthPackage);
app.put("/api/administrator/health-packages/:id", updateHealthPackage);
app.delete("/api/administrator/health-packages/:id", deleteHealthPackage);
app.get("/api/administrator/health-packages", getHealthPackages);
app.post("/patient/addFamilyMember/:id", addFamilyMember);
app.post("/patient/makeAppointment/:patientID/:doctorID", makeAppointmentWithDoctor);
app.get("/patient/viewRegisteredFamilyMembers/:patientID", viewResgisteredFamilyMembers);
app.get("/patient/viewAppointments/:patientID", getAppointmentsPatient);
app.get("/doctor/filterAppointments/:doctorID", filterAppointmentsByDateOrStatusDoctor);
app.get("/doctor/selectPatient/:patientID", selectPatient);
app.get("/patient/searchDoctor", searchDoctorByNameSpecialty);
app.get("/patient/viewDoctorSpecialtySessionPrice/:patientID", viewDoctorsBasedOnSpecialtyAndSessionPrice);
app.get("/ViewMyPatients/:doctorID", getDoctorsPatients);
app.post("/getAppointments",filterappointment);
app.post("/namefilter",filterbyname);
app.post("/uploadFile/:patientID", upload.single('file'), uploadFile);
app.post("/linkPatient/:patientID", linkPatientAsFamilyMember);
app.put("/updateUser/:id", updateDoctorInfo);

app.get("/patient/viewPrescriptions/:patientID", viewPrescriptions);
app.post("/Doctor/makePrescription/:patientID/:doctorID", makePrescription);
app.get("/patient/selectPrescription/:prescriptionID", selectPrescription);
app.get("/patient/selectDoctor/:doctorID", selectDoctor);
app.put("/patient/cancelAppointment/:appointmentID", cancelAppointmentPatient);
app.put("/patient/postponeAppointment/:appointmentID", postponeAppointmentPatient);
app.get("/doctor/viewAppointments/:doctorID", getPatientDoctorAppointments);
app.put("/doctor/cancelAppointment/:appointmentID", cancelAppointmentDoctor);
app.put("/doctor/postponeAppointment/:appointmentID", postponeAppointmentDoctor);
app.put("/doctor/completeAppointment/:appointmentID", completeAppointmentDoctor);


  const loginRoute = require('./routes/login');
  const adminDashboardRoute = require('./routes/Admindashboard');
  const patientRoute = require('./routes/patientRoutes');
  const doctorRoute = require('./routes/doctorRoutes');
  const otpRoutes = require('./routes/request-otp');
  const resetRoutes = require('./routes/reset-password'); 
  app.use('/login', loginRoute);
  app.use('/Admindashboard', adminDashboardRoute);
  app.use('/api/patient', patientRoute);
  app.use('/api/doctor', doctorRoute); 

  app.use('/reset-password', resetRoutes); 
  

app.use('/routes/request-otp', otpRoutes);
