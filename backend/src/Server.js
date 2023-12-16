process.env["NODE_TLS_REJECT_UNAUTHORIZED"] = 1;
require("dotenv").config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const multer = require('multer');
const path = require('path');
const session = require('express-session');
const app = express();
const fetch = require("node-fetch");
const sendEmail = require('./routes/email');

const logger = require("morgan");

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors());

const API_KEY = process.env.daily_API_KEY;

const headers = {
  Accept: "application/json",
  "Content-Type": "application/json",
  Authorization: "Bearer " + API_KEY,
};

const getRoom = (room) => {
  return fetch(`https://api.daily.co/v1/rooms/${room}`, {
    method: "GET",
    headers,
  })
    .then((res) => res.json())
    .then((json) => {
      return json;
    })
    .catch((err) => console.error("error:" + err));
};

const createRoom = (room) => {
  return fetch("https://api.daily.co/v1/rooms", {
    method: "POST",
    headers,
    body: JSON.stringify({
      name: room,
      properties: {
        enable_screenshare: true,
        enable_chat: true,
        start_video_off: true,
        start_audio_off: false,
        lang: "en",
      },
    }),
  })
    .then((res) => res.json())
    .then((json) => {
      return json;
    })
    .catch((err) => console.log("error:" + err));
};

app.get("/video-call/:id", async function (req, res) {
  const roomId = req.params.id;

  const room = await getRoom(roomId);
  if (room.error) {
    const newRoom = await createRoom(roomId);
    res.status(200).send(newRoom);
  } else {
    res.status(200).send(room);
  }
});

const doctorNotificationRoutes = require('./routes/DoctorNotificationRoute'); 
const patientNotificationRoutes = require('./routes/PatientNotificationRoute'); 

const { getDoctors,
  addHealthPackage,
  updateHealthPackage,
  deleteHealthPackage,
  getHealthPackages,
  getUnapprovedDoctors, 
  approveDoctor,
  rejectDoctor,
  changePasswordforadmin,
  createAdmin,    
   removeDoctor,
  removePatient ,
  getPatients,
  removeAdmin,
  getAdmin} = require("./routes/Adminstrator");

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
  viewHealthRecords,
  uploadFile,
  linkPatientAsFamilyMember,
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
} = require("./routes/PatientController");
  
const {filterAppointmentsByDateOrStatusDoctor,
  selectPatient,
  updateDoctorInfo,
  filterbyname,
  getPatientDoctorAppointments,
  filterappointment,
  makePrescription,
  getDoctorsPatients,
  postponeAppointmentDoctor,
  cancelAppointmentDoctor,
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
  rejectContract,
  acceptContract,
  getdoctor,
viewPrescriptionsForDoctor} = require("./routes/DoctorController");

const { createSubscription,
  getSubscription,
  updateSubscription,
  deleteSubscription,
  cancelSubscription } = require('./routes/Subcriptions-API');

  const generatePrescriptionPDF = require('./routes/DownloadPDF');

mongoose.set('strictQuery', false);


const storage = multer.diskStorage({
  destination: async (req, file, cb) => {
      return cb(null, "../uploads/patient_documents");
  },
  filename: async (req, file, cb) => {
      return cb(null, `${Date.now()}_${file.originalname}`);
  }
});

const upload = multer({
  storage,
  fileFilter: async (req, file, cb) => {
    const ext = path.extname(file.originalname);
    if(ext !== '.pdf' && ext !== '.jpeg' && ext !== '.jpg' && ext !== '.png'){
      return cb(new Error('Only PDF, JPEG, JPG, and PNG files are allowed'));
    }
    cb(null, true);
  }
});

const MongoURI = process.env.MONGO_URI;

const PORT = process.env.PORT || "8000";


