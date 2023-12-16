import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom'; // Correctly import useParams
import { Link as RouterLink } from 'react-router-dom';
import ExitToApp from '@mui/icons-material/ExitToApp';
import { AppBar, Toolbar, Button, Container, Grid, Paper, List, ListItem, ListItemButton, ListItemText, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Box, Typography } from '@mui/material';
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';



function DoctorRegistrationsADMIN() {
    const { adminid } = useParams();
    const [doctors, setDoctors] = useState([]);
    const [doctorMarkup, setDoctorMarkup] = useState('');
 
    const admindashboard = `/AdminDashboard/${adminid}`;
    const healthpackges = `/AdminDashboard/healthpackges`;
    const changepassword = `/AdminDashboard/${adminid}/ChangePasswordforadmin`;
    const Adminstrator = `/AdminDashboard/${adminid}/adminstrator`;
    const Patient = `/AdminDashboard/${adminid}/patient`;
    const DoctorRegistration= '/admin/doctor-registrations';
    const Doctor='/admin/doctors';
    const RemoveUser='/admin/remove-user';
    const AdminTable = `/AdminDashboard/${adminid}/admintable`;
    useEffect(() => {
        const fetchUnapprovedDoctors = async () => {
            try {
                const response = await axios.get('http://localhost:8000/api/adminstrator/unapproved-doctors');
                setDoctors(response.data);
            } catch (error) {
                console.error('Error fetching unapproved doctors:', error);
            }
        };
        fetchUnapprovedDoctors();
    }, []);

    const handleApprove = async (id) => {
        try {
            await axios.put(`http://localhost:8000/api/adminstrator/approve-doctor/${id}`, { markup: doctorMarkup });
            setDoctors(doctors.filter(doctor => doctor._id !== id));
            setDoctorMarkup('');
        } catch (error) {
            console.error('Error approving doctor:', error);
        }
    };

    const handleReject = async (id) => {
        try {
            await axios.put(`http://localhost:8000/api/adminstrator/reject-doctor/${id}`);
            setDoctors(doctors.filter(doctor => doctor._id !== id));
        } catch (error) {
            console.error('Error rejecting doctor:', error);
        }
    };

    return (
      <div>
          <AppBar style={{ backgroundColor: '#0066ff' }}>
              <Toolbar>
                  <Button
                      color="inherit"
                      style={{ fontSize: '18px' }}
                      startIcon={<AssignmentIndIcon />}
                  >
                      Doctor Registrations
                  </Button>

                  <Button
                      color="inherit"
                      style={{ marginLeft: 980 }}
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
              <Grid item xs={3}>
                  <Paper style={{ backgroundColor: '#f7fcfe', color: 'black', marginTop: '100px', marginLeft: '10px' }}>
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
                            <ListItemButton> 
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
                                <ListItemButton style={{backgroundColor: '#56cdf1'}}>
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
              <Grid item xs={8.5}>
    <Container style={{ marginTop: '100px', backgroundColor: '#f7fcfe', padding: '2em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)' }}>
        <table style={{ width: '100%' }}>
            <thead>
            <tr>
                <th>Doctor Name</th>
                <th>Email</th>
                <th>Specialty</th> 
                <th>Affiliation</th> 
                <th>Status</th>
                <th>Action</th>
            </tr>
            </thead>
            <tbody>
                {doctors.map((doctor, index) => (
                    <tr key={doctor._id} style={{ color: '#4d8aff', backgroundColor: index % 2 === 0 ? '#f7faff' : '#e6efff' }}>
                        <td>{doctor.name}</td>
                        <td>{doctor.email}</td>
                        <td>{doctor.specialty}</td> 
                        <td>{doctor.affiliation}</td> 
                        <td>{doctor.status}</td>
                        <td>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <button
                                    type="submit"
                                    style={{
                                        cursor: 'pointer',
                                        transition: 'background-color 0.3s ease',
                                        alignContent: 'center',
                                        backgroundColor: '#1976D2', // Blue color
                                        color: 'white',
                                        borderRadius: '4px',
                                        padding: '10px 30px', // Adjust the padding to change the height and width of the button
                                        marginRight: '5px' // Add some margin to the right
                                    }}
                                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#2196F3'} // Lighter blue on hover
                                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#1976D2'}
                                    onClick={() => handleApprove(doctor._id)}
                                >
                                    Approve
                                </button>

                                <button
                                    type="submit"
                                    style={{
                                        cursor: 'pointer',
                                        transition: 'background-color 0.3s ease',
                                        alignContent: 'center',
                                        backgroundColor: '#f44336', // Red color
                                        color: 'white',
                                        borderRadius: '4px',
                                        padding: '10px 30px' // Adjust the padding to change the height and width of the button
                                    }}
                                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'lightblue'}
                                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#f44336'}
                                    onClick={() => handleReject(doctor._id)}
                                >
                                    Reject
                                </button>
                            </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </Container>
</Grid>
</Grid>
</div>
);
}


export default DoctorRegistrationsADMIN;

