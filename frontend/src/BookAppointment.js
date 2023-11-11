import { AppBar, Typography, Button, Toolbar, Container, FormControl, MenuItem, Select, TextField } from '@mui/material';
import { AddCircleOutline, Accessibility, EditAttributes } from '@mui/icons-material';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { ExitToApp } from '@mui/icons-material';
import { Link as RouterLink, useParams, useNavigate, useSearchParams } from 'react-router-dom';

function BookAppointment({ myself }){
    const {doctorID, patientID} = useParams();
    const [searchParams] = useSearchParams();
    const date = searchParams.get('date');
    const sessionPrice = searchParams.get('sessionPrice');
    const location = searchParams.get('location');
    const [onSite, setOnSite] = useState('');
    const [nationalID, setNationalID] = useState('');
    const navigate = useNavigate();

    const createCheckoutSession = async(event) => {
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
        .catch(error => {console.error(error); console.log("Error Here")});
    };

    const createCheckoutSessionForFamily = async(event) => {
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
        try{
            console.log("Entered Here");
            const res = await axios.post(`http://localhost:8000/patient/makeAppointment/${patientID}/${doctorID}?date=${date}&&sessionPrice=${sessionPrice}&&location=${location}&&onSite=${onSite}`)
            .then((res) => {
                navigate(`/patient-dashboard/${patientID}`);
            })
            .catch(error => console.error(error));
            console.log(res);
        }catch(error){
            //
        }
    };

    const makeAppointmentForFamilyWithWallet = async(event) => {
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
                    <Typography variant='h6' style={{ flexGrow: 1 }}>
                        Book Appointment
                    </Typography>
                </Toolbar>
            </AppBar>
            <Container style={{ marginTop: '2em', backgroundColor: '#f8f8f8', padding: '2em', borderRadius: '8px', flexWrap:'wrap',}}>
                {(myself) ? (
                    <div>
                        <label>On Site:&nbsp;</label>
                        <FormControl>
                            <Select labelId="onSite" name="onSite" onChange={e => setOnSite(e.target.value)} displayEmpty value={onSite}>
                                <MenuItem value="Yes"><em>Yes</em></MenuItem>
                                <MenuItem value="No">No</MenuItem>
                            </Select>
                        </FormControl>
                        <br/><br/><br/>
                        <Button color='primary' variant='contained' onClick={makeAppointmentWithWallet}>
                            Pay With Wallet
                        </Button>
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
                        <br/><br/><br/>
                        <label>On Site:&nbsp;</label>
                        <FormControl>
                            <Select labelId="onSite" name="onSite" onChange={e => setOnSite(e.target.value)} displayEmpty value={onSite}>
                                <MenuItem value="Yes"><em>Yes</em></MenuItem>
                                <MenuItem value="No">No</MenuItem>
                            </Select>
                        </FormControl>
                        <br/><br/><br/>
                        <Button color='primary' variant='contained' onClick={makeAppointmentForFamilyWithWallet}>
                            Pay With Wallet
                        </Button>
                        <Button color='primary' variant='contained' onClick={createCheckoutSessionForFamily}>
                            Pay With Credit Card
                        </Button>
                    </div>
                )}
            </Container>
        </div>
    );
};

export default BookAppointment;