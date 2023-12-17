import React, { useState } from 'react';
import axios from 'axios';
import { AppBar, Typography, Button, Toolbar, Container, MenuItem, Select, FormControl, Paper, Grid, ListItemButton, List, ListItem, ListItemText, TextField } from '@mui/material';
import { useParams, Link as RouterLink } from 'react-router-dom';
import { ExitToApp, AddLink } from '@mui/icons-material';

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
    const uploadRemoveDocuments = `/patient-dashboard/${patientID}/editInfo`;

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
            <AppBar  style={{ backgroundColor: '#0066ff' }}>
                <Toolbar>
                   
                    <Button
                        color="inherit"
                        startIcon={<AddLink />}
                        style={{ fontSize: '18px', marginRight: 1230 }}
                      

                    >
                        Link Patient
                    </Button>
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
                        <form onSubmit={handleLink}>
                            <Grid container spacing={3}>
                                <Grid item xs={6}>
                                    <label style={{ color: 'black', fontFamily: 'Arial, sans-serif', fontSize: '18px' }}>Email</label>
                                    <TextField label="Email" name="email" type="email" required onChange={e => setEmail(e.target.value)} fullWidth />
                                </Grid>
                                <Grid item xs={6}>
                                    <label style={{ color: 'black', fontFamily: 'Arial, sans-serif', fontSize: '18px' }}>Mobile Phone</label>
                                    <TextField label="Mobile Phone" name="mobilePhone" required onChange={e => setMobilePhone(e.target.value)} fullWidth />
                                </Grid>
                                <Grid item xs={6}>
                                    <label style={{ color: 'black', fontFamily: 'Arial, sans-serif', fontSize: '18px' }}>Relation</label>
                                    <FormControl required fullWidth>
                                        <Select labelId="relation" name="relation" displayEmpty value={relation} onChange={(e) => setRelation(e.target.value)}>
                                            <MenuItem value="Son">Son</MenuItem>
                                            <MenuItem value="Daughter">Daughter</MenuItem>
                                            <MenuItem value="Husband">Husband</MenuItem>
                                            <MenuItem value="Wife">Wife</MenuItem>
                                        </Select>
                                    </FormControl>
                                </Grid>
                                <Grid item xs={6}>
                                    <label style={{ color: 'black', fontFamily: 'Arial, sans-serif', fontSize: '18px' }}>National ID</label>
                                    <TextField label="National ID" name="nationalID" required onChange={e => setNationalID(e.target.value)} fullWidth />
                                </Grid>
                                <Grid item xs={12}>
                                    <button
                                        type="submit"
                                        variant="contained"
                                        style={{
                                            backgroundColor: '#56cdf1',
                                            color: 'white',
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
                                        Link
                                    </button>
                                </Grid>
                            </Grid>
                        </form>
                    </Container>
                </Grid>
            </Grid>
        </div>
    );
}

export default LinkPatient;
