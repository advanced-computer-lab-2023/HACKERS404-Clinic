import axios from 'axios';
import { format, addYears } from 'date-fns'; 
import { Link as RouterLink, useParams, useNavigate } from 'react-router-dom';
import HealthPackagesList from '../HealthPackagesList';
import { AuthContext } from '../App';
import HealthPackage from '../HealthPackage';

import React, { useEffect, useState, useContext } from 'react';
import { ExitToApp, Accessibility, AddCircleOutline,EditAttributes } from '@mui/icons-material';
import CloseIcon from '@mui/icons-material/Close';
import DeleteIcon from '@mui/icons-material/Delete';
import {  AppBar, Typography, Button, Toolbar, Container,
   List, ListItem, ListItemText, IconButton, Divider, Paper,Drawer} from '@mui/material';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import NotificationsIcon from '@mui/icons-material/Notifications';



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
