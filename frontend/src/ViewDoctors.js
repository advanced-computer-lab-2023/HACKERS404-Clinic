
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, TableHead, TableBody, TableRow, TableCell, Button, TextField, AppBar, Toolbar, Paper, Grid, ListItemButton, List, ListItem, ListItemText, Container } from '@mui/material';
import { Link as RouterLink, useParams } from 'react-router-dom';
import { AddCircleOutline, ExitToApp, LocalHospital } from '@mui/icons-material';

function ViewDoctors() {
    const [doctorData, setDoctorData] = useState([]);
    const [nameFilter, setNameFilter] = useState('');
    const [specialtyFilter, setSpecialtyFilter] = useState('');
    const [dateFilter, setDateFilter] = useState('');
    const [timeFilter, setTimeFilter] = useState('');
    const { patientID } = useParams();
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
    const uploadRemoveDocuments = `/patient-dashboard/${patientID}/editInfo`;

    useEffect(() => {
        axios
            .get(`http://localhost:8000/patient/viewDoctorSpecialtySessionPrice/${patientID}`)
            .then((response) => {
                setDoctorData(response.data);
            })
            .catch((error) => {
                console.error('Error fetching doctor data:', error);
            });
    }, []);

    const handleNameFilterChange = (event) => {
        setNameFilter(event.target.value);
    };

    const handleSpecialtyFilterChange = (event) => {
        setSpecialtyFilter(event.target.value);
    };

    const handleDateFilterChange = (event) => {
        setDateFilter(event.target.value);
    };

    const handleTimeFilterChange = (event) => {
        setTimeFilter(event.target.value);
    };

    const filteredDoctorData = doctorData.filter((doctor) => {
        if (nameFilter && !doctor.name.includes(nameFilter)) {
            return false;
        }
        if (specialtyFilter && !doctor.specialty.includes(specialtyFilter)) {
            return false;
        }

        if (dateFilter && !doctor.availability[dateFilter]) {
            return false;
        }

        if (timeFilter && (!doctor.availability[dateFilter] || !doctor.availability[dateFilter].includes(timeFilter))) {
            return false;
        }

        return true;
    });

    return (
        <div style={{ overflowX: 'auto' }}>
            <AppBar style={{ backgroundColor: '#0066ff' }}>
                <Toolbar>
                    <Button
                        color="inherit"
                        style={{ fontSize: '18px', marginRight: 900 }}
                        startIcon={<LocalHospital />}

                    >
                        View Doctors
                    </Button>
                    <Button
                        color="inherit"
                        startIcon={<ExitToApp />}
                        style={{ marginLeft: 300 }}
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
                                <ListItemButton style={{ backgroundColor: '#56cdf1' }}>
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
                            <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={uploadRemoveDocuments}>
                                <ListItemButton>
                                    <ListItemText primary="Upload/Remove Documents" />
                                </ListItemButton>
                            </ListItem>
                        </List>
                    </Paper>
                </Grid>
                <Grid item xs={8.5}>
                    <Container style={{ marginTop: '110px', backgroundColor: '#f7fcfe', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)', overflowX: 'auto', maxWidth: '100%' }}>
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
                            <TextField
                                label="Name"
                                variant="outlined"
                                size="small"
                                value={nameFilter}
                                onChange={handleNameFilterChange}
                                style={{ marginRight: '16px' }}
                            />
                            <TextField
                                label="Specialty"
                                variant="outlined"
                                size="small"
                                value={specialtyFilter}
                                onChange={handleSpecialtyFilterChange}
                                style={{ marginRight: '16px' }}
                            />
                            <TextField
                                label="Date"
                                variant="outlined"
                                size="small"
                                type="date"
                                value={dateFilter}
                                onChange={handleDateFilterChange}
                                style={{ marginRight: '16px' }}
                            />
                            <TextField
                                label="Time"
                                variant="outlined"
                                size="small"
                                type="time"
                                value={timeFilter}
                                onChange={handleTimeFilterChange}
                            />
                            <Button>
                                Clear Filters
                            </Button>
                        </div>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell>
                                        <b>Name</b>
                                    </TableCell>
                                    <TableCell>
                                        <b>Specialty</b>
                                    </TableCell>
                                    <TableCell>
                                        <b>Session Price EGP</b>
                                    </TableCell>
                                    <TableCell>
                                        <b>Select</b>
                                    </TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {filteredDoctorData.map((doctor) => (
                                    <TableRow key={doctor.doctorID}>
                                        <TableCell>{doctor.name}</TableCell>
                                        <TableCell>{doctor.specialty}</TableCell>
                                        <TableCell>{doctor.sessionPrice}</TableCell>
                                        <TableCell>
                                            <button color="primary" startIcon={<AddCircleOutline />} component={RouterLink} onClick={(e) => window.location.href=`/patient-dashboard/${patientID}/selectDoctor/${doctor.doctorID}?sessionPrice=${doctor.sessionPrice}`} style={{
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
                                                Select Doctor
                                            </button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </Container>
                </Grid>
            </Grid>
        </div>

    );
}

export default ViewDoctors;

