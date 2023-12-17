import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, TableHead, TableBody, TableRow, TableCell, Button, AppBar, Toolbar, Paper, Grid, ListItemButton, List, ListItem, ListItemText, Container } from '@mui/material';
import { useParams, Link as RouterLink, useSearchParams } from 'react-router-dom';
import { ExitToApp } from '@mui/icons-material';

function DoctorDetails() {
    const [doctors, setDoctors] = useState([]);
    const { doctorID, patientID } = useParams();
    const [searchParams] = useSearchParams();
    const sessionPrice = searchParams.get('sessionPrice');
    const [hasAppointments, setHasAppointments] = useState(false);
    const patientDashboard = `/patient-dashboard/${patientID}`;
    const addFamilyMember = `/patient-dashboard/${patientID}/addFamilyMember`;
    const viewDoctors = `/patient-dashboard/${patientID}/viewDoctors`;
    const viewPrescriptions = `/patient-dashboard/${patientID}/viewPrescriptions`;
    const viewAppointments = `/patient-dashboard/${patientID}/viewAppointments`;
    const linkPatient = `/patient-dashboard/${patientID}/linkPatient`;
    const viewHealthRecords = `/patient-dashboard/${patientID}/viewHealthRecords`;
    const changePassword = `/patient-dashboard/${patientID}/ChangePatientPassword`;
    const viewPackagesAndSubscriptions = `/packages-and-subscriptions/${patientID}`;
    const viewFamilyMembers = `/patient-dashboard/${patientID}/viewFamilyMembers`;

    useEffect(() => {
        axios.get(`http://localhost:8000/patient/selectDoctor/${doctorID}`)
            .then((response) => {
                setDoctors(response.data);
            })
            .catch(error => {
                console.error('Error fetching selected doctor:', error);
            });
        axios.get(`http://localhost:8000/patient/${patientID}/hasAppointmentWithDoctor/${doctorID}`)
            .then((response) => {
                setHasAppointments(response.data.found);
            })
            .catch(error => console.error(error));
    }, []);

    return (
        <div>
            <AppBar style={{ backgroundColor: '#0066ff' }}>
                <Toolbar>
                    <Button
                        color="inherit"
                        style={{ fontSize: '18px', marginRight: 900 }}
                    >
                        Select Doctor
                    </Button>
                    <Button
                        color="inherit"
                        startIcon={<ExitToApp />}
                        component={RouterLink}
                        to={viewDoctors}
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
                            <ListItem style={{ color: 'white', fontFamily: 'Arial, sans-serif' }} >
                                <ListItemButton style={{ backgroundColor: '#000000' }}>
                                    <ListItemText primary="Navigate" />
                                </ListItemButton>
                            </ListItem>
                            <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={patientDashboard}>
                                <ListItemButton>
                                    <ListItemText primary="Dashboard" />
                                </ListItemButton>
                            </ListItem>
                            <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={addFamilyMember}>
                                <ListItemButton>
                                    <ListItemText primary="Add Family Member" />
                                </ListItemButton>
                            </ListItem>
                            <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={viewFamilyMembers}>
                                <ListItemButton>
                                    <ListItemText primary="View Family Members" />
                                </ListItemButton>
                            </ListItem>
                            <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={viewDoctors}>
                                <ListItemButton>
                                    <ListItemText primary="View Doctors" />
                                </ListItemButton>
                            </ListItem>
                            <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={viewPrescriptions}>
                                <ListItemButton>
                                    <ListItemText primary="View Perscription" />
                                </ListItemButton>
                            </ListItem>
                            <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={viewAppointments}>
                                <ListItemButton>
                                    <ListItemText primary="View Appointments" />
                                </ListItemButton>
                            </ListItem>
                            <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={linkPatient}>
                                <ListItemButton>
                                    <ListItemText primary="Link Patient" />
                                </ListItemButton>
                            </ListItem>

                            <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={viewHealthRecords}>
                                <ListItemButton>
                                    <ListItemText primary="View Health Records" />
                                </ListItemButton>
                            </ListItem>

                            <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={changePassword}>
                                <ListItemButton>
                                    <ListItemText primary="Change Password" />
                                </ListItemButton>
                            </ListItem>
                            <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={viewPackagesAndSubscriptions}>
                                <ListItemButton>
                                    <ListItemText primary="View Packages and Subscription" />
                                </ListItemButton>
                            </ListItem>
                        </List>
                    </Paper>
                </Grid>
                <Grid item xs={8.5}>
                    <Container style={{ marginTop: '110px', backgroundColor: '#f7fcfe', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)', overflowX: 'auto', maxWidth: '100%' }}>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell>
                                        <b>Name</b>
                                    </TableCell>
                                    <TableCell>
                                        <b>Email</b>
                                    </TableCell>
                                    <TableCell>
                                        <b>Date Of Birth</b>
                                    </TableCell>
                                    <TableCell>
                                        <b>Hourly Rate</b>
                                    </TableCell>
                                    <TableCell>
                                        <b>Specialty</b>
                                    </TableCell>
                                    <TableCell>
                                        <b>Affiliation</b>
                                    </TableCell>
                                    <TableCell>
                                        <b>Educational Background</b>
                                    </TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {doctors.map((doctor) => (
                                    <TableRow key={doctor._id}>
                                        <TableCell>{doctor.name}</TableCell>
                                        <TableCell>{doctor.email}</TableCell>
                                        <TableCell>{doctor.dateOfBirth}</TableCell>
                                        <TableCell>{doctor.hourlyRate}</TableCell>
                                        <TableCell>{doctor.specialty}</TableCell>
                                        <TableCell>{doctor.affiliation}</TableCell>
                                        <TableCell>{doctor.educationBackground}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                        <br /><br />
                        {(doctors[0]?.availableSlots && doctors[0]?.availableSlots.length != 0) ? (
                            <Table>
                                <TableHead>
                                    <TableRow>
                                        <TableCell>
                                            <b>Available Slots</b>
                                        </TableCell>
                                        <TableCell colSpan={2} align="center">
                                            <b>Actions</b>
                                        </TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {
                                        doctors[0].availableSlots.map((date) => (
                                            <TableRow key={date}>
                                                <TableCell>
                                                    {date}
                                                </TableCell>
                                                <TableCell>
                                                    <button color='primary' variant='contained' component={RouterLink} onClick={(e) => window.location.href=`/patient-dashboard/${patientID}/selectDoctor/${doctorID}/bookSelfAppointment?location=${doctors[0].affiliation}&&sessionPrice=${sessionPrice}&&date=${date}`} style={{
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

                                                    }}>
                                                        Book For Myself
                                                    </button>
                                                </TableCell>
                                                <TableCell>
                                                    <button color='primary' variant='contained' component={RouterLink} onClick={(e) => window.location.href = `/patient-dashboard/${patientID}/selectDoctor/${doctorID}/bookFamilyAppointment?location=${doctors[0].affiliation}&&sessionPrice=${sessionPrice}&&date=${date}`} style={{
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

                                                    }}>
                                                        Book For A Family Member
                                                    </button>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    }
                                </TableBody>
                            </Table>
                        ) : (<p>No Available Time Slots</p>)}
                        <br />
                        {(hasAppointments) ? (
                            <button color='primary' variant='contained' onClick={e => window.location.href = `/patient-dashboard/${patientID}/selectDoctor/${doctorID}/chatWithDoctor?sessionPrice=${sessionPrice}&&doctorName=${doctors[0].name}`} style={{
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

                            }}>
                                Chat With Doctor
                            </button>
                        ) : (<p></p>)}
                    </Container>
                </Grid>
            </Grid>
        </div>
    );
}

export default DoctorDetails;
