import React, { useState, useEffect} from 'react';
import axios from 'axios';
import { AppBar, Paper, Button, Toolbar, Container, Grid, TextField,CircularProgress, ListItemButton , Drawer, List, ListItem, ListItemText } from '@mui/material';
import { AddCircleOutline, LocalPharmacy, Person,  LocalHospital,ManageAccounts } from '@mui/icons-material';
import { Link as RouterLink, useParams } from 'react-router-dom';

function ChangePasswordforadmin() {
  const [formData, setFormData] = useState({
    email:'',newPassword: ''
  }); 
  const { adminid } = useParams();
  const [doctors, setDoctors] = useState([]);
  const [doctorMarkup, setDoctorMarkup] = useState('');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const DoctorRegistration= '/admin/doctor-registrations';
  const Doctor='/admin/doctors';
  const AdminDashboard = `/AdminDashboard/${adminid}`;
  const admindashboard = `/AdminDashboard/${adminid}`;
  const healthpackges = `/AdminDashboard/healthpackges`;
  const changepassword = `/AdminDashboard/${adminid}/ChangePasswordforadmin`;
  const Patient = `/AdminDashboard/${adminid}/patient`;
  const AdminTable = `/AdminDashboard/${adminid}/admintable`;
  
  const RemoveUser='/admin/remove-user';
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };


  const handleChangePassword = async (e) => {
    e.preventDefault(); // prevent the default form submission
  
    try {
      if (!formData.email || !formData.newPassword) {
        alert('Please fill in all fields.');
        return;
      }
  
      const response = await axios.put('http://localhost:8000/Admin/changePasswordforadmin', {
        email: formData.email,
        password: formData.newPassword,
      });
  
      alert(response.data.message);
      setSuccessMessage('Password changed successfully!');
      setErrorMessage('');
    } catch (error) {
      console.error('Error changing password:', error);
      alert('Failed to change password. Please try again!');
      setSuccessMessage('');
      setErrorMessage('Failed to change password');
    }
  };

  return (
    <div>
      <AppBar style={{ backgroundColor: '#0066ff' }}>
                <Toolbar>
                    <Button color="inherit" startIcon={<ManageAccounts />}  style={{ flexGrow: 1,fontSize: '18px',  marginRight: 950 }}>
                        Change your password
                    </Button>
                    <Button
                      color= "inherit"
                      style={{ marginLeft: 130 }}
                      startIcon={<AddCircleOutline />}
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

            <Grid item xs={3}>
                  <Paper style={{ backgroundColor: '#f7fcfe' , color: 'black', marginTop: '70px', marginLeft: '100px'}}>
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

                  <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={RemoveUser}>
                    <ListItemButton>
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
                <Container maxWidth="sm" style={{ marginTop: 150, marginLeft: 170, backgroundColor: '#f7fcfe', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)' }}>       
                  <form onSubmit={handleChangePassword}>
                    <Grid container spacing={3} direction="column">
                    <Grid item>
                        <label htmlFor="Email" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif'  }}>Email</label>
                        <br>
                        </br>
                        <TextField label="Enter your Email" name="email" type="text" required onChange={handleChange} fullWidth />                      </Grid>
                      <Grid item>
                        <label htmlFor="password" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif'  }}>New Password</label>
                        <br>
                        </br>
                        <TextField label="Enter your new password" name="newPassword" type="password" required onChange={handleChange} fullWidth />
                      </Grid>
                      <Grid item>

                      <button 
                        type="submit" 
                        disabled={loading} 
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
                        {loading ? 'Changing' : 'Change Password'}
                    </button>
                      </Grid>
                    </Grid>

                    </form>
                  <div>
                    {successMessage && <p style={{ color: 'blue', fontSize: '18px', marginTop: '20px' }}>Password changed successfully!</p>}
                    {errorMessage && <p style={{ color: 'blue', fontSize: '18px', marginTop: '20px' }}>{errorMessage}</p>}
                  </div>
                </Container>
              </Grid>
            </Grid>
      
    </div>
  );
}

export default ChangePasswordforadmin;
