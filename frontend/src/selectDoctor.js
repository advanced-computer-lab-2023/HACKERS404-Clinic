import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, TableHead, TableBody, TableRow, TableCell, TextField, Button, FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { useParams, Link as RouterLink, useSearchParams } from 'react-router-dom';

function DoctorDetails() {
    const [doctors, setDoctors] = useState([]);
    const {doctorID, patientID} = useParams();
    const [searchParams] = useSearchParams();
    const sessionPrice = searchParams.get('sessionPrice');
    const [hasAppointments, setHasAppointments] = useState(false);

    useEffect(() => {
        axios.get(`http://localhost:8000/patient/selectDoctor/${doctorID}`)
            .then((response) => {
                setDoctors(response.data);
            })
            .catch(error => {
                console.error('Error fetching selected doctor:', error);
            });
        axios.get(`http://localhost:8000/patient/${patientID}/hasAppointmentWithDoctor/${doctorID}`)
        .then((response) => {
            setHasAppointments(response.data.found);
        })
        .catch(error => console.error(error));
    }, []);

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
                            <TableCell>{doctor.dateOfBirth}</TableCell>
                            <TableCell>{doctor.hourlyRate}</TableCell>
                            <TableCell>{doctor.specialty}</TableCell>
                            <TableCell>{doctor.affiliation}</TableCell>
                            <TableCell>{doctor.educationBackground}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            <br/><br/>
            {(doctors[0]?.availableSlots && doctors[0]?.availableSlots.length != 0) ? (
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>
                                Available Slots
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {
                            doctors[0].availableSlots.map((date) => (
                                <TableRow key={date}>
                                    <TableCell>
                                        {date}
                                    </TableCell>
                                    <TableCell>
                                        <Button color='primary' variant='contained' component={RouterLink} to={`/patient-dashboard/${patientID}/selectDoctor/${doctorID}/bookSelfAppointment?location=${doctors[0].affiliation}&&sessionPrice=${sessionPrice}&&date=${date}`}>
                                            Book For Myself
                                        </Button>
                                    </TableCell>
                                    <TableCell>
                                        <Button color='primary' variant='contained' component={RouterLink} to={`/patient-dashboard/${patientID}/selectDoctor/${doctorID}/bookFamilyAppointment?location=${doctors[0].affiliation}&&sessionPrice=${sessionPrice}&&date=${date}`}>
                                            Book For A Family Member
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        }
                    </TableBody>
                </Table>
            ) : (<p>No Available Time Slots</p>)}
            <br/>
            {(hasAppointments) ? (
                <Button color='primary' variant='contained' onClick={e => window.location.href = `/patient-dashboard/${patientID}/selectDoctor/${doctorID}/chatWithDoctor`}>
                    Chat With Doctor
                </Button>
            ) : (<p></p>)}
        </div>
    );
}

export default DoctorDetails;