mongoose.connect(MongoURI)
  .then(() => {
    console.log("MongoDB is now connected!");

    // Start the server after the database connection is established
    app.listen(PORT, () => {
      console.log(`Listening to requests on http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.log(err));

let clinicDB = mongoose.connection.useDb("Clinic").db;

app.get("/home", async (req, res) => {
  res.status(200).send("Everything is Here");
});

app.get("/api/adminstrator/doctors", getDoctors);

app.post("/api/administrator/health-packages", addHealthPackage);
app.put("/api/administrator/health-packages/:id", updateHealthPackage);
app.delete("/api/administrator/health-packages/:id", deleteHealthPackage);
app.get("/api/view-health-packages", getHealthPackages);
app.post("/patient/addFamilyMember/:id", addFamilyMember);
app.post("/patient/makeAppointment/:patientID/:doctorID", makeAppointmentWithDoctor);
app.post("/patient/makeAppointmentForFamily/:patientID/:doctorID", makeAppointmentForFamilyWithWallet);
app.get("/patient/viewRegisteredFamilyMembers/:patientID", viewResgisteredFamilyMembers);
app.get("/patient/viewAppointments/:patientID", getAppointmentsPatient);
app.get("/doctor/filterAppointments/:doctorID", filterAppointmentsByDateOrStatusDoctor);
app.get("/doctor/selectPatient/:patientID", selectPatient);
app.get("/patient/searchDoctor", searchDoctorByNameSpecialty);
app.get("/patient/getUploadedFiles/:patientID", getUploadedFiles);
app.get("/patient/viewDoctorSpecialtySessionPrice/:patientID", viewDoctorsBasedOnSpecialtyAndSessionPrice);
app.get("/ViewMyPatients/:doctorID", getDoctorsPatients);
app.post("/patient/deleteFile/:patientID/:fileName", deleteUploadedFile);
app.post("/getAppointments/:doctorID",filterappointment);
app.post("/patient/create-checkout-session", createCheckoutSession);
app.post("/patient/create-checkout-session-for-family", createCheckoutSessionForFamily);
app.post("/namefilter",filterbyname);
app.put("/updateUser/:id", updateDoctorInfo);
app.get("/patient/viewPrescriptions/:patientID", viewPrescriptions);
app.get("/doctor/viewPrescriptionsForDoctor/:doctorID", viewPrescriptionsForDoctor);
app.get("/patient/viewHealthRecords/:patientID",viewHealthRecords);
app.post("/doctor/makePrescription/:patientID/:doctorID", makePrescription);
app.put("/doctor/ChangePassword/:doctorID",changePassword);
app.get("/patient/selectPrescription/:prescriptionID", selectPrescription);
app.get("/patient/selectDoctor/:doctorID", selectDoctor);
app.get("/patient/getWalletBalance/:patientID", getWalletBalance);
app.post("/uploadFile/:patientID", upload.single('file'), uploadFile);
app.post("/linkPatient/:patientID", linkPatientAsFamilyMember);
app.put("/doctor/addAvailableAppointments/:doctorID",addAvailableAppointments);
app.put("/doctor/addHealthRecords/:patientID",addHealthRecords);
app.get("/patient/cancelAppointment/:appointmentID/:patientID", cancelAppointmentPatient);
app.put("/patient/postponeAppointment/:appointmentID", postponeAppointmentPatient);
app.get("/doctor/viewAppointments/:doctorID", getPatientDoctorAppointments);
app.get("/doctor/getWalletBalance/:doctorID", getWalletBalanceDoctor);
app.put("/doctor/cancelAppointment/:appointmentID", cancelAppointmentDoctor);
app.put("/doctor/postponeAppointment/:appointmentID", postponeAppointmentDoctor);
app.put("/doctor/completeAppointment/:appointmentID", completeAppointmentDoctor);
app.put("/patient/changePasswordforpatient/:patientID",changePasswordforpatient);
app.put("/Admin/changePasswordforadmin",changePasswordforadmin);
app.put("/doctor/followupappointment/:appointmentID",followupappointment);
app.get("/patient/viewuploadeddocuments/:patientID",viewuploadeddocuments);
app.post("/doctor/addPrescription/:patientID/:doctorID",addPrescription);
app.post("/Admindashboard/add-admin", createAdmin);
app.get("/patient/:patientID/hasAppointmentWithDoctor/:doctorID", hasAppointmentWithDoctor);
app.get("/patient/getfamilymemeberappointments/:patientID",getAppointmentsFamilyMember);
app.put("/patient/cancelAppointmentforfamilymemeber/:patientID",cancelAppointmentfamilymemeber);
app.put("/doctor/followupappointmentforpatient/:appointmentID",followupappointment2);
app.get("/patient/getUserDataID", getPatientUserDataID);
app.post("/patient/sendMessageToDoctor", sendTextToDoctorPatient);
app.post("/doctor/sendMessageToPatient", sendTextToPatientDoctor);
app.use('/patient', patientNotificationRoutes);
app.use('/doctor', doctorNotificationRoutes);
app.put('/doctor/acceptContract/:doctorID',acceptContract);
app.put('/doctor/rejectContract/:doctorID',rejectContract);
app.get('/api/doctors/:doctorID',getdoctor);
app.get("/getAllPharmacists", async(req, res) => {
  try{
    const pharmacists = await mongoose.connection.db.collection("pharmacists").find({}).toArray();
    res.status(200).json(pharmacists);
  }catch(error){
    res.status(400).json(error);
  }
});

const DoctorModel = require("./model/Doctor");
app.get("/getDoctorUserID/:doctorID", async(req, res) => {
  try{
    const {doctorID} = req.params;
    const doctor = await DoctorModel.findById(doctorID);
    res.status(200).json({doctorUserID: doctor.userData});
  }catch(error){
    res.status(400).json(error);
  }
});


const ChatRoomModel = require("./model/ChatRoom");
app.get("/getMessagesFromChatRoom", async(req, res) => {
  try{
    const {patientUserID, doctorUserID} = req.query;
    const ChatRoom = await ChatRoomModel.findOne({firstParticipantID: patientUserID, secondParticipantID: doctorUserID});
    res.status(200).json({messages: ChatRoom.messages});
  }catch(error){
    res.status(400).json(error);
  }
});

app.use(session({
  secret: 'none',   
  resave: false,
  saveUninitialized: true,
  cookie: { secure: true } 
}));


const loginRoute = require('./routes/login');
const patientRoute = require('./routes/patientRoutes');
const doctorRoute = require('./routes/doctorRoutes');
const otpRoutes = require('./routes/request-otp');
const resetpassword = require('./routes/reset-password');

app.use('/login', loginRoute);
app.use('/api/patient', patientRoute);
app.use('/api/doctor', doctorRoute);
app.use('/api/resetpassword', resetpassword);

app.use('/routes/request-otp', otpRoutes);
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

app.get('/api/adminstrator/unapproved-doctors', getUnapprovedDoctors);
app.put('/api/adminstrator/approve-doctor/:id', approveDoctor);
app.put('/api/adminstrator/reject-doctor/:id', rejectDoctor);

app.post('/api/subscriptions', createSubscription);
app.get('/api/subscriptions/:id', getSubscription);
app.put('/api/subscriptions/:id', updateSubscription);
app.delete('/api/subscriptions/:id', deleteSubscription);


app.post('/patient/purchasePackage/:patientID/:packageID', purchasePackageWithWallet);
app.post('/patient/create-checkout-session-for-package', createCheckoutSessionForPackage);
app.get('/patient/viewSubscribedPackages/:patientID', viewSubscribedPackages);
app.post('/patient/cancelSubscription', cancelSubscription);

app.get('/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) {
      // If there's an error destroying the session, send a failure response
      res.status(500).json({ success: false, message: 'Could not log out.' });
    } else {
      // Send a success response
      res.status(200).json({ success: true, message: 'Logged out successfully.' });
    }
  });
});


app.post('/patient/purchasePackage/:patientID/:packageID', purchasePackageWithWallet);
app.post('/patient/create-checkout-session-for-package', createCheckoutSessionForPackage);

app.get('/patient/viewSubscribedPackages/:patientID', viewSubscribedPackages);

app.post('/patient/cancelSubscription', cancelSubscription);

app.put('/patient/requestFollowUpAppointment/:appointmentID', requestFollowUpAppointment);

app.put("/doctor/acceptFollowUp/:appointmentID", acceptFollowUp);
app.put("/doctor/revokeFollowUp/:appointmentID", revokeFollowUp);

app.get('/generatePrescriptionPDF/:prescriptionID', generatePrescriptionPDF);

app.delete('/adminstrator/removeDoctor/:id', removeDoctor);
app.delete('/adminstrator/removePatient/:id', removePatient);

app.get('/api/adminstrator/patients', getPatients);

app.delete('/adminstrator/removeAdmin/:id', removeAdmin);

app.get('/api/adminstrator/admin/:id', getAdmin);


