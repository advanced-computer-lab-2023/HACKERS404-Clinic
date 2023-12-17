import React, { useState, useEffect } from "react";
import axios from "axios";
import { AddCircleOutline } from '@mui/icons-material';
import { useParams, Link as RouterLink } from "react-router-dom";
import { AppBar, Toolbar, Button, Grid, Container, ListItem, ListItemButton, ListItemText, Paper, List, Table, TableHead, TableBody, TableRow, TableCell } from '@mui/material';
import MedicationIcon from '@mui/icons-material/Medication';

import { TextField } from '@mui/material';
import { MenuItem } from '@mui/material';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
const Prescriptions = () => {
    const [prescriptions, setPrescriptions] = useState([]);
    const [searchDate, setSearchDate] = useState("");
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
        // Fetch the list of prescriptions from the backend API.
        axios.get(`http://localhost:8000/patient/viewPrescriptions/${patientID}`).then(response => {
            setPrescriptions(response.data);
        }).catch(error => {
            console.error("error fetching data:", error)
        });
    }, [patientID]);


    const handleSearch = (event) => {
        setSearchDate(event.target.value);
    }

    return (
        <div>
            <AppBar style={{ backgroundColor: '#0066ff' }}>
                <Toolbar>
                    <Button color="inherit" startIcon={<MedicationIcon />} style={{ flexGrow: 1, fontSize: '18px', marginRight: 950 }}>
                        View Prescription
                    </Button>

                    <Button
                        color="inherit"
                        style={{ marginLeft: 210 }}
                        startIcon={<ExitToAppIcon />}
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
                                <ListItemButton>
                                    <ListItemText primary="View Doctors" />
                                </ListItemButton>
                            </ListItem>
                            <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={viewPrescriptions}>
                                <ListItemButton style={{ backgroundColor: '#56cdf1' }}>
                                    <ListItemText primary="View Perscription" />
                                </ListItemButton>
                            </ListItem>
                            <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={viewAppointments}>
                                <ListItemButton >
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
                    <Container style={{ marginTop: '100px', backgroundColor: '#f7fcfe', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)', overflowX: 'auto', maxWidth: '100%' }}>
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>

                        </div>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell>
                                        <b>Patient Name</b>
                                    </TableCell>
                                    <TableCell>
                                        <b>Doctor Name</b>
                                    </TableCell>
                                    <TableCell>
                                        <b>Issue Date</b>
                                    </TableCell>
                                    <TableCell>
                                        <b>Diagnosis</b>
                                    </TableCell>
                                    <TableCell>
                                        <b>Medication</b>
                                    </TableCell>
                                    <TableCell>
                                        <b>Filled</b>
                                    </TableCell>

                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {prescriptions.map((prescription) => (
                                    <TableRow key={prescription._id}>
                                        <TableCell>{prescription.patientName}</TableCell>
                                        <TableCell>{prescription.doctorName}</TableCell>
                                        <TableCell>{prescription.date}</TableCell>
                                        <TableCell>{prescription.diagnosis}</TableCell>
                                        <TableCell>
                                            {prescription.medication.map((medication, index) => (
                                                <div key={index}>
                                                    <div>Medicine: {medication.medicine}</div>
                                                    <div>Dosage: {medication.dosage}</div>
                                                </div>
                                            ))}
                                        </TableCell>
                                        <TableCell>{prescription.filled ? "Yes" : "No"}</TableCell>
                                        <TableCell>
                                            <Button
                                                color="primary"
                                                startIcon={<AddCircleOutline />}
                                                component={RouterLink}
                                                to={`/patient-dashboard/${patientID}/selectPrescription/${prescription._id}`}
                                            >
                                                Select Prescription
                                            </Button>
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
};
export default Prescriptions;