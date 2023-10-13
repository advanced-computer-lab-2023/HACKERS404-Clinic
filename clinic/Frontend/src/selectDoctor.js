import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, TableHead, TableBody, TableRow, TableCell} from '@mui/material';
import { useParams } from 'react-router-dom';

function DoctorDetails() {
    const [doctors, setDoctors] = useState([]);
    const {doctorID} = useParams();

    useEffect(() => {
        axios.get(`http://localhost:8000/patient/selectDoctor/${doctorID}`)
            .then(response => {
                setDoctors(response.data);
            })
            .catch(error => {
                console.error('Error fetching selected doctor:', error);
            });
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
                            <TableCell>{doctor.dateofBirth}</TableCell>
                            <TableCell>{doctor.hourlyRate}</TableCell>
                            <TableCell>{doctor.specialty}</TableCell>
                            <TableCell>{doctor.affiliation}</TableCell>
                            <TableCell>{doctor.educationBackground}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}

export default DoctorDetails;
