import axios from 'axios';
import {  Box } from '@mui/material';
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import { AppBar, Paper, Button, Toolbar, Container, Grid, TextField,CircularProgress, ListItemButton , Drawer, List, ListItem, ListItemText } from '@mui/material';

import { AddCircleOutline, Person, LocalHospital,PersonSearch,ExitToApp ,AddShoppingCart } from '@mui/icons-material';
import './Table.css';

function RemoveUser() {
    const { adminid } = useParams();
    const AdminDashboard = `/AdminDashboard/${adminid}`;
    const admindashboard = `/AdminDashboard/${adminid}`;
    const healthpackges = `/AdminDashboard/healthpackges`;
    const changepassword = `/AdminDashboard/${adminid}/ChangePasswordforadmin`;
    const Adminstrator = `/AdminDashboard/${adminid}/adminstrator`;
    const Patient = `/AdminDashboard/${adminid}/patient`;
    const DoctorRegistration= '/admin/doctor-registrations';
    const Doctor='/admin/doctors';
    const RemoveUser='/admin/remove-user';
    const AdminTable = `/AdminDashboard/${adminid}/admintable`;
    const [removeUsername, setRemoveUsername] = useState('');
    const handleRemoveUser = async () => {
        try {
            await axios.post('http://localhost:8000/Admindashboard/remove-user', { username: removeUsername });
            alert('User removed successfully!');
        } catch (error) {
            console.error('Error removing user:', error);
            alert('Failed to remove user. Please try again!!');
        }
    };

    return (
        <Container style={{ marginTop: '4em' }}>
        <Box p={3} style={{ marginTop: '4em' }}> {/* Increased marginTop */}
            <h2>Remove User</h2>
            <TextField 
                fullWidth
                variant="outlined"
                margin="normal"
                label="Username" 
                value={removeUsername} 
                onChange={(e) => setRemoveUsername(e.target.value)} 
            />
            <Button variant="contained" color="secondary" onClick={handleRemoveUser}>Remove User</Button>
         
               
      
        <Grid container spacing={3}>
        <Grid item xs={1.4}>
                      <Paper style={{ backgroundColor: '#f7fcfe' , color: 'black', marginTop: '-200px', marginLeft: '-210px',marginRight: '140px', marginBottom: '0px'}}>
                      <List> 
                        <ListItem style={{color: 'white',fontFamily: 'Arial, sans-serif' }} >
                           <ListItemButton  style={{backgroundColor: '#000000'}}>
                              <ListItemText primary="Navigate" />
                            </ListItemButton>              
                          </ListItem>   
                          
    
                          <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={admindashboard}>
                            <ListItemButton>
                              <ListItemText primary="Dashboard" />
                            </ListItemButton>
                          </ListItem>
                          <ListItem style={{color: 'black', fontFamily: 'Arial, sans-serif' }}  component={RouterLink} to={RemoveUser}>
                            <ListItemButton >
                              <ListItemText primary="Remove User" />
                            </ListItemButton>
                          </ListItem>
                          <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }}component={RouterLink} to={Adminstrator}>
                            <ListItemButton style={{backgroundColor: '#56cdf1'}}> 
                              <ListItemText primary="Adminstrator" />
                            </ListItemButton>
                          </ListItem>
                          <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }}component={RouterLink} to={Patient} >
                            <ListItemButton >
                              <ListItemText primary="Patient" />
                            </ListItemButton>
                          </ListItem>
                          <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }}component={RouterLink} to={AdminTable} >
                            <ListItemButton >
                              <ListItemText primary="Admin" />
                            </ListItemButton>
                          </ListItem>
                          <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={Doctor}>
                                <ListItemButton>
                                    <ListItemText primary="Doctor" />
                                </ListItemButton>
                            </ListItem>
                            <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={healthpackges}>
                            <ListItemButton>
                              <ListItemText primary="HealthPackges" />
                            </ListItemButton>
                          </ListItem>
                            <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={DoctorRegistration}>
                                <ListItemButton>
                                    <ListItemText primary="Doctor Registration" />
                                </ListItemButton>
                            </ListItem>
    
                           
                          <ListItem style={{color: 'black', fontFamily: 'Arial, sans-serif' }}  component={RouterLink} to={changepassword}>
                            <ListItemButton >
                              <ListItemText primary="Change Password" />
                            </ListItemButton>
                          </ListItem>
                          
                        </List>
                      </Paper>
                    
                  
                      </Grid></Grid>
                  </Box>
                  </Container>
        
    );
}

export default RemoveUser;
