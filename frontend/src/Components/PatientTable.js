import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import axios from 'axios';
import { AppBar, Paper, Button, Toolbar, Container, Grid, TextField,CircularProgress, ListItemButton , Drawer, List, ListItem, ListItemText } from '@mui/material';

import { AddCircleOutline, Person, LocalHospital,PersonSearch,ExitToApp ,AddShoppingCart } from '@mui/icons-material';
import '../Table.css';


const Patienttable = () => {
  const { adminid } = useParams();
  const AdminDashboard = `/AdminDashboard/${adminid}`;
  const admindashboard = `/AdminDashboard/${adminid}`;
  const healthpackges = `/AdminDashboard/healthpackges`;
  const changepassword = `/AdminDashboard/${adminid}/ChangePasswordforadmin`;
  const Adminstrator = `/AdminDashboard/${adminid}/adminstrator`;
  const AdminTable = `/AdminDashboard/${adminid}/admintable`;
  const DoctorRegistration= '/admin/doctor-registrations';
  const Doctor='/admin/doctors';
  
  const RemoveUser='/admin/remove-user';
  const Patient = `/AdminDashboard/${adminid}/patient`;
    
  const [patients, setPatients] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/adminstrator/patients');
        setPatients(response.data);
      } catch (err) {
        setError('Error fetching Patient data');
        console.error(err);
      }
    };

    fetchPatients();
  }, []);

  
  useEffect(() => {
    // Disable scrolling when the component mounts
    document.body.style.overflow = 'hidden';
  
    // Re-enable scrolling when the component is unmounted
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);
  const handleDeletePatient = async (patientId) => {
    try {
      await axios.delete(`http://localhost:8000/adminstrator/removePatient/${patientId}`);
      setPatients(patients.filter((patient) => patient._id !== patientId));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div
   
  >
    <AppBar style={{ backgroundColor: '#0066ff' }}>
      <Toolbar>
        <Button
          color="inherit"
          startIcon={<PersonSearch />}
          style={{ fontSize: '18px', marginRight: 900 }}
        >
        Patient Information
        </Button>

        <Button
          color= "inherit"
          style={{ marginLeft: 250 }}
          startIcon={<ExitToApp />}
          component={RouterLink}
          to={AdminDashboard}
          onMouseOver={(e) => e.currentTarget.style.color = 'white'}
          onMouseOut={(e) => e.currentTarget.style.color = ''}
        >
          Back
        </Button>
      </Toolbar>
    </AppBar>

    <Grid container spacing={3}>
    <Grid item xs={1.5}>
                  <Paper style={{ backgroundColor: '#f7fcfe' , color: 'black', marginTop: '100px', marginLeft: '10px'}}>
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
                      

                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }}component={RouterLink} to={Adminstrator}>
                        <ListItemButton > 
                          <ListItemText primary="Adminstrator" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }}component={RouterLink} to={Patient} >
                        <ListItemButton style={{backgroundColor: '#56cdf1'}}>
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

              <Grid item xs={10.5}>
              <Container  style={{ maxWidth: '2000px' ,marginTop: 100, marginRight: 30, backgroundColor: '#f7fcfe', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)' }}>       

                    <table style={{  marginRight: 10}}>
                      <thead>
                        <tr>
                          <th>Username</th>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Date Of Birth</th>
                          <th>Gender</th>
                          <th>MobileNumber</th>
                          <th>Emergency Contact Full Name</th>
                          <th>Emergency Contact Mobile Number</th>
                          <th>Emergency Contact Relation</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {patients.map((patient, index) => (
                          <tr key={patient._id}   style={{color:'#4d8aff' , backgroundColor: index % 2 === 0 ? '#f7faff' : '#e6efff' }}> 
                            <td>{patient.username}</td>
                            <td>{patient.name}</td>
                            <td>{patient.email}</td>
                            <td>{patient.dateOfBirth}</td>
                            <td>{patient.gender}</td>
                            <td>{patient.mobileNumber}</td>
                            <td>{patient.emergencyContactFullName}</td>
                            <td>{patient.emergencyContactMobileNumber}</td>
                            <td>{patient.emergencyContactRelation}</td>
                            <td>
                            <button 
                                      type="submit" 
                                      style={{  cursor: 'pointer',
                                      transition: 'background-color 0.3s ease', backgroundColor: '#f44336', color: 'white', borderRadius: '4px',     padding: '10px 20px' }} 
                                    
                                      onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'lightblue'}
                                      onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#f44336'}
                                      onClick={() => handleDeletePatient(patient._id)}

                                  >
                                      Delete
                                  </button>              </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    </Container>
              </Grid>
              </Grid>
              {error && <p style={{ color: 'blue', fontSize: '18px', marginTop: '20px' }}>{error}</p>}

    </div>
    
  );
};

export default Patienttable;
