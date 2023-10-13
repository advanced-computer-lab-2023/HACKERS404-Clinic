import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, TableHead, TableBody, TableRow, TableCell, TextField, Button} from '@mui/material';
import { useParams } from 'react-router-dom';

function DoctorDetails() {
    const [doctors, setDoctors] = useState([]);
    const {doctorID, patientID} = useParams();

    useEffect(() => {
        axios.get(`http://localhost:8000/patient/selectDoctor/${doctorID}`)
            .then(response => {
                setDoctors(response.data);
            })
            .catch(error => {
                console.error('Error fetching selected doctor:', error);
            });
    }, []);

    const makeAnAppointment = async (event) => {
        const date = new Date(event.target.date);
        date.setHours(parseInt(event.target.time));
        const onSite = (event.target.onSite === "Yes")? true : false;
        const location = (onSite)? doctors[0].affiliation : "";
        const body = {
            date: date,
            onSite: onSite,
            location: location
        }
        await axios.post(`http://localhost:8000/patient/makeAppointment/${patientID}/${doctorID}`, body)
        .catch(error => console.log(error));
    }

    return (
        <div>
            <h1>Doctor Details</h1>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>
                            <b>Name</b>
                        </TableCell>
                        <TableCell>
                            <b>Email</b>
                        </TableCell>
                        <TableCell>
                            <b>Date Of Birth</b>
                        </TableCell>
                        <TableCell>
                            <b>Hourly Rate</b>
                        </TableCell>
                        <TableCell>
                            <b>Specialty</b>
                        </TableCell>
                        <TableCell>
                            <b>Affiliation</b>
                        </TableCell>
                        <TableCell>
                            <b>Educational Background</b>
                        </TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {doctors.map((doctor) => (
                        <TableRow key={doctor._id}>
                            <TableCell>{doctor.name}</TableCell>
                            <TableCell>{doctor.email}</TableCell>
                            <TableCell>{doctor.dateofBirth}</TableCell>
                            <TableCell>{doctor.hourlyRate}</TableCell>
                            <TableCell>{doctor.specialty}</TableCell>
                            <TableCell>{doctor.affiliation}</TableCell>
                            <TableCell>{doctor.educationBackground}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
                <TextField
                    label="Date"
                    name='date'
                    variant="outlined"
                    size="small"
                    type="date"
                    style={{ marginRight: '16px' }}
                />
                <TextField
                    label="Time"
                    name='time'
                    variant="outlined"
                    size="small"
                    type="time"
                />
                <b>On Site:</b>
                <input type="radio" value="Yes" name="OnSite"/>Yes
                <input type="radio" value="No" name="OnSite"/>No
                <Button onClick={makeAnAppointment}>
                    Make Appointment
                </Button>
            </div>
        </div>
    );
}

export default DoctorDetails;
