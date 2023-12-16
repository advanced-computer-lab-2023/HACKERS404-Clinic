import React, { useState, useEffect} from 'react';
import axios from 'axios';
import { AppBar, Paper, Button, Toolbar, Container, Grid, TextField,CircularProgress, ListItemButton , Drawer, List, ListItem, ListItemText } from '@mui/material';
import { AddCircleOutline, LocalPharmacy, Person,  LocalHospital,ManageAccounts, ExitToApp } from '@mui/icons-material';
import { Link as RouterLink, useParams } from 'react-router-dom';
import PasswordIcon from '@mui/icons-material/Password';

function ChangepatientPasswordForm() {
  const [formData, setFormData] = useState({
    newPassword: '',
  });  
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const {patientID} = useParams();


  const patientDashboard = `/patient-dashboard/${patientID}`;
  const pathToAddFamilyMember = `/patient-dashboard/${patientID}/addFamilyMember`;
  const pathToViewFamilyMembers = `/patient-dashboard/${patientID}/viewFamilyMembers`;
  const pathToViewDoctors = `/patient-dashboard/${patientID}/viewDoctors`;
  const pathToViewPrescriptions = `/patient-dashboard/${patientID}/viewPrescriptions`;
  const pathToViewAppointments = `/patient-dashboard/${patientID}/viewAppointments`;
  const pathToLinkPatient = `/patient-dashboard/${patientID}/linkPatient`;
  const PathToHealthRecords = `/patient-dashboard/${patientID}/ViewHealthRecords`;
  const PathToChangePatientPassword = `/patient-dashboard/${patientID}/ChangePatientPassword`;
  const VideoCall = `/patient-dashboard/${patientID}/video`;
  const Packandsub = `/packages-and-subscriptions/${patientID}`;

  const [loading, setLoading] = useState(false);
  
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

      const handlePasswordChange = async (e) => {
        e.preventDefault();
      
        try {
          const response = await axios.put(`http://localhost:8000/patient/changePasswordforpatient/${patientID}`, {
            password: formData.newPassword,
          });
      
          console.log('Updated Password:', response.data);
          // Display a success message
          setSuccessMessage('User Password updated successfully');
          setErrorMessage('');
        } catch (error) {
          console.error('Error updating Password:', error);
          // Display an error message
          setSuccessMessage('');
          setErrorMessage('Failed to update Password');
        }
      };

  return (
    <div>
       <AppBar style={{ backgroundColor: '#0066ff' }}>
                <Toolbar>
                    <Button color="inherit" startIcon={<PasswordIcon />}  style={{ flexGrow: 1,fontSize: '18px',  marginRight: 950 }}>
                        Change your password
                    </Button>
                    <Button
                      color= "inherit"
                      style={{ marginLeft: 130 }}
                      startIcon={<ExitToApp />}
                      component={RouterLink}
                      to={patientDashboard}
                      onMouseOver={(e) => e.currentTarget.style.color = 'white'}
                      onMouseOut={(e) => e.currentTarget.style.color = ''}
                    >
                      Back
                    </Button>
                </Toolbar>
            </AppBar>
            <Grid container spacing={12}>

            <Grid item xs={3}>
                  <Paper style={{ backgroundColor: '#f7fcfe' , color: 'black', marginTop: '80px', marginLeft: '100px'}}>
                    <List> 
                    <ListItem style={{color: 'white',fontFamily: 'Arial, sans-serif' }} >
                       <ListItemButton  style={{backgroundColor: '#000000'}}>
                          <ListItemText primary="Navigate" />
                        </ListItemButton>              
                      </ListItem>   
                      <ListItem style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={patientDashboard}>
                        <ListItemButton>
                          <ListItemText primary="Dashboard" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={pathToAddFamilyMember}>
                        <ListItemButton>
                          <ListItemText primary="Add Family Memeber" />
                        </ListItemButton>
                      </ListItem>

                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={pathToViewFamilyMembers}>
                        <ListItemButton>
                          <ListItemText primary="View Family Members" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={pathToViewDoctors}>
                        <ListItemButton>
                          <ListItemText primary="View Doctor" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={pathToViewAppointments}>
                        <ListItemButton>
                          <ListItemText primary="View Appointments" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={pathToAddFamilyMember}>
                        <ListItemButton>
                          <ListItemText primary="Add Family Memeber" />
                        </ListItemButton>
                      </ListItem>

                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={pathToViewPrescriptions}>
                        <ListItemButton>
                          <ListItemText primary="View Prescriptions" />
                        </ListItemButton>
                      </ListItem>

                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={PathToHealthRecords}>
                        <ListItemButton>
                          <ListItemText primary="View Health Records" />
                        </ListItemButton>
                      </ListItem>

                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={pathToLinkPatient}>
                        <ListItemButton>
                          <ListItemText primary="Link Patient" />
                        </ListItemButton>
                      </ListItem>

                      <ListItem style={{color: 'black', fontFamily: 'Arial, sans-serif' }}  component={RouterLink} to={PathToChangePatientPassword}>
                        <ListItemButton style={{backgroundColor: '#56cdf1'}}>
                          <ListItemText primary="Change Password" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={VideoCall}>
                        <ListItemButton>
                          <ListItemText primary="Video Call" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem style={{color: 'black', fontFamily: 'Arial, sans-serif' }}  component={RouterLink} to={Packandsub}>
                        <ListItemButton>
                          <ListItemText primary="Packages & Subscriptions" />
                        </ListItemButton>
                      </ListItem>
                    </List>
                  </Paper>
                
              </Grid>

              <Grid item xs={6}>
                <Container maxWidth="sm" style={{ marginTop: 150, marginLeft: 170, backgroundColor: '#f7fcfe', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)' }}>       
                  <form onSubmit={handlePasswordChange}>
                    <Grid container spacing={3} direction="column">
                    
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

export default ChangepatientPasswordForm;