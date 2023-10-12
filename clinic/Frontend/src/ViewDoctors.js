import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, TableHead, TableBody, TableRow, TableCell, Button } from '@mui/material';
import {Link as RouterLink, useParams} from 'react-router-dom';
import { AddCircleOutline } from '@mui/icons-material';

function ViewDoctors() {
    const [doctorData, setDoctorData] = useState([]);
    const {patientID} = useParams();
    const pathToSelectDoctor = `/patient-dashboard/${patientID}/selectDoctor`;

    useEffect(() => {
        axios.get(`http://localhost:8000/patient/viewDoctorSpecialtySessionPrice/${patientID}`)
            .then(response => {
                setDoctorData(response.data);
            })
            .catch(error => {
                console.error('Error fetching doctor data:', error);
            });
    }, []);

    return (
        <div>
            <div style={{ overflowX: 'auto' }}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell><b>Name</b></TableCell>
                            <TableCell><b>Specialty</b></TableCell>
                            <TableCell><b>Session Price EGP</b></TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {doctorData.map(doctor => (
                            <TableRow key={doctor.doctorID}>
                                <TableCell>{doctor.name}</TableCell>
                                <TableCell>{doctor.specialty}</TableCell>
                                <TableCell>{doctor.sessionPrice}</TableCell>
                                <TableCell>
                                <Button color="primary" startIcon={<AddCircleOutline />} component={RouterLink} to={pathToSelectDoctor}>
                                    Select Doctor
                                </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}

export default ViewDoctors;