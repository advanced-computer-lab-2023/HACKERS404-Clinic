import axios from 'axios';
import { format, addYears } from 'date-fns'; 
import { Link as RouterLink, useParams, useNavigate } from 'react-router-dom';
import HealthPackagesList from '../HealthPackagesList';
import { AuthContext } from '../App';
import HealthPackage from '../HealthPackage';
import FollowUpRequestIcon from '@mui/icons-material/ForwardToInbox';
import React, { useEffect, useState, useContext } from 'react';

import { ExitToApp, Accessibility, AddCircleOutline,EditAttributes,Grid,LocalHospital, VideoCall,Notifications, PersonSearch } from '@mui/icons-material';
import CloseIcon from '@mui/icons-material/Close';
import DeleteIcon from '@mui/icons-material/Delete';
import {  AppBar, Typography, Button, Toolbar, Container,
   List, ListItem, ListItemText, IconButton, Divider, Paper,Drawer} from '@mui/material';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import NotificationsIcon from '@mui/icons-material/Notifications';
import './Button.css'
import PasswordIcon from '@mui/icons-material/Password';
import UpdateIcon from '@mui/icons-material/Update';
import MoreTimeIcon from '@mui/icons-material/MoreTime';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import GroupsIcon from '@mui/icons-material/Groups';
import PersonIcon from '@mui/icons-material/Person';
import Person from '@mui/icons-material/Person';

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
    const VideoCall1 = `/doctor-dashboard/${doctorID}/video`;
    const ViewFollowUpRequests = `/doctor/${doctorID}/follow-up-requests`;
    const ViewPharmacists = `/doctor-dashboard/${doctorID}/viewPharmacists`;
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
        try {
            const response = await axios.delete(`http://localhost:8000/doctor/dismissAllNotifications/${doctorID}`);
            setNotifications((prevNotifications) => prevNotifications.filter((_, i) => i !== index));
        } catch (error) {
            console.error('Error dismissing a notification:', error);
        }
    };

    const dismissAllNotifications = async () => {
        try {
            const response = await axios.delete(`http://localhost:8000/doctor/dismissAllNotifications/${doctorID}`);
            if (response.status === 200) {
                // This should clear out all notifications from the state and update the UI
                setNotifications([]);
                console.log('All notifications dismissed successfully');
            } else {
                // Handle any other HTTP status codes as needed
                console.error('Received non-200 status code when dismissing all notifications:', response.status);
            }
        } catch (error) {
            // Handle errors such as network issues, server not reachable, etc.
            console.error('Error dismissing all notifications:', error);
        }
    };
    
    
    const handleNotificationToggle = () => {
        setOpenNotifications(!openNotifications);
    };

    useEffect(() => {
        const fetchNotifications = async () => {
            try {
                const response = await axios.get(`http://localhost:8000/doctor/getNotifications/${doctorID}`);
                setNotifications(response.data.notifications);
            } catch (error) {
                console.error('Error fetching notifications:', error);
            }
        };
    
        fetchNotifications();
    }, [doctorID]); 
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
      };const NotificationSidebar = () => (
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
             <ListItem button onClick={dismissAllNotifications}>
    <ListItemText primary="Dismiss All" />
    <DeleteIcon />
</ListItem>
            </List>
          </Paper>
        </Drawer>
      );
    
      
  
      
    
    
    return (
        <div>
               <AppBar position="static">
               <Toolbar>
    {/* Other items */}
    <IconButton color="inherit"  onClick={() => setOpenNotifications(true)}>
        <NotificationsIcon />
    </IconButton>
    <Typography variant="h6" color="inherit" component="span" style={{ cursor: 'pointer' }} onClick={() => setOpenNotifications(true)}>
        Notifications
    </Typography>
    {/* Logout button or other items */}
</Toolbar>
            </AppBar>
            <NotificationSidebar  />
               

            <Container
        maxWidth="sm"
        style={{
          margin: '100px auto',

          backgroundColor: '#f8f8f8',
          padding: '0em',
          borderRadius: '15px',
          boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)',
        }}
      >
        <div className="container">
        <div className="dashboard-buttons">
          {/* Dashboard buttons */}
          <a href={UpdateDoctorInfo} className="dashboard-button">
          <UpdateIcon className="dashboard-button-icon" ></UpdateIcon>
            <span className="dashboard-button-label">Update Info</span>
          </a>
          <a href={Doctor_Patient_Lists} className="dashboard-button">
          <PersonSearch className="dashboard-button-icon" ></PersonSearch>
            <span className="dashboard-button-label">My patients</span>
          </a>
          <a href={FilterAppointments} className="dashboard-button">
          <FilterAltIcon className="dashboard-button-icon" ></FilterAltIcon>
            <span className="dashboard-button-label">Appointment Filter</span>
          </a>
          <a href={pathToViewAppointments} className="dashboard-button">
          <GroupsIcon className="dashboard-button-icon" ></GroupsIcon>
            <span className="dashboard-button-label">View Appointments</span>
          </a>
          <a href={ChangeDoctorPassword} className="dashboard-button">
          <PasswordIcon className="dashboard-button-icon" ></PasswordIcon>
            <span className="dashboard-button-label">Change Password</span>
          </a>
          <a href={AddAvailableAppointments} className="dashboard-button">
          <MoreTimeIcon className="dashboard-button-icon" ></MoreTimeIcon>
            <span className="dashboard-button-label">Add Available Appointments</span>
          </a>
          <a href={VideoCall1} className="dashboard-button">
          <VideoCall className="dashboard-button-icon" ></VideoCall>
            <span className="dashboard-button-label">Video Call</span>
          </a>
          <a href={ViewFollowUpRequests} className="dashboard-button">
            <FollowUpRequestIcon className="dashboard-button-icon" ></FollowUpRequestIcon>
            <span className="dashboard-button-label">View FollowUp Requests</span>
          </a>
          <a href={ViewPharmacists} className="dashboard-button">
          <PersonSearch className="dashboard-button-icon" ></PersonSearch>
            <span className="dashboard-button-label">View Pharmacists</span>
          </a>

          <label>Wallet Balance:<br></br> {balance} EGP</label>
        </div>
      </div>
      </Container>

      <AppBar style={{ backgroundColor: '#0066ff' }}>
                <Toolbar>
                    <Button variant="h6" style={{fontSize: '18px', marginRight: 755 }} startIcon={<LocalHospital />}>
                        Doctor Dashboard
                    </Button>
                    <Button variant="h6" color="inherit" component="span" startIcon={<Notifications />} style={{ cursor: 'pointer', marginRight:10, marginLeft:190}} onClick={() => setOpenNotifications(true)}>
                        Notifications
                    </Button>
                    <Button color="inherit" startIcon={<ExitToApp />} onClick={handleLogout}>
                        Logout
                    </Button>
                    
                </Toolbar>
            </AppBar>
            

            
        </div>
    );
}

export default DoctorDashboard;
