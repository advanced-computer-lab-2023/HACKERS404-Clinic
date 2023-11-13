    import { AppBar, Typography, Button, Toolbar, Container } from '@mui/material';
    import { AddCircleOutline, Accessibility, EditAttributes } from '@mui/icons-material';
    import { useEffect, useState,useContext } from 'react';
    import axios from 'axios';
    import { ExitToApp } from '@mui/icons-material';
    import { Link as RouterLink, useParams, useNavigate } from 'react-router-dom';
    import HealthPackagesList from './HealthPackagesList';

    import { AuthContext } from './App';
    

    function PatientDashboard() {
        const { setIsAuthenticated } = useContext(AuthContext);
        const navigate = useNavigate();
        const [balance, setBalance] = useState(0);
        const {patientID} = useParams();
        const pathToAddFamilyMember = `/patient-dashboard/${patientID}/addFamilyMember`;
        const pathToViewFamilyMembers = `/patient-dashboard/${patientID}/viewFamilyMembers`;
        const pathToViewDoctors = `/patient-dashboard/${patientID}/viewDoctors`;
        const pathToViewPrescriptions = `/patient-dashboard/${patientID}/viewPrescriptions`;
        const pathToViewAppointments = `/patient-dashboard/${patientID}/viewAppointments`;
        const pathToEditInfo = `/patient-dashboard/${patientID}/editInfo`;
        const pathToLinkPatient = `/patient-dashboard/${patientID}/linkPatient`;
        const PathToHealthRecords = `/patient-dashboard/${patientID}/ViewHealthRecords`;
        const PathToChangePatientPassword = `/patient-dashboard/${patientID}/ChangePatientPassword`;
        
        useEffect(() => {
            axios.get(`http://localhost:8000/patient/getWalletBalance/${patientID}`)
            .then((res) => {
                setBalance(res.data);
            })
            .catch(error => console.error(error));
        }, []);



        const handleLogout = () => {
            axios.get('http://localhost:8000/logout')
            .then((response) => {
                if (response.data.success) {
                    localStorage.removeItem('userSession'); // or 'userToken' based on your implementation
                    setIsAuthenticated(false); // Update AuthContext state
                    navigate('/'); // Navigate to login page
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
                            Patient Dashboard
                        </Typography>
                        <Button color="inherit" startIcon={<EditAttributes />} component={RouterLink} to={pathToEditInfo}>
                            Edit Patient Info
                        </Button>
                        <Button color="inherit" startIcon={<ExitToApp />} onClick={handleLogout}>
                        Logout
                        </Button>
                    </Toolbar>
                </AppBar>
                <Container style={{ marginTop: '2em', backgroundColor: '#f8f8f8', padding: '2em', borderRadius: '8px', flexWrap:'wrap',}}>
                    <Button color='primary' variant='contained' size='large' startIcon={<AddCircleOutline />} component={RouterLink} to={pathToAddFamilyMember}>
                        Add Family Member
                    </Button>
                    &nbsp;&nbsp;&nbsp;
                    <Button color="primary" variant='contained' size='large' startIcon={<Accessibility />} component={RouterLink} to={pathToViewFamilyMembers}>
                        View Registered Family Members 
                    </Button>
                    &nbsp;&nbsp;&nbsp;
                    <Button color="primary" variant='contained' size='large' startIcon={<Accessibility />} component={RouterLink} to={pathToViewDoctors}>
                        View Doctors
                    </Button>
                    &nbsp;&nbsp;&nbsp;
                    <Button color="primary" variant='contained' size='large' startIcon={<Accessibility />} component={RouterLink} to={pathToViewPrescriptions}>
                        View Prescriptions
                    </Button>
                    <Button color="primary" variant='contained' size='large' startIcon={<Accessibility />} component={RouterLink} to={pathToViewAppointments}>
                        View Appointments
                    </Button>
                    &nbsp;&nbsp;&nbsp;
                    <Button color="primary" variant='contained' size='large' startIcon={<Accessibility />} component={RouterLink} to={pathToLinkPatient}>
                        Link Patient
                    </Button>
                    &nbsp;&nbsp;&nbsp;
                    <Button color="primary" variant='contained' size='large' startIcon={<Accessibility />} component={RouterLink} to={PathToHealthRecords}>
                        View Health Records
                    </Button>
                    <Button color="primary" variant='contained' size='large' startIcon={<Accessibility />} component={RouterLink} to={PathToChangePatientPassword}>
                        Change Password
                    </Button>
                    <br/><br/>
                    <label>Wallet Balance: {balance} EGP</label>
                </Container>
               
        <Typography variant="h6" style={{ flexGrow: 1 }}>
            Welcome to the Admin Dashboard
        </Typography>
        <Button color="inherit" startIcon={<ExitToApp />} onClick={handleLogout}>
            Logout
        </Button>

                <div>
                    <HealthPackagesList />
                    </div>
                </div>
            
        );
    }

    export default PatientDashboard;


