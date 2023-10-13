
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, TableHead, TableBody, TableRow, TableCell, Button, TextField } from '@mui/material';
import { Link as RouterLink, useParams } from 'react-router-dom';
import { AddCircleOutline } from '@mui/icons-material';

function ViewDoctors() {
    const [doctorData, setDoctorData] = useState([]);
    const [nameFilter, setNameFilter] = useState('');
    const [specialtyFilter, setSpecialtyFilter] = useState('');
    const [dateFilter, setDateFilter] = useState('');
    const [timeFilter, setTimeFilter] = useState('');
    const { patientID } = useParams();
    const pathToSelectDoctor = `/patient-dashboard/${patientID}/selectDoctor`;
    const pathToPatientDashboard = `/patient-dashboard/${patientID}`;

    useEffect(() => {
        axios
            .get(`http://localhost:8000/patient/viewDoctorSpecialtySessionPrice/${patientID}`)
            .then((response) => {
                setDoctorData(response.data);
            })
            .catch((error) => {
                console.error('Error fetching doctor data:', error);
            });
    }, []);

    const handleNameFilterChange = (event) => {
        setNameFilter(event.target.value);
    };

    const handleSpecialtyFilterChange = (event) => {
        setSpecialtyFilter(event.target.value);
    };

    const handleDateFilterChange = (event) => {
        setDateFilter(event.target.value);
    };

    const handleTimeFilterChange = (event) => {
        setTimeFilter(event.target.value);
    };

    const filteredDoctorData = doctorData.filter((doctor) => {
        if (nameFilter && !doctor.name.includes(nameFilter)) {
            return false;
        }
        if (specialtyFilter && !doctor.specialty.includes(specialtyFilter)) {
            return false;
        }

        if (dateFilter && !doctor.availability[dateFilter]) {
            return false;
        }

        if (timeFilter && (!doctor.availability[dateFilter] || !doctor.availability[dateFilter].includes(timeFilter))) {
            return false;
        }

        return true;
    });

    return (
        <div>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
                <TextField
                    label="Name"
                    variant="outlined"
                    size="small"
                    value={nameFilter}
                    onChange={handleNameFilterChange}
                    style={{ marginRight: '16px' }}
                />
                <TextField
                    label="Specialty"
                    variant="outlined"
                    size="small"
                    value={specialtyFilter}
                    onChange={handleSpecialtyFilterChange}
                    style={{ marginRight: '16px' }}
                />
                <TextField
                    label="Date"
                    variant="outlined"
                    size="small"
                    type="date"
                    value={dateFilter}
                    onChange={handleDateFilterChange}
                    style={{ marginRight: '16px' }}
                />
                <TextField
                    label="Time"
                    variant="outlined"
                    size="small"
                    type="time"
                    value={timeFilter}
                    onChange={handleTimeFilterChange}
                />
                <Button>
                    Clear Filters
                </Button>
            </div>
            <div style={{ overflowX: 'auto' }}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>
                                <b>Name</b>
                            </TableCell>
                            <TableCell>
                                <b>Specialty</b>
                            </TableCell>
                            <TableCell>
                                <b>Session Price EGP</b>
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredDoctorData.map((doctor) => (
                            <TableRow key={doctor.doctorID}>
                                <TableCell>{doctor.name}</TableCell>
                                <TableCell>{doctor.specialty}</TableCell>
                                <TableCell>{doctor.sessionPrice}</TableCell>
                                <TableCell>
                                    <Button color="primary" startIcon={<AddCircleOutline />} component={RouterLink} to={`/patient-dashboard/${patientID}/selectDoctor/${doctor.doctorID}`}>
                                        Select Doctor
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

        <Button color="primary" component={RouterLink} to={pathToPatientDashboard}>
            Back
        </Button>
        </div>
        
    );
}

export default ViewDoctors;

