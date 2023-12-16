import React, { useState,useContext, useEffect } from 'react';
import axios from 'axios';
import { AppBar, Paper, Button, Toolbar, Container, Grid, TextField,CircularProgress, ListItemButton , Drawer, List, ListItem, ListItemText } from '@mui/material';
import { AddCircleOutline, AdminPanelSettings,ExitToApp } from '@mui/icons-material';

import { Link as RouterLink, useParams, useNavigate } from 'react-router-dom';

function Adminstrator() {
    const { adminid } = useParams();
    const [newAdminUsername, setNewAdminUsername] = useState('');
    const [newAdminPassword, setNewAdminPassword] = useState('');
    const [newAdminEmail, setNewAdminEmail] = useState('');
    const [removeUsername, setRemoveUsername] = useState('');


    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
const DoctorRegistration= '/admin/doctor-registrations';
const Doctor='/admin/doctors';
const AdminDashboard = `/AdminDashboard/${adminid}`;
const admindashboard = `/AdminDashboard/${adminid}`;
const healthpackges = `/AdminDashboard/healthpackges`;
const changepassword = `/AdminDashboard/${adminid}/ChangePasswordforadmin`;
const Patient = `/AdminDashboard/${adminid}/patient`;

const RemoveUser='/admin/remove-user';
const AdminTable = `/AdminDashboard/${adminid}/admintable`;
    const handleAddAdmin = async () => {
        setLoading(true);
        try {
            await axios.post('http://localhost:8000/Admindashboard/add-admin', { 
                username: newAdminUsername, 
                password: newAdminPassword,
                email: newAdminEmail  
                
            });
            setErrorMessage('Administrator added successfully!');
        } catch (error) {
            console.error('Error adding administrator:', error);
            setErrorMessage('Failed to add administrator. Try Again!!');
            setLoading(false);

        }
    };
    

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
    <div>
                    {/* <h2>Remove User</h2>
                    <TextField 
                        fullWidth
                        variant="outlined"
                        margin="normal"
                        label="Username" 
                        value={removeUsername} 
                        onChange={(e) => setRemoveUsername(e.target.value)} 
                    />
                    <Button variant="contained" color="secondary" onClick={handleRemoveUser}>Remove User</Button> */}


             <AppBar style={{ backgroundColor: '#0066ff' }}>
                <Toolbar>
                    <Button color="inherit" startIcon={<AdminPanelSettings />}  style={{ flexGrow: 1,fontSize: '18px',  marginRight: 1100 }}>
                       Adminstrator
                    </Button>
                    <Button
                      color= "inherit"
                      style={{ marginLeft: 130 }}
                      startIcon={<ExitToApp />}
                      component={RouterLink}
                      to={admindashboard}
                      onMouseOver={(e) => e.currentTarget.style.color = 'white'}
                      onMouseOut={(e) => e.currentTarget.style.color = ''}
                    >
                      Back
                    </Button>
                </Toolbar>
            </AppBar>
            <Grid container spacing={12}>

            <Grid item xs={2}>
                  <Paper style={{ backgroundColor: '#f7fcfe' , color: 'black', marginTop: '80px', marginLeft: '70px',marginRight: '-80px'}}>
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
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }}  component={RouterLink} to={RemoveUser}>
                        <ListItemButton style={{backgroundColor: '#56cdf1'}}>
                          <ListItemText primary="Remove User" />
                        </ListItemButton>
                      </ListItem>



                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} >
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
                
              </Grid>

              <Grid item xs={6}>
                <Container maxWidth="sm" style={{ marginTop: 100, marginLeft: 250, backgroundColor: '#f7fcfe', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)' }}>       
                    <Grid container spacing={3} direction={'column'} >
                    <Grid item >
                            <label htmlFor="Username" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif'  }}>Username</label>
                           
                            <TextField 
                                fullWidth
                                variant="outlined"
                                label="Enter Username" 
                                id="Username" 
                                type="text"
                                value={newAdminUsername} 
                                onChange={(e) => setNewAdminUsername(e.target.value)} 
                            />
                            
                                
                        </Grid>
                        <Grid item>
                                <label htmlFor="password" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif'  }}>Password</label>
                                
                                <TextField 
                                fullWidth
                                variant="outlined"
                                type="password" 
                                label="Enter Password" 
                                id="password"
                                value={newAdminPassword} 
                                onChange={(e) => setNewAdminPassword(e.target.value)} 
                            />
                            
                            
                        </Grid>
                        <Grid item>
                            <label htmlFor="Email" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif'  }}>Email</label>
                            <TextField 
                                fullWidth
                                variant="outlined"
                                id="Email"
                                type="Email" 
                                name="Email" 
                                label="Enter Email"
                                value={newAdminEmail} 
                                onChange={(e) => setNewAdminEmail(e.target.value)} />
                                
                            </Grid>
                                                
                            <Grid item >

                      <button 
                        type="submit" 
                        disabled={loading} 
                        onClick={handleAddAdmin}
                        style={{ 
                            backgroundColor: '#56cdf1', 
                            color: 'black', 
                            padding: '15px 32px', 
                            textAlign: 'center', 
                            textDecoration: 'none', 
                            display: 'inline-block', 
                            fontSize: '16px', 
                            margin: '4px 0px', 
                            cursor: 'pointer',
                            transition: 'background-color 0.3s ease',
                            borderRadius: '4px',

                        }}
                        onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'lightblue'}
                        onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#56cdf1'}
                    >
                        {loading ? 'Adding' : 'Add Administrator'}
                    </button>

                      </Grid>
                    </Grid>

                  <div>
                    {errorMessage && <p style={{ color: 'blue', fontSize: '18px', marginTop: '20px' }}>{errorMessage}</p>}
                  </div>
                </Container>
              </Grid>
            </Grid>
      
    </div>
);
}

export default Adminstrator;