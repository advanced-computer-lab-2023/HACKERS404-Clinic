import React, { createContext, useState, useEffect, useContext } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate, useLocation, Link as RouterLink } from 'react-router-dom';


import DoctorRegistration from './DoctorRegistration';
import PatientDoctorRegistration from './PatientDoctorRegistration';
import Login from './Login';
import AdminDashboard from './AdminDashboard';
import { /*AppBar, Toolbar, Typography, Button,*/ Container } from '@mui/material';

// import { AddCircleOutline, LocalPharmacy } from '@mui/icons-material';
import HealthPackges from './Components/HealthPackges';
import HealthPackgesEdit from './Components/HealthPackgesEdit';
import UpdateDoctorInfoComponent from './Components/Update_DoctorInfo';
import ViewDoctorPatients from './Components/Doctor_Patient_Lists';
import SearchPatientsbyname from './Components/SearchPatientsbyname';
import FilterAppointments from './Components/FilterAppointments';
import PatientDashboard from './PatientDashboard';
import AddFamilyMemberForm from './AddFamilyMemberForm';
import DoctorDashboard from './Components/DoctorDashboard';
import './Table.css';
import FamilyMembersView from './FamilyMembersView';
import Prescriptions from './viewPrescriptions';
import ViewDoctors from './ViewDoctors';
import PrescriptionDetails from './selectPrescription';
import DoctorDetails from './selectDoctor';
import ViewAppointmentsPatient from './ViewAppointmentsPatient';
import SelectPatient from './Components/SelectPatient';
import ViewAppointmentsDoctor from './Components/ViewAppointmentsDoctor';
import PatientEditInfo from './PatientEditInfo';
import ForgotPassword from './ForgotPassword';
import Confirmation from './Confirmation';
import ResetPassword from './ResetPassword';
import LinkPatient from './LinkPatient';
import BookAppointment from './BookAppointment';
import ChangeDoctorPasswordForm from './Components/Doctor_Change_Password';
import ChangepatientPasswordForm from './Patient_Change_Password';
import AddHealthRecords from './AddHealthRecords';
import AppointmentSuccess from './SelfAppointmentSuccess';
import ContractPage from './Components/ViewContract';
import AddAvailableAppointments from './Components/AddAvailableTimeSlots';
import ChangePasswordforadmin from './ChangePasswordforadmin';
import PackageSuccess from './SelfPackageSuccess';
import ViewUploadedDocuments from './View_HealthRecords';
import VideoCall from './Components/VideoCall';
import VideoCall2 from './Components/VideoCall2';
import ViewFollowUpRequestsDoctor from './ViewFollowUpRequestsDoctor';
import PackagesAndSubscriptions from './PackagesAndSubscriptions';
import ChatWithDoctor from './ChatWithDoctor';
import ViewPharmacists from './Components/ViewPharmacists';
import Adminstrator from './Components/Adminstrator';
import Patienttable from './Components/PatientTable';
import AddAdministrator from './AddAdministrator';
import RemoveUser from './RemoveUser';
import DoctorsList from './DoctorsList';
import DoctorRegistrations from './DoctorRegistrationsADMIN';

import { AppBar, Toolbar, Typography, Button, ListItemButton, Drawer, List, ListItem, ListItemText } from '@mui/material';
import { AddCircleOutline, LocalPharmacy, LocalHospital, Person, ExitToApp } from '@mui/icons-material';
import ChatWithPharmacist from './Components/ChatWithPharmacist';
import AdminTable from './Components/AdminTable';
import DoctorPrescription from './Components/DoctorPrescription';





export const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('userToken');
    setIsAuthenticated(!!token);
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated, setIsAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};

const image = require('./Background.jpg');

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useContext(AuthContext);
  const location = useLocation();

  // Check if the current location is the login page
  const isLoginPage = location.pathname === "/";

  // If not authenticated and not on the login page, redirect to the login page
  if (!isAuthenticated && !isLoginPage) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  // Render the child components if user is authenticated or on the login page
  return children;
}




