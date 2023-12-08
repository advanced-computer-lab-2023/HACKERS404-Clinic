import axios from 'axios';
import { format, addYears } from 'date-fns'; // Import format and addYears from date-fns
import { Link as RouterLink, useParams, useNavigate } from 'react-router-dom';
import HealthPackagesList from './HealthPackagesList';
import { AuthContext } from './App';
import HealthPackage from './HealthPackage';
import React, { useEffect, useState, useContext } from 'react';
import { ExitToApp, Accessibility, AddCircleOutline,EditAttributes } from '@mui/icons-material';
import CloseIcon from '@mui/icons-material/Close';
import DeleteIcon from '@mui/icons-material/Delete';
import {
  AppBar, Typography, Button, Toolbar, Container,
   List, ListItem, ListItemText, IconButton, Divider, Paper,Drawer} from '@mui/material';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import NotificationsIcon from '@mui/icons-material/Notifications';





function PatientDashboard() {   
    const { setIsAuthenticated } = useContext(AuthContext);
    setIsAuthenticated(true);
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
    const [notifications, setNotifications] = useState([]);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [openNotifications, setOpenNotifications] = useState(false);

    
    const toggleDrawer = (open) => (event) => {
        if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
            return;
        }
        setDrawerOpen(open);
    };
    const dismissNotification = async (notificationId, index) => {
        try { const response = await axios.delete(`http://localhost:8000/patient/dismissAllNotifications/${patientID}`);
            setNotifications((prevNotifications) => prevNotifications.filter((_, i) => i !== index));
        } catch (error) {
            console.error('Error dismissing a notification:', error);
        }
    };


  
      
    
      useEffect(() => {
        const fetchNotifications = async () => {
            try {
                const response = await axios.get(`http://localhost:8000/patient/getNotifications/${patientID}`);
                setNotifications(response.data.notifications);
                
            } catch (error) {
                console.error('Error fetching notifications:', error);
            }
        };
    
        fetchNotifications();
        const intervalId = setInterval(fetchNotifications, 30000); // Fetch every 30 seconds
    
        return () => clearInterval(intervalId); // Clear interval on component unmount
    }, [patientID]);
    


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


 
  const NotificationSidebar = () => (
    <Drawer anchor="right" open={openNotifications} onClose={() => setOpenNotifications(false)}>
      <Paper style={{ width: 300, padding: '16px' }} elevation={3}>
        <Typography variant="h6" style={{ textAlign: 'center' }}>Notifications</Typography>
        <IconButton style={{ position: 'absolute', top: 0, right: 0 }} onClick={() => setOpenNotifications(false)}>
          <CloseIcon />
        </IconButton>
        <Divider />
        <List>
          {notifications.map((notification, index) => (
            <ListItem key={notification._id} style={{ backgroundColor: '#f4f4f4', marginBottom: '10px', borderRadius: '4px' }}>
              <ListItemText primary={notification.message} />
              <IconButton onClick={() => dismissNotification(notification._id, index)}>
                <DeleteIcon />
              </IconButton>
            </ListItem>
          ))}
          <ListItem button onClick={dismissNotification}>
            <ListItemText primary="Dismiss All" />
            <DeleteIcon />
          </ListItem>
        </List>
      </Paper>
    </Drawer>
  );

    return (
        <div>
            
            <NotificationSidebar />
               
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
            <AppBar position="static">
             <Toolbar>
    {/* Other items */}
    <IconButton color="inherit" onClick={() => setOpenNotifications(true)}>
        <NotificationsIcon />
    </IconButton>
    <Typography variant="h6" color="inherit" component="span" style={{ cursor: 'pointer' }} onClick={() => setOpenNotifications(true)}>
        Notifications
    </Typography>
    {/* Logout button or other items */}
</Toolbar>
            </AppBar>
            <NotificationSidebar /> 
          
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