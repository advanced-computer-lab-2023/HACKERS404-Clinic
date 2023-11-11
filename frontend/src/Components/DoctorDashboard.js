import { AppBar, Typography, Button, Toolbar, Container } from '@mui/material';
import { AddCircleOutline, Accessibility } from '@mui/icons-material';
import { ExitToApp } from '@mui/icons-material';
import { Link as RouterLink,useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';

function DoctorDashboard() {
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

    useEffect(() => {
        axios.get(`http://localhost:8000/doctor/getWalletBalance/${doctorID}`)
        .then((res) => {
            setBalance(res.data);
        })
        .catch(error => console.error(error));
    }, []);


    const handleLogout = () => {
        // Clear user session or token
        localStorage.removeItem('userSession');
        // Redirect to login page
        navigate('/');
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
                    <Button color="inherit" startIcon={<Accessibility />} component={RouterLink} to={AddAvailableAppointments}>
                        Add Available Appointments
                    </Button>
                    <Button color="inherit" startIcon={<Accessibility />} component={RouterLink} to={ChangeDoctorPassword}>
                        Change Password
                    </Button>
                    <Button color="inherit" startIcon={<ExitToApp />} onClick={handleLogout}>
                        Logout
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
