import React, { useState, useEffect} from 'react';
import axios from 'axios';
import { AppBar, Paper, Button, Toolbar, Container, Grid, TextField,CircularProgress, ListItemButton , Drawer, List, ListItem, ListItemText } from '@mui/material';
import { AddCircleOutline, LocalPharmacy, Person,  LocalHospital,ManageAccounts,ExitToApp } from '@mui/icons-material';
import { Link as RouterLink, useParams } from 'react-router-dom';

function UpdateDoctorInfoComponent() {
  const [email, setEmail] = useState('');
  const [hourlyRate, setHourlyRate] = useState('');
  const [affiliation, setAffiliation] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const { doctorID } = useParams();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email:'',hourlyrate: '',affiliation:''
  }); 
  const DoctorDashboard = `/doctor-dashboard/${doctorID}`;
  const UpdateDoctorInfo = `/doctor-dashboard/${doctorID}/UpdateDoctorInfo`;
  const Doctor_Patient_Lists = `/doctor-dashboard/${doctorID}/Doctor_Patient_Lists`;
  const SearchPatientsbyname = `/doctor-dashboard/${doctorID}/SearchPatientsbyname`;
  const FilterAppointments = `/doctor-dashboard/${doctorID}/FilterAppointments`;
  const pathToViewAppointments = `/doctor-dashboard/${doctorID}/viewAppointments`;
  const ChangeDoctorPassword = `/doctor-dashboard/${doctorID}/ChangeDoctorPasswordForm`;
  const AddAvailableAppointments = `/doctor-dashboard/${doctorID}/AddAvailableAppointments`;
  const VideoCall = `/doctor-dashboard/${doctorID}/video`;
  const ViewFollowUpRequests = `/doctor/${doctorID}/follow-up-requests`;
  const pathToViewPrescriptionsForDoctor = `/doctor-dashboard/${doctorID}/viewDoctorPrescriptions`;


  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Function to handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
  
    try {
      // Check if at least one field is filled
      if (!(formData.email || formData.hourlyrate || formData.affiliation)) {
        setErrorMessage('Please fill in at least one field.');
        setSuccessMessage('');
        return;
      }
  
      const response = await axios.put(`http://localhost:8000/updateUser/${doctorID}`, {
        email: formData.email,
        hourlyRate: formData.hourlyrate,
        affiliation: formData.affiliation,
      });
      
      console.log('Updated user:', response.data);
      // Display a success message
      setSuccessMessage('User updated successfully');
      setErrorMessage('');
      if (!(formData.email || formData.hourlyrate || formData.affiliation)) {
        setErrorMessage('Please fill in at least one field.');
        setSuccessMessage('');
        return;
      }
    } catch (error) {
      console.error('Error updating user:', error);
      // Display an error message
      setSuccessMessage('');
      setErrorMessage('Failed to update user');
    }
  };

  return (
    <div>
      <AppBar style={{ backgroundColor: '#0066ff' }}>
                <Toolbar>
                    <Button color="inherit" startIcon={<ManageAccounts />}  style={{ flexGrow: 1,fontSize: '18px',  marginRight: 1110 }}>
                        Update Info
                    </Button>
                    <Button
                      color= "inherit"
                      style={{ marginLeft: 130 }}
                      startIcon={<ExitToApp />}
                      component={RouterLink}
                      to={DoctorDashboard}
                      onMouseOver={(e) => e.currentTarget.style.color = 'white'}
                      onMouseOut={(e) => e.currentTarget.style.color = ''}
                    >
                      Back
                    </Button>
                </Toolbar>
            </AppBar>
            <Grid container spacing={12}>

            <Grid item xs={3}>
            <Paper style={{ backgroundColor: '#f7fcfe' , color: 'black', marginTop: '100px', marginLeft: '10px'}}>
                    <List> 
                    <ListItem style={{color: 'white',fontFamily: 'Arial, sans-serif' }} >
                       <ListItemButton  style={{backgroundColor: '#000000', padding: '5px 10px'}}>
                          <ListItemText primary="Navigate" />
                        </ListItemButton>              
                      </ListItem>   
                      <ListItem style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={DoctorDashboard}>
                        <ListItemButton style={{padding: '5px 10px'}}>
                          <ListItemText primary="Dashboard" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} >
                        <ListItemButton style={{backgroundColor: '#56cdf1',padding: '5px 10px'}}>
                          <ListItemText primary="Update Info" />
                        </ListItemButton>
                      </ListItem>

                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={Doctor_Patient_Lists}>
                        <ListItemButton style={{padding: '5px 10px'}}>
                          <ListItemText primary="View My Patients" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={FilterAppointments}>
                        <ListItemButton style={{padding: '5px 10px'}}>
                          <ListItemText primary="Filter Appointment" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={pathToViewAppointments}>
                        <ListItemButton style={{padding: '5px 10px'}}>
                          <ListItemText primary="View Appointments" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem style={{color: 'black', fontFamily: 'Arial, sans-serif' }}  component={RouterLink} to={ChangeDoctorPassword}>
                        <ListItemButton style={{padding: '5px 10px'}}>
                          <ListItemText primary="Change Password" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem style={{color: 'black', fontFamily: 'Arial, sans-serif' }}  component={RouterLink} to={pathToViewPrescriptionsForDoctor}>
                        <ListItemButton style={{ padding: '5px 10px'}}>
                          <ListItemText primary="Prescriptions" />
                        </ListItemButton>
                      </ListItem>

                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={VideoCall}>
                        <ListItemButton style={{padding: '5px 10px'}}>
                          <ListItemText primary="Video Call" />
                        </ListItemButton>
                      </ListItem>

                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={ViewFollowUpRequests}>
                      <ListItemButton style={{padding: '5px 10px'}}>
                          <ListItemText primary="View Follow Up Requests" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={AddAvailableAppointments}>
                        <ListItemButton style={{padding: '5px 10px'}}>
                          <ListItemText primary="Add Available Appointments" />
                        </ListItemButton>
                      </ListItem>
                    </List>
                  </Paper>
                
              </Grid>

              <Grid item xs={6}>
                <Container maxWidth="sm" style={{ marginTop: 100, marginLeft: 170, backgroundColor: '#f7fcfe', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)' }}>       
                  <form onSubmit={handleSubmit}>
                    <Grid container spacing={3} direction="column">
                    
                      <Grid item>
                        <label htmlFor="password" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif'  }}>New Email</label>
                        <br>
                        </br>
                        <TextField label="Enter your new email" name="email" type="text"  onChange={handleChange} fullWidth />
                      </Grid>
                      <Grid item>
                        <label htmlFor="password" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif'  }}>New HourlyRate</label>
                        <br>
                        </br>
                        <TextField label="Enter your new hourlyrate" name="hourlyrate" type="text"  onChange={handleChange} fullWidth />
                      </Grid>
                      <Grid item>
                        <label htmlFor="password" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif'  }}>New Affiliation</label>
                        <br>
                        </br>
                        <TextField label="Enter your new affiliation" name="affiliation" type="text"  onChange={handleChange} fullWidth />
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
                        {loading ? 'Changing' : 'Update '}
                    </button>
                      </Grid>
                    </Grid>

                    </form>
                  <div>
                    {successMessage && <p style={{ color: 'blue', fontSize: '18px', marginTop: '20px' }}>Info changed successfully!</p>}
                    {errorMessage && <p style={{ color: 'blue', fontSize: '18px', marginTop: '20px' }}>{errorMessage}</p>}
                  </div>
                </Container>
              </Grid>
            </Grid>
      
    </div>
  );
}

export default UpdateDoctorInfoComponent;
