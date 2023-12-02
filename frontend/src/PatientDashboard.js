import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { format, addYears } from 'date-fns'; // Import format and addYears from date-fns
import { ExitToApp } from '@mui/icons-material';
import { Link as RouterLink, useParams, useNavigate } from 'react-router-dom';
import HealthPackagesList from './HealthPackagesList';
import { AuthContext } from './App';
import { AppBar, Typography, Button, Toolbar, Container } from '@mui/material';
import { AddCircleOutline, Accessibility, EditAttributes } from '@mui/icons-material';
import HealthPackage from './HealthPackage';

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
    const VideioCall = `/patient-dashboard/${patientID}/video`;
    const [latestPackage, setLatestPackage] = useState(null);
    const [message, setMessage] = useState(null);
    const [subscriptionEndDate, setSubscriptionEndDate] = useState(null);



    useEffect(() => {
      axios.get(`http://localhost:8000/patient/getWalletBalance/${patientID}`)
          .then((res) => {
              setBalance(res.data);
          })
          .catch((error) => {
              console.error(error);
          });

      axios.get(`http://localhost:8000/patient/viewSubscribedPackages/${patientID}`)
          .then((res) => {
              setLatestPackage(res.data);

              // Calculate subscription end date (1 year from current date)
              const currentDate = new Date();
              const endDate = addYears(currentDate, 1);
              setSubscriptionEndDate(endDate);
          })
          .catch((error) => {
              console.error(error);
          });
  }, [patientID]);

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
    const cancelSubscription = async (healthPackageID) => {
      try {
          await axios.post('http://localhost:8000/patient/cancelSubscription', {
              patientID,
              healthPackageID,
          });
          setMessage({ text: 'Subscription Cancelled', color: 'green' });

          // Reset subscription end date to null
          setSubscriptionEndDate(null);
      } catch (error) {
          console.error('Error cancelling subscription:', error);
      }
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
                <Button color="primary" variant='contained' size='large' startIcon={<Accessibility />} component={RouterLink} to={VideioCall}>
                    Video Call
                </Button>
                <br/><br/>
                <label>Wallet Balance: {balance} EGP</label>
            </Container>

            <div>
                <HealthPackagesList />
            </div>
            <div style={{ textAlign: 'center' }}>
                <hr />
                <h2 style={{ textAlign: 'center' }}>Currently Subscribed Health Package:</h2>
                <div>
                    {latestPackage ? (
                        <>
                            <HealthPackage key={latestPackage._id} healthPackage={latestPackage} />
                            {subscriptionEndDate && (
                                <p>Subscription End Date: {format(subscriptionEndDate, 'MMMM d, yyyy')}</p>
                            )}
                            <button onClick={() => cancelSubscription(latestPackage._id)}>Cancel Subscription</button>
                        </>
                    ) : (
                        <p>No subscribed health package found</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default PatientDashboard;