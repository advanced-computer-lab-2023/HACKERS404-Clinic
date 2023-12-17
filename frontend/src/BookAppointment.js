import { AppBar, Typography, Button, Toolbar, Container, FormControl, MenuItem, Select, TextField, Grid, ListItemButton, ListItemText, Paper, ListItem, List, TableCell, TableRow, TableBody, Table, TableHead, Tab } from '@mui/material';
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
    const [onSite, setOnSite] = useState('Yes');
    const [nationalID, setNationalID] = useState('');
    const [familyMemberData, setFamilyMemberData] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get(`http://localhost:8000/patient/viewRegisteredFamilyMembers/${patientID}`)
            .then(response => {
                setFamilyMemberData(response.data);
            })
            .catch(error => {
                console.error('Error fetching doctor data:', error);
            });
    }, []);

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
            <AppBar style={{ backgroundColor: '#0066ff' }}>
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
                <Grid item xs={2}>
                    {/* Ignore This Grid */}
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
                                <button color='primary' variant='contained' onClick={makeAppointmentWithWallet} style={{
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
                                    Pay With Wallet
                                </button>
                                <br /><br /><br />
                                <button color='primary' variant='contained' onClick={createCheckoutSession} style={{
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
                                    Pay With Credit Card
                                </button>
                            </div>
                        ) : (
                            <div>
                                {/* <label>National ID: &nbsp;</label>
                                <TextField
                                    label='National ID'
                                    name='National ID'
                                    variant='outlined'
                                    size='small'
                                    type='text'
                                    onChange={e => setNationalID(e.target.value)}
                                /> */}
                                <label>On Site:&nbsp;</label>
                                <FormControl fullWidth>
                                    <Select labelId="onSite" name="onSite" onChange={e => setOnSite(e.target.value)} displayEmpty value={onSite}>
                                        <MenuItem value="Yes"><em>Yes</em></MenuItem>
                                        <MenuItem value="No">No</MenuItem>
                                    </Select>
                                </FormControl>
                                <br /><br /><br />
                                <Table style={{ width: '100%' }}>
                                    <TableHead>
                                        <TableRow>
                                            <TableCell><b>Name</b></TableCell>
                                            <TableCell><b>National ID</b></TableCell>
                                            <TableCell><b>Age</b></TableCell>
                                            <TableCell><b>Gender</b></TableCell>
                                            <TableCell><b>Relation</b></TableCell>
                                            <TableCell><b>Choose</b></TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {familyMemberData.map(familyMember => (
                                            <TableRow key={familyMember._id}>
                                                <TableCell>{familyMember.name}</TableCell>
                                                <TableCell>{familyMember.nationalID}</TableCell>
                                                <TableCell>{familyMember.age}</TableCell>
                                                <TableCell>{familyMember.gender}</TableCell>
                                                <TableCell>{familyMember.relation}</TableCell>
                                                <TableCell>
                                                    <button color='primary' variant='contained' onClick={(e) => setNationalID(familyMember.nationalID)} style={{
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

                                                    }}>Choose</button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                <br /><br />
                                <button color='primary' variant='contained' onClick={makeAppointmentForFamilyWithWallet} style={{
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
                                    Pay With Wallet
                                </button>
                                <br /><br /><br />
                                <button color='primary' variant='contained' onClick={createCheckoutSessionForFamily} style={{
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
                                    Pay With Credit Card
                                </button>
                            </div>
                        )}
                    </Container>
                </Grid>
            </Grid>
        </div>
    );
};

export default BookAppointment;