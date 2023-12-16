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
    const { patientID } = useParams();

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

    const cancelSubscription = async (healthPackageID) => {
        try {
            await axios.post('http://localhost:8000/patient/cancelSubscription', {
                patientID,
                healthPackageID,
            });
            setMessage({ text: 'Subscription Cancelled', color: 'green' });

            // Reset subscription end date to null
            setSubscriptionEndDate(null);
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
                    <Button
                      color= "inherit"
                      style={{ marginLeft: 920 }}
                      startIcon={<ExitToAppIcon />}
                      component={RouterLink}
                      to="/"
                      onMouseOver={(e) => e.currentTarget.style.color = 'white'}
                      onMouseOut={(e) => e.currentTarget.style.color = ''}
                    >
                      Back
                    </Button>
                </Toolbar>
            </AppBar>
            <div style={{ marginTop: '80px' }}>
                <HealthPackagesList />
            </div>
            <div style={{ textAlign: 'center' }}>
                <hr />
                <h2 style={{ textAlign: 'center' }}>Currently Subscribed Health Package:</h2>
                <div>
                    {latestPackage ? (
                        <>
                            <HealthPackage key={latestPackage._id} healthPackage={latestPackage} />
                            {subscriptionEndDate && (
                                <p>Subscription End Date: {format(subscriptionEndDate, 'MMMM d, yyyy')}</p>
                            )}
                            <button onClick={() => cancelSubscription(latestPackage._id)}>Cancel Subscription</button>
                        </>
                    ) : (
                        <p>No subscribed health package found</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PackagesAndSubscriptions;
