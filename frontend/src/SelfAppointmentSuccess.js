import { Container } from '@mui/material';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';


function AppointmentSuccess({myself}) {
    const {patientID, doctorID} = useParams();
    const [searchParams] = useSearchParams();
    const date = searchParams.get('date');
    const sessionPrice = searchParams.get('sessionPrice');
    const location = searchParams.get('location');
    const onSite = searchParams.get('onSite');
    const nationalID = searchParams.get('nationalID');

    const navigate = useNavigate();

    if(myself){
        window.onload = async() => {
            await axios.post(`http://localhost:8000/patient/makeAppointment/${patientID}/${doctorID}?date=${date}&&sessionPrice=${sessionPrice}&&location=${location}&&onSite=${onSite}&&credit=true`)
            .then(() => {
                navigate(`/patient-dashboard/${patientID}`);
            })
            .catch(error => console.error(error));
        };
    }else {
        window.onload = async() => {
            await axios.post(`http://localhost:8000/patient/makeAppointmentForFamily/${patientID}/${doctorID}?date=${date}&&sessionPrice=${sessionPrice}&&location=${location}&&onSite=${onSite}&&nationalID=${nationalID}&&credit=true`)
            .then(() => {
                navigate(`/patient-dashboard/${patientID}`);
            })
            .catch(error => console.error(error));
        };
    }
    return (
        <div>
            <Container style={{ marginTop: '2em', backgroundColor: '#f8f8f8', padding: '2em', borderRadius: '8px', flexWrap:'wrap',}}>
                <h1>Transaction Successful</h1>
            </Container>
        </div>
    );
}

export default AppointmentSuccess;


