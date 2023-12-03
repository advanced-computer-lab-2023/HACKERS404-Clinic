import { AppBar, Typography, Button, Toolbar, Container } from '@mui/material';
import { AddCircleOutline, Accessibility } from '@mui/icons-material';
import { ExitToApp } from '@mui/icons-material';
import { Link as RouterLink,useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState, useContext } from 'react';
import axios from 'axios';

import { AuthContext } from '../App';
function DoctorDashboard() {
    const { setIsAuthenticated } = useContext(AuthContext);
    const {doctorID} = useParams();
    const{userID}=useParams();
    const [balance, setBalance] = useState(0);
    const UpdateDoctorInfo = `/doctor-dashboard/${doctorID}/UpdateDoctorInfo`;
    const Doctor_Patient_Lists = `/doctor-dashboard/${doctorID}/Doctor_Patient_Lists`;
    const SearchPatientsbyname = `/doctor-dashboard/${doctorID}/SearchPatientsbyname`;
    const FilterAppointments = `/doctor-dashboard/${doctorID}/FilterAppointments`;
    const pathToViewAppointments = `/doctor-dashboard/${doctorID}/viewAppointments`;
    const navigate = useNavigate();
    const ChangeDoctorPassword = `/doctor-dashboard/${doctorID}/ChangeDoctorPasswordForm`;
    const AddAvailableAppointments = `/doctor-dashboard/${doctorID}/AddAvailableAppointments`;
    const VideioCall = `/doctor-dashboard/${doctorID}/video`;
    const ViewFollowUpRequests = `/doctor/${doctorID}/follow-up-requests`;


    useEffect(() => {
        axios.get(`http://localhost:8000/doctor/getWalletBalance/${doctorID}`)
        .then((res) => {
            setBalance(res.data);
         
        })
        .catch(error => console.error(error));
    }, []);

    const handleLogout = () => {
        axios.get('http://localhost:8000/logout')
        .then((response) => {
          if (response.data.success) {
            localStorage.removeItem('userSession');
            setIsAuthenticated(false); 
            navigate('/');
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                const value = localStorage.getItem(key);
                console.log(`${key}: ${value}`);
              }
          } else {
            console.error('Logout failed:', response.data.message);
          }
        })
        .catch((error) => {
          console.error('Logout failed:', error);
        });
      };
  
      
    
    
    return (
        <div>
            <AppBar>
                <Toolbar>
                    <Typography variant="h6" style={{ flexGrow: 1 }}>
                        Doctor Dashboard
                    </Typography>
                    <Button color="inherit" startIcon={<AddCircleOutline />} component={RouterLink} to={UpdateDoctorInfo}>
                        Update Info
                    </Button>
                    <Button color="inherit" startIcon={<Accessibility />} component={RouterLink} to={Doctor_Patient_Lists}>
                        View Patient
                    </Button>
                    <Button color="inherit" startIcon={<Accessibility />} component={RouterLink} to={SearchPatientsbyname}>
                        Search
                    </Button>
                    <Button color="inherit" startIcon={<Accessibility />} component={RouterLink} to={FilterAppointments}>
                        Filter
                    </Button>
                    <Button color="inherit" startIcon={<Accessibility />} component={RouterLink} to={pathToViewAppointments}>
                        View Appointments
                    </Button>
                    <Button color="inherit" startIcon={<Accessibility />} component={RouterLink} to={ViewFollowUpRequests}>
                        View Follow-Up Requests
                    </Button>
                    <Button color="inherit" startIcon={<Accessibility />} component={RouterLink} to={AddAvailableAppointments}>
                        Add Available Appointments
                    </Button>
                    <Button color="inherit" startIcon={<Accessibility />} component={RouterLink} to={ChangeDoctorPassword}>
                        Change Password
                    </Button>
                    <Button color="inherit" startIcon={<ExitToApp />} onClick={handleLogout}>
                        Logout
                    </Button>
                    <Button color="primary" variant='contained' size='large' startIcon={<Accessibility />} component={RouterLink} to={VideioCall}>
                    Video Call
                    </Button>
                </Toolbar>
            </AppBar>
            <Container style={{ marginTop: '2em', backgroundColor: '#f8f8f8', padding: '2em', borderRadius: '8px' }}>
                <label>Wallet Balance: {balance} EGP</label>
            </Container>
        </div>
    );
}

export default DoctorDashboard;
