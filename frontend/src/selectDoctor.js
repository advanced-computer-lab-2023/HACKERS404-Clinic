import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, TableHead, TableBody, TableRow, TableCell, TextField, Button, FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { useParams, Link as RouterLink, useSearchParams } from 'react-router-dom';

function DoctorDetails() {
    const [doctors, setDoctors] = useState([]);
    const {doctorID, patientID} = useParams();
    const [formData, setFormData] = useState({
        date: '',
        time: '',
        onSite: '',
        location: ''
    });
    const [searchParams] = useSearchParams();
    const sessionPrice = searchParams.get('sessionPrice');

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData({
          ...formData,
          [name]: value,
        });
    };

    useEffect(() => {
        axios.get(`http://localhost:8000/patient/selectDoctor/${doctorID}`)
            .then((response) => {
                setDoctors(response.data);
            })
            .catch(error => {
                console.error('Error fetching selected doctor:', error);
            });
    }, []);

    const makeAnAppointment = async (event) => {
        try{
            formData.location = (formData.onSite === "Yes")? doctors[0].affiliation : "";
            const res = await axios.post(`http://localhost:8000/patient/makeAppointment/${patientID}/${doctorID}`, formData);
            console.log(res);
        }catch(error){
            console.error(error);
        }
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
                                        <Button color='primary' variant='contained' component={RouterLink} to={`/patient-dashboard/${patientID}/selectDoctor/${doctorID}/bookSelfAppointment?sessionPrice=${sessionPrice}&&date=${date}`}>
                                            Book For Myself
                                        </Button>
                                    </TableCell>
                                    <TableCell>
                                        <Button color='primary' variant='contained' component={RouterLink} to={`/patient-dashboard/${patientID}/selectDoctor/${doctorID}/bookFamilyAppointment?sessionPrice=${sessionPrice}&&date=${date}`}>
                                            Book For A Family Member
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        }
                    </TableBody>
                </Table>
            ) : (<p>No Available Time Slots</p>)}
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
                <TextField
                    label="Date"
                    name='date'
                    variant="outlined"
                    size="small"
                    type="date"
                    onChange={handleChange}
                    style={{ marginRight: '16px' }}
                />
                <TextField
                    label="Time"
                    name='time'
                    variant="outlined"
                    size="small"
                    type="time"
                    onChange={handleChange}
                />
                <b>On Site:</b>
                <FormControl>
                    <Select labelId="onSite" name="onSite" onChange={handleChange} displayEmpty value={formData.onSite}>
                        <MenuItem value="Yes"><em>Yes</em></MenuItem>
                        <MenuItem value="No">No</MenuItem>
                    </Select>
                </FormControl>
                <Button onClick={makeAnAppointment}>
                    Make Appointment
                </Button>
            </div>
        </div>
    );
}

export default DoctorDetails;
