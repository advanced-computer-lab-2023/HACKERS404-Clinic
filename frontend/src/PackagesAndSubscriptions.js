import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import axios from 'axios';
import { AppBar, Paper, IconButton, Button, Toolbar, Container, Grid, TextField, CircularProgress, ListItemButton, Drawer, List, ListItem, ListItemText } from '@mui/material';
import { AddCircleOutline, Person, LocalHospital, PersonSearch, ManageAccounts, AddShoppingCart } from '@mui/icons-material';
import './Table.css';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import HealthPackagesList from './HealthPackagesList';
import HealthPackage from './HealthPackage';
import { format, addYears } from 'date-fns';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

const PackagesAndSubscriptions = () => {
    const [latestPackage, setLatestPackage] = useState(null);
    const [subscriptionEndDate, setSubscriptionEndDate] = useState(null);
    const [message, setMessage] = useState(null);
    const [balance, setBalance] = useState(0);
    const { patientID } = useParams();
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

    useEffect(() => {
        axios.get(`http://localhost:8000/patient/viewSubscribedPackages/${patientID}`)
            .then((res) => {
                setLatestPackage(res.data);

                // Calculate subscription end date (1 year from current date)
                const currentDate = new Date();
                const endDate = addYears(currentDate, 1);
                setSubscriptionEndDate(endDate);
            })
            .catch((error) => {
                console.error(error);
            });
    }, [patientID]);

    useEffect(() => {
        axios.get(`http://localhost:8000/patient/getWalletBalance/${patientID}`)
            .then((res) => {
                setBalance(res.data);
            })
            .catch((error) => {
                console.error(error);
            });
    }, [patientID]);

    const cancelSubscription = async (healthPackageID) => {
        try {
            await axios.post('http://localhost:8000/patient/cancelSubscription', {
                patientID,
                healthPackageID,
            });
            setMessage({ text: 'Subscription Cancelled', color: 'green' });

            // Reset subscription end date to null
            setSubscriptionEndDate(null);

            
                window.location.reload();
        } catch (error) {
            console.error('Error cancelling subscription:', error);
        }
    };

    return (
        <div>
            <AppBar style={{ backgroundColor: '#0066ff' }}>
                <Toolbar>
                    <Button
                        color="inherit"
                        startIcon={<ShoppingCartIcon />}
                        style={{ fontSize: '18px'}}
                    >
                        Packages & Subscriptions
                    </Button>
                    <div style={{ marginLeft: '720px', display: 'flex', alignItems: 'center' }}>
                        <div>
                            Wallet Balance: {balance} EGP
                        </div>
                        <div style={{ marginLeft: '20px'}}>
                            <Button
                              color= "inherit"
                              startIcon={<ExitToAppIcon />}
                              component={RouterLink}
                              to="/"
                              onMouseOver={(e) => e.currentTarget.style.color = 'white'}
                              onMouseOut={(e) => e.currentTarget.style.color = ''}
                            >
                              Back
                            </Button>
                        </div>
                    </div>

                </Toolbar>
            </AppBar>
            
            <Grid container spacing={12}>
                <Grid item xs={3}>
                    <Paper style={{ backgroundColor: '#f7fcfe' , color: 'black', marginTop: '80px', marginLeft: '10px'}}>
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
                        <ListItemButton>
                          <ListItemText primary="Change Password" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={VideoCall}>
                        <ListItemButton>
                          <ListItemText primary="Video Call" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem style={{color: 'black', fontFamily: 'Arial, sans-serif' }}  component={RouterLink} to={Packandsub}>
                        <ListItemButton style={{backgroundColor: '#56cdf1'}}>
                          <ListItemText primary="Packages & Subscriptions" />
                        </ListItemButton>
                      </ListItem>
                    </List>
                    </Paper>
                </Grid>
                <Grid item xs={9}>
                    <div style={{ marginTop: '80px' }}>
                        <HealthPackagesList />
                    </div>
                    <div style={{ textAlign: 'center', marginTop: '15px', width: '100%' }}>
                        <Paper style={{ 
                            padding: '10px', 
                            borderRadius: '10px', 
                            backgroundColor: 'white', 
                            marginRight: '15px',
                        }}>
                            <hr />
                            <h2>Currently Subscribed Health Package:</h2>
                            <div>
                                {latestPackage ? (
                                    <>
                                        <HealthPackage key={latestPackage._id} healthPackage={latestPackage} />
                                        {subscriptionEndDate && (
                                            <p>Subscription End Date: {format(subscriptionEndDate, 'MMMM d, yyyy')}</p>
                                        )}
                                        <Button 
                                            variant="contained" 
                                            color="secondary" 
                                            style={{ width: '30%', marginTop: '10px', backgroundColor: 'red', color: 'white', transition: 'transform 0.3s' }}
                                            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                                            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                            onClick={() => cancelSubscription(latestPackage._id)}
                                        >
                                            Cancel Subscription
                                        </Button>
                                    </>
                                ) : (
                                    <p>No subscribed health package found</p>
                                )}
                            </div>
                        </Paper>
                    </div>
                </Grid>
            </Grid>
        </div>
    );
};

export default PackagesAndSubscriptions;
