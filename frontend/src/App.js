import React, { createContext, useState, useEffect, useContext } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate, useLocation } from 'react-router-dom';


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
  

  

  function ProtectedRoute({ children }) {
    const { isAuthenticated } = useContext(AuthContext);
    const location = useLocation();

    if (!isAuthenticated) {
        return <Navigate to="/" state={{ from: location }} replace />;
    }

    return children; // Render the child components if user is authenticated
}


  // function Navigation() {
  //   const location = useLocation();

  //   const showAppBar = !location.pathname.includes('/AdminDashboard');

  //   return (
  //     showAppBar && (
  //       <AppBar>
  //         <Toolbar>
  //           <Typography variant="h6" style={{ flexGrow: 1 }}>
  //             Virtual Clinc
  //           </Typography>
  //           <Button color="inherit" startIcon={<AddCircleOutline />} component={RouterLink} to="/register-doctor">
  //             Register Doctor
  //           </Button>
  //           <Button color="inherit" startIcon={<LocalPharmacy />} component={RouterLink} to="/register-patient-doctor">
  //             Register Patient 
  //           </Button>
  //           <Button color="inherit" component={RouterLink} to="/login">
  //             Login
  //           </Button>
  //           <Button color="inherit" startIcon={<AddCircleOutline />} component={RouterLink} to="/healthpackges">
  //             Health packages
  //           </Button>
  //           <Button color="inherit" startIcon={<AddCircleOutline />} component={RouterLink} to="/AdminDashboard">
  //             Admin Dashboard
  //             </Button>
  //           <Button color="inherit" startIcon={<AddCircleOutline />} component={RouterLink} to="/UpdateDoctorInfo">
  //           Update Doctor Info
  //           </Button>
  //           <Button color="inherit" startIcon={<AddCircleOutline />} component={RouterLink} to="/ViewPatient">
  //           View Patients_List
  //           </Button>
  //           <Button color="inherit" startIcon={<AddCircleOutline />} component={RouterLink} to="/filterbyname">
  //           SearchPatientByName
  //           </Button>
  //           <Button color="inherit" startIcon={<AddCircleOutline />} component={RouterLink} to="/FilterAppointments">
  //           FilterAppointments
  //           </Button>
  //         </Toolbar>
  //       </AppBar>
  //     )
  //   );
  // }

  function App() {
    return (
      <Router>
        {/* <Navigation /> */}
        <Container style={{ marginTop: '2em', backgroundColor: '#f8f8f8', padding: '2em', borderRadius: '8px' }}>
        <AuthProvider> 
          <Routes>
       
            <Route path="/register-doctor" element={<DoctorRegistration />} />
            <Route path="/register-patient-doctor" element={<PatientDoctorRegistration />} />
            <Route path="/" element={<Login />} />
            <Route path="/AdminDashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
            <Route path="/AdminDashboard/healthpackges" element={<HealthPackges />} />
            <Route path="/AdminDashboard/healthpackges/edit/:healthpackgesID" element={<HealthPackgesEdit />} />
            <Route path="/doctor-dashboard/:doctorID/UpdateDoctorInfo" element={<UpdateDoctorInfoComponent />} />
            <Route path="/doctor-dashboard/:doctorID/Doctor_Patient_Lists" element={<ViewDoctorPatients />} />
            <Route path="/doctor-dashboard/:doctorID/SearchPatientsbyname" element={<SearchPatientsbyname/>}/>
            <Route path='/doctor-dashboard/:doctorID/FilterAppointments' element={<FilterAppointments/>}/>
            <Route path='/patient-dashboard/:patientID' element={<ProtectedRoute><PatientDashboard/></ProtectedRoute>}/>
            <Route path="/doctor-dashboard/:doctorID" element={<ProtectedRoute><DoctorDashboard /></ProtectedRoute>} />
            <Route path='/patient-dashboard/:patientID/addFamilyMember' element={<AddFamilyMemberForm/>}/>
            <Route path='/patient-dashboard/:patientID/viewFamilyMembers' element={<FamilyMembersView/>}/>
            <Route path='/patient-dashboard/:patientID/viewDoctors' element={<ViewDoctors/>}/>
            <Route path='/patient-dashboard/:patientID/viewPrescriptions' element={<Prescriptions/>}/>
            <Route path='/patient-dashboard/:patientID/linkPatient' element={<LinkPatient/>}/>
            <Route path='/patient-dashboard/:patientID/selectPrescription/:prescriptionID' element={<PrescriptionDetails/>}/>
            <Route path='/patient-dashboard/:patientID/selectDoctor/:doctorID' element={<DoctorDetails/>}/>
            <Route path='/patient-dashboard/:patientID/selectDoctor/:doctorID/bookSelfAppointment' element={<BookAppointment myself={true}/>}/>
            <Route path='/patient-dashboard/:patientID/selectDoctor/:doctorID/bookSelfAppointment/success' element={<AppointmentSuccess myself={true}/>}/>
            <Route path='/patient-dashboard/:patientID/selectDoctor/:doctorID/bookFamilyAppointment/success' element={<AppointmentSuccess myself={false}/>}/>
            <Route path='/patient-dashboard/:patientID/selectDoctor/:doctorID/bookFamilyAppointment' element={<BookAppointment myself={false}/>}/>
            <Route path ='/patient-dashboard/:patientID/viewAppointments' element={<ViewAppointmentsPatient/>}/>
            <Route path="/doctor-dashboard/:doctorID/Doctor_Patient_Lists/:patientID" element={<SelectPatient/>}/>
            <Route path="/doctor-dashboard/:doctorID/viewAppointments" element={<ViewAppointmentsDoctor/>}/>
            <Route path="/patient-dashboard/:patientID/editInfo" element={<PatientEditInfo/>}/>
            <Route path="/confirmation" element={<Confirmation/>}/> 
            <Route path="/forgotpassword" element={<ForgotPassword />} />
            <Route path="/resetPassword" element={<ResetPassword />} />
            <Route path="/doctor-dashboard/:doctorID/ChangeDoctorPasswordForm" element={<ChangeDoctorPasswordForm />} />
            <Route path="/patient-dashboard/:patientID/ChangePatientPassword" element={<ChangepatientPasswordForm />} />
            <Route path="/doctor/addHealthRecords/:patientID" element={<AddHealthRecords />} />
            <Route path="/ViewContract" element={<ContractPage />} />
            <Route path ="/doctor-dashboard/:doctorID/AddAvailableAppointments" element={<AddAvailableAppointments/>} />
            <Route path="/AdminDashboard/ChangePasswordforadmin" element={<ChangePasswordforadmin />} />
            <Route path="/patient-dashboard/:patientID/success" element={<PackageSuccess />} />
            <Route path="/patient-dashboard/:patientID/ViewHealthRecords" element={<ViewUploadedDocuments />} />
          </Routes>

          </AuthProvider>
        </Container>
      </Router>
    );
  }

  export default App;