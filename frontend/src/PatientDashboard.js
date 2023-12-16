import axios from 'axios';
import { Link as RouterLink, useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from './App';
import React, { useEffect, useState, useContext } from 'react';
import { ExitToApp, Accessibility, Person,EditAttributes, VideoCall, Notifications } from '@mui/icons-material';
import CloseIcon from '@mui/icons-material/Close';
import DeleteIcon from '@mui/icons-material/Delete';
import {
  AppBar, Typography, Button, Toolbar, Container,
   List, ListItem, ListItemText, IconButton, Divider, Paper,Drawer} from '@mui/material';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import NotificationsIcon from '@mui/icons-material/Notifications';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import './Button.css';
<<<<<<< Updated upstream
import PasswordIcon from '@mui/icons-material/Password';
import AddLinkIcon from '@mui/icons-material/AddLink';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import MedicationIcon from '@mui/icons-material/Medication';
import GroupAddIcon from '@mui/icons-material/GroupAdd';
import FamilyRestroomIcon from '@mui/icons-material/FamilyRestroom';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
=======

>>>>>>> Stashed changes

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
    const PacksAndSubs = `/packages-and-subscriptions/${patientID}`;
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
               
            <AppBar style={{ backgroundColor: '#0066ff' }}>
                <Toolbar>
                    
                    <Button variant="h6" style={{ fontSize: '18px',marginRight: 590 }} startIcon={<Person />}>
                        Patient Dashboard
                    </Button>
                   
                    <Button variant="h6" color="inherit" component="span" startIcon={<Notifications />} style={{ cursor: 'pointer', marginRight:0, marginLeft:190}} onClick={() => setOpenNotifications(true)}>
                        Notifications
                    </Button>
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
          
           
             <Container
        maxWidth="sm"
        style={{
          height: '100%',
          backgroundColor: '#f8f8f8',
          padding: '0em',
          borderRadius: '15px',
          boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)',
          margin: '3em auto',
        }}
      >
        <div className="container">
        <div className="dashboard-buttons">
          {/* Dashboard buttons */}
          <a href={pathToAddFamilyMember} className="dashboard-button">
          <GroupAddIcon className="dashboard-button-icon" ></GroupAddIcon>
            <span className="dashboard-button-label">Add FamilyMemeber</span>
          </a>
          <a href={pathToViewFamilyMembers} className="dashboard-button">
          <FamilyRestroomIcon className="dashboard-button-icon" ></FamilyRestroomIcon>
            <span className="dashboard-button-label">View Family Members</span>
          </a>
          <a href={pathToViewDoctors} className="dashboard-button">
          <MedicationIcon className="dashboard-button-icon" ></MedicationIcon>
            <span className="dashboard-button-label">View Doctor</span>
          </a>
          <a href={pathToViewPrescriptions} className="dashboard-button">
          <MedicationIcon className="dashboard-button-icon" ></MedicationIcon>
            <span className="dashboard-button-label">View Prescription</span>
          </a>
          <a href={pathToViewAppointments} className="dashboard-button">
          <AccessTimeIcon className="dashboard-button-icon" ></AccessTimeIcon>
            <span className="dashboard-button-label">View Appointments</span>
          </a>
          <a href={pathToLinkPatient} className="dashboard-button">
          <AddLinkIcon className="dashboard-button-icon" ></AddLinkIcon>
            <span className="dashboard-button-label">Link patient</span>
          </a>
          <a href={PathToHealthRecords} className="dashboard-button">
          <HealthAndSafetyIcon className="dashboard-button-icon" ></HealthAndSafetyIcon>
            <span className="dashboard-button-label">View HealthRecords</span>
          </a>
          <a href={PathToChangePatientPassword} className="dashboard-button">
          <PasswordIcon className="dashboard-button-icon" ></PasswordIcon>
            <span className="dashboard-button-label">Change Password</span>
          </a>
          <a href={VideioCall} className="dashboard-button">
          <VideoCall className="dashboard-button-icon" ></VideoCall>

            <span className="dashboard-button-label">Video Call</span>
          </a>
          <a href={PacksAndSubs} className="dashboard-button">
            <ShoppingCartIcon className="dashboard-button-icon" ></ShoppingCartIcon>
            <span className="dashboard-button-label">Packages & Subscriptions</span>
          </a>
          
         

          <label>Wallet Balance:<br></br> {balance} EGP</label>
        </div>
      </div>
      </Container>
            
        </div>
    );
}

export default PatientDashboard;