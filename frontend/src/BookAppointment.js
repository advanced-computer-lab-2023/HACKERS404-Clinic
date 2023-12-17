import { AppBar, Typography, Button, Toolbar, Container, FormControl, MenuItem, Select, TextField, Grid, ListItemButton, ListItemText, Paper, ListItem, List } from '@mui/material';
import { AddCircleOutline, Accessibility, EditAttributes } from '@mui/icons-material';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { ExitToApp } from '@mui/icons-material';
import { Link as RouterLink, useParams, useNavigate, useSearchParams } from 'react-router-dom';

function BookAppointment({ myself }) {
    const { doctorID, patientID } = useParams();
    const [searchParams] = useSearchParams();
    const date = searchParams.get('date');
    const sessionPrice = searchParams.get('sessionPrice');
    const location = searchParams.get('location');
    const [onSite, setOnSite] = useState('');
    const [nationalID, setNationalID] = useState('');
    const navigate = useNavigate();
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

    const createCheckoutSession = async (event) => {
        const data = {
            patientID,
            doctorID,
            date,
            sessionPrice,
            location,
            onSite
        };
        await axios.post(`http://localhost:8000/patient/create-checkout-session`, data)
            .then((res) => {
                window.location = res.data.url
                console.log(res.data.url);
            })
            .catch(error => { console.error(error); console.log("Error Here") });
    };

    const createCheckoutSessionForFamily = async (event) => {
        const data = {
            patientID,
            doctorID,
            date,
            sessionPrice,
            location,
            onSite,
            nationalID
        };
        await axios.post(`http://localhost:8000/patient/create-checkout-session-for-family`, data)
            .then((res) => {
                window.location = res.data.url;
                console.log(res.data.url);
            })
            .catch(error => console.error(error));
    };

    const makeAppointmentWithWallet = async (event) => {
        try {
            console.log("Entered Here");
            const res = await axios.post(`http://localhost:8000/patient/makeAppointment/${patientID}/${doctorID}?date=${date}&&sessionPrice=${sessionPrice}&&location=${location}&&onSite=${onSite}`)
                .then((res) => {
                    navigate(`/patient-dashboard/${patientID}`);
                })
                .catch(error => console.error(error));
            console.log(res);
        } catch (error) {
            //
        }
    };

    const makeAppointmentForFamilyWithWallet = async (event) => {
        console.log("Entered Here For Family");
        const res = await axios.post(`http://localhost:8000/patient/makeAppointmentForFamily/${patientID}/${doctorID}?date=${date}&&sessionPrice=${sessionPrice}&&location=${location}&&onSite=${onSite}&&nationalID=${nationalID}`)
            .then((res) => {
                navigate(`/patient-dashboard/${patientID}`);
            })
            .catch(error => console.error(error));
        console.log(res);
    };

    //
    return (
        <div>
            <AppBar>
                <Toolbar>
                    <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                        Book Appointment
                    </Typography>
                    <Button
                        color="inherit"
                        startIcon={<ExitToApp />}
                        component={RouterLink}
                        to={`/patient-dashboard/${patientID}/selectDoctor/${doctorID}?sessionPrice=${sessionPrice}`}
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
                        {(myself) ? (
                            <div>
                                <label>On Site:&nbsp;</label>
                                <FormControl fullWidth>
                                    <Select labelId="onSite" name="onSite" onChange={e => setOnSite(e.target.value)} displayEmpty value={onSite}>
                                        <MenuItem value="Yes"><em>Yes</em></MenuItem>
                                        <MenuItem value="No">No</MenuItem>
                                    </Select>
                                </FormControl>
                                <br /><br /><br />
                                <Button color='primary' variant='contained' onClick={makeAppointmentWithWallet}>
                                    Pay With Wallet
                                </Button>
                                <br/><br/><br/>
                                <Button color='primary' variant='contained' onClick={createCheckoutSession}>
                                    Pay With Credit Card
                                </Button>
                            </div>
                        ) : (
                            <div>
                                <label>National ID: &nbsp;</label>
                                <TextField
                                    label='National ID'
                                    name='National ID'
                                    variant='outlined'
                                    size='small'
                                    type='text'
                                    onChange={e => setNationalID(e.target.value)}
                                />
                                <br /><br /><br />
                                <label>On Site:&nbsp;</label>
                                <FormControl>
                                    <Select labelId="onSite" name="onSite" onChange={e => setOnSite(e.target.value)} displayEmpty value={onSite}>
                                        <MenuItem value="Yes"><em>Yes</em></MenuItem>
                                        <MenuItem value="No">No</MenuItem>
                                    </Select>
                                </FormControl>
                                <br /><br /><br />
                                <Button color='primary' variant='contained' onClick={makeAppointmentForFamilyWithWallet}>
                                    Pay With Wallet
                                </Button>
                                <Button color='primary' variant='contained' onClick={createCheckoutSessionForFamily}>
                                    Pay With Credit Card
                                </Button>
                            </div>
                        )}
                    </Container>
                </Grid>
            </Grid>
        </div>
    );
};

export default BookAppointment;