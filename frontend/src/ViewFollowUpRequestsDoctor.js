import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import axios from 'axios';
import FollowUpRequestIcon from '@mui/icons-material/ForwardToInbox';

import { AppBar, Paper, Button, Toolbar, Container, Grid, TextField, CircularProgress, ListItemButton, Drawer, List, ListItem, ListItemText } from '@mui/material';
import { AddCircleOutline, Person, LocalHospital, PersonSearch, ManageAccounts, ExitToApp } from '@mui/icons-material';
import './Table.css';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';

function ViewFollowUpRequestsDoctor() {
    const { doctorID } = useParams();
    const [appointments, setAppointments] = useState([]);
    const [error, setError] = useState(null);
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


    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const response = await axios.get(`http://localhost:8000/doctor/viewAppointments/${doctorID}`);
                const followUpAppointments = response.data.filter(appointment => appointment.type === 'Follow Up');
                setAppointments(followUpAppointments);
            } catch (error) {
                setError('Error fetching appointments');
                console.error('Error fetching appointments:', error);
            }
        };

        fetchAppointments();
    }, []);

    const handleAccept = async (id) => {
        try {
            await axios.put(`http://localhost:8000/doctor/acceptFollowUp/${id}`);
            window.location.reload();
        } catch (error) {
            console.error('Error accepting follow-up:', error);
        }
    };

    const handleReject = async (id) => {
        try {
            await axios.put(`http://localhost:8000/doctor/revokeFollowUp/${id}`);
            window.location.reload();
        } catch (error) {
            console.error('Error rejecting follow-up:', error);
        }
    };

    return (
        <div>
            <AppBar style={{ backgroundColor: '#0066ff' }}>
                <Toolbar>
                    <Button
                        color="inherit"
                        startIcon={<FollowUpRequestIcon />}
                        style={{ fontSize: '18px'}}
                    >
                        Follow Up Requests
                    </Button>


                    <Button
                      color= "inherit"
                     
                      style={{ marginLeft: 980 }}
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
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={UpdateDoctorInfo}>
                        <ListItemButton style={{padding: '5px 10px'}}>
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
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }}component={RouterLink} to={pathToViewAppointments}>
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

                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} >
                      <ListItemButton style={{backgroundColor: '#56cdf1',padding: '5px 10px'}}>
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
                <Grid item xs={8.5}>
                    <Container style={{ marginTop: '100px', backgroundColor: '#f7fcfe', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)' }}>
                        <table style={{ width: '100%' }}>
                            <thead>
                                <tr>
                                    <th>Patient Name</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                    <th>Type</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {appointments.map((appointment, index) => (
                                    <tr key={appointment._id} style={{ color: '#4d8aff', backgroundColor: index % 2 === 0 ? '#f7faff' : '#e6efff' }}>
                                        <td>{appointment.patientName}</td>
                                        <td>{appointment.date}</td>
                                        <td>{appointment.status}</td>
                                        <td>{appointment.type}</td>
                                        <td>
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
                                        onClick={() => handleAccept(appointment._id)}
                                    >
                                        Accept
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
                                        onClick={() => handleReject(appointment._id)}
                                    >
                                        Reject
                                    </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </Container>
                </Grid>
            </Grid>
            {error && <p style={{ color: 'red', fontSize: '18px' }}>{error}</p>}
        </div>
    );
};

export default ViewFollowUpRequestsDoctor;