function App() {
  return (
    <Router>
      <div style={{
        position: 'absolute',
        top: '0px',
        left: 0,
        height: '100%',
        width: '100%',
        backgroundImage: `url(${image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundColor: '#f8f8f8',
        zIndex: 1,
        overflow: 'auto',
      }}>
        <AppBar style={{ backgroundColor: '#0066ff' }}>
          <Toolbar>
            <Routes>
              <Route path="/" element={
                <><Button color="inherit" startIcon={<LocalPharmacy />} style={{ flexGrow: 1, fontSize: '18px', marginRight: 930 }}>
                  Virtual Clinic
                </Button><Button color="inherit" startIcon={<LocalHospital />} component={RouterLink} to="/register-doctor"
                  onMouseOver={(e) => e.currentTarget.style.color = 'white'}
                  onMouseOut={(e) => e.currentTarget.style.color = ''}>
                    Register Doctor
                  </Button><Button color="inherit" startIcon={<Person />} component={RouterLink} to="/register-patient-doctor"
                    onMouseOver={(e) => e.currentTarget.style.color = 'white'}
                    onMouseOut={(e) => e.currentTarget.style.color = ''}>
                    Register Patient
                  </Button></>
              } />
              <Route path="/register-patient-doctor" element={
                <><Button
                  color="inherit"
                  startIcon={<Person />}
                  style={{ fontSize: '18px', marginRight: 900 }}
                >
                  Register Patient
                </Button>
                  <Button
                    color="inherit"
                    style={{ marginLeft: 260 }}
                    startIcon={<ExitToApp />}
                    component={RouterLink}
                    to={'/'}
                    onMouseOver={(e) => e.currentTarget.style.color = 'white'}
                    onMouseOut={(e) => e.currentTarget.style.color = ''}
                  >
                    Login
                  </Button></>
              } />
              <Route path="/register-doctor" element={
                <><Button
                  color="inherit"
                  startIcon={<LocalHospital />}
                  style={{ fontSize: '18px', marginRight: 800 }}
                >
                  Register Doctor
                </Button>
                  <Button
                    color="inherit"
                    style={{ marginLeft: 380 }}
                    startIcon={<ExitToApp />}
                    component={RouterLink}
                    to={'/'}
                    onMouseOver={(e) => e.currentTarget.style.color = 'white'}
                    onMouseOut={(e) => e.currentTarget.style.color = ''}
                  >
                    Login
                  </Button></>
              } />








            </Routes>

          </Toolbar>
        </AppBar>
        {/* <Navigation /> */}
        <AuthProvider>
          <Routes>

            <Route path="/register-doctor" element={<DoctorRegistration />} />
            <Route path="/register-patient-doctor" element={<PatientDoctorRegistration />} />
            <Route path="/" element={<Login />} />
            <Route path="/patient-dashboard/:patientId/video" element={<VideoCall />} />
            <Route path="/doctor-dashboard/:doctorId/video" element={<VideoCall2 />} />
            <Route path="/AdminDashboard/:adminid" element={<AdminDashboard />} />
            <Route path="/AdminDashboard/healthpackges" element={<HealthPackges />} />
            <Route path="/AdminDashboard/healthpackges/edit/:healthpackgesID" element={<HealthPackgesEdit />} />
            <Route path="/doctor-dashboard/:doctorID/UpdateDoctorInfo" element={<UpdateDoctorInfoComponent />} />
            <Route path="/doctor-dashboard/:doctorID/Doctor_Patient_Lists" element={<ViewDoctorPatients />} />
            <Route path="/doctor-dashboard/:doctorID/SearchPatientsbyname" element={<SearchPatientsbyname />} />
            <Route path='/doctor-dashboard/:doctorID/FilterAppointments' element={<FilterAppointments />} />
            <Route path='/patient-dashboard/:patientID' element={<PatientDashboard />} />
            <Route path="/doctor-dashboard/:doctorID" element={<DoctorDashboard />} />
            <Route path='/patient-dashboard/:patientID/addFamilyMember' element={<AddFamilyMemberForm />} />
            <Route path='/patient-dashboard/:patientID/viewFamilyMembers' element={<FamilyMembersView />} />
            <Route path='/patient-dashboard/:patientID/viewDoctors' element={<ViewDoctors />} />
            <Route path='/patient-dashboard/:patientID/viewPrescriptions' element={<Prescriptions />} />
            <Route path='/patient-dashboard/:patientID/linkPatient' element={<LinkPatient />} />
            <Route path='/patient-dashboard/:patientID/selectPrescription/:prescriptionID' element={<PrescriptionDetails />} />
            <Route path='/patient-dashboard/:patientID/selectDoctor/:doctorID' element={<DoctorDetails />} />
            <Route path='/patient-dashboard/:patientID/selectDoctor/:doctorID/bookSelfAppointment' element={<BookAppointment myself={true} />} />
            <Route path='/patient-dashboard/:patientID/selectDoctor/:doctorID/bookSelfAppointment/success' element={<AppointmentSuccess myself={true} />} />
            <Route path='/patient-dashboard/:patientID/selectDoctor/:doctorID/bookFamilyAppointment/success' element={<AppointmentSuccess myself={false} />} />
            <Route path='/patient-dashboard/:patientID/selectDoctor/:doctorID/bookFamilyAppointment' element={<BookAppointment myself={false} />} />
            <Route path='/patient-dashboard/:patientID/viewAppointments' element={<ViewAppointmentsPatient />} />
            <Route path="/doctor-dashboard/:doctorID/Doctor_Patient_Lists/:patientID" element={<SelectPatient />} />
            <Route path="/doctor-dashboard/:doctorID/viewAppointments" element={<ViewAppointmentsDoctor />} />
            <Route path="/patient-dashboard/:patientID/editInfo" element={<PatientEditInfo />} />
            <Route path="/confirmation" element={<Confirmation />} />
            <Route path="/forgotpassword" element={<ForgotPassword />} />
            <Route path="/resetPassword" element={<ResetPassword />} />
            <Route path="/doctor-dashboard/:doctorID/ChangeDoctorPasswordForm" element={<ChangeDoctorPasswordForm />} />
            <Route path="/patient-dashboard/:patientID/ChangePatientPassword" element={<ChangepatientPasswordForm />} />
            <Route path="/doctor/addHealthRecords/:patientID" element={<AddHealthRecords />} />
            <Route path="/ViewContract/:doctorID" element={<ContractPage />} />
            <Route path="/doctor-dashboard/:doctorID/AddAvailableAppointments" element={<AddAvailableAppointments />} />
            <Route path="/patient-dashboard/:patientID/ViewHealthRecords" element={<ViewUploadedDocuments />} />
            <Route path="/AdminDashboard/:adminid/ChangePasswordforadmin" element={<ChangePasswordforadmin />} />
            <Route path="/patient-dashboard/:patientID/success" element={<PackageSuccess />} />
            <Route path="/patient-dashboard/:patientID/ViewHealthRecords" element={<ViewUploadedDocuments />} />
            <Route path="/doctor/:doctorID/follow-up-requests" element={<ViewFollowUpRequestsDoctor />} />
<<<<<<< Updated upstream
            <Route path="/patient-dashboard/:patientID/selectDoctor/:doctorID/chatWithDoctor" element={<ChatWithDoctor patientView={true} />} />
            <Route path="/doctor-dashboard/:doctorID/Doctor_Patient_Lists/:patientID/chatWithPatient" element={<ChatWithDoctor patientView={false} />} />
            <Route path="/doctor-dashboard/:doctorID/viewPharmacists" element={<ViewPharmacists />} />
            <Route path="/doctor-dashboard/:doctorID/viewPharmacists/chatWithPharmacist/:doctorUserID/:pharmacistUserID/:pharmacistID" element={<ChatWithPharmacist />} />
            <Route path="/packages-and-subscriptions/:patientID" element={<PackagesAndSubscriptions />} />
            <Route path="/AdminDashboard/:adminid/adminstrator" element={<Adminstrator />} />
            <Route path="/AdminDashboard/:adminid/patient" element={<Patienttable />} />
            <Route path="/AdminDashboard/:adminid/admintable" element={<AdminTable />} />
            <Route path='/doctor-dashboard/:doctorID/viewDoctorPrescriptions' element={<DoctorPrescription />} />

=======
            <Route path="/patient-dashboard/:patientID/selectDoctor/:doctorID/chatWithDoctor" element={<ChatWithDoctor patientView={true}/>}/>
            <Route path="/doctor-dashboard/:doctorID/Doctor_Patient_Lists/:patientID/chatWithPatient" element={<ChatWithDoctor patientView={false}/>}/>
            <Route path="/doctor-dashboard/:doctorID/viewPharmacists" element={<ViewPharmacists/>} />
            <Route path="/packages-and-subscriptions/:patientID" element={<PackagesAndSubscriptions />} />      
            <Route path="/AdminDashboard/:adminid/adminstrator" element={<Adminstrator/>} />
            <Route path="/AdminDashboard/:adminid/patient" element={<Patienttable/>} />
            <Route path="/AdminDashboard/:adminid/admintable" element={<AdminTable/>} />
            <Route path="/admin/add-administrator" element={<AddAdministrator />} />
            <Route path="/admin/remove-user" element={<RemoveUser />} />
            <Route path="/admin/doctors" element={<DoctorsList />} />
            <Route path="/admin/doctor-registrations" element={<DoctorRegistrations />} />
>>>>>>> Stashed changes


          </Routes>

        </AuthProvider>
      </div>
    </Router>
  );
}

export default App;