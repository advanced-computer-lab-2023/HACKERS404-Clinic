import React, { useState } from 'react';
import axios from 'axios';
import { AppBar, Typography, Button, Toolbar, Container, MenuItem, Select, FormControl, Paper, Grid, ListItemButton, List, ListItem, ListItemText } from '@mui/material';
import { useParams, Link as RouterLink } from 'react-router-dom';
import { ExitToApp } from '@mui/icons-material';

function LinkPatient() {
    const [email, setEmail] = useState('');
    const [mobilePhone, setMobilePhone] = useState('');
    const [relation, setRelation] = useState('');
    const [nationalID, setNationalID] = useState('');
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

    const handleLink = async (event) => {
        const form = {
            email: email,
            mobilePhone: mobilePhone,
            relation: relation,
            nationalID: nationalID
        };
        await axios.post(`http://localhost:8000/linkPatient/${patientID}`, form)
            .then(res => { })
            .catch(error => console.error(error));
    };


    return (
        <div>
            <AppBar>
                <Toolbar>
                    <Typography variant="h6" style={{ flexGrow: 1 }}>
                        Link Patient
                    </Typography>
                    <Button
                        color="inherit"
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
                                <ListItemButton style={{ backgroundColor: '#56cdf1' }}>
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
                        <form onSubmit={handleLink}>
                            <label htmlFor="email">Email:&nbsp;</label>
                            <input
                                type="email"
                                id="email"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <br /><br />
                            <label htmlFor="mobilephone">Mobile Phone:&nbsp;</label>
                            <input
                                type="text"
                                id="mobilePhone"
                                placeholder="Mobile Phone"
                                value={mobilePhone}
                                onChange={(e) => setMobilePhone(e.target.value)}
                            />
                            <br /><br />
                            <label htmlFor="relation">Relation:&nbsp;</label>
                            <FormControl required>
                                <Select labelId="relation" name="relation" displayEmpty value={relation} onChange={(e) => setRelation(e.target.value)}>
                                    <MenuItem value="Son">Son</MenuItem>
                                    <MenuItem value="Daughter">Daughter</MenuItem>
                                    <MenuItem value="Husband">Husband</MenuItem>
                                    <MenuItem value="Wife">Wife</MenuItem>
                                </Select>
                            </FormControl>
                            <br /><br />
                            <label htmlFor="nationalID">NationalID:&nbsp;</label>
                            <input
                                type="text"
                                id="nationalID"
                                placeholder="National ID"
                                value={nationalID}
                                onChange={(e) => setNationalID(e.target.value)}
                            />
                            <br /><br />
                            <Button color='primary' variant='contained' type='submit'>
                                Link Patients
                            </Button>
                        </form>
                    </Container>
                </Grid>
            </Grid>
        </div>
    );
}

export default LinkPatient;
