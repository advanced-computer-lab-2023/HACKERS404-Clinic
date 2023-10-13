
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, TableHead, TableBody, TableRow, TableCell, Button} from '@mui/material';
import { Link as RouterLink, useParams } from 'react-router-dom';
import { AddCircleOutline } from '@mui/icons-material';

function ViewDoctorPatients() {
    const [doctorPatientsData, setDoctorPatientsData] = useState([]);
    const { doctorID } = useParams();

    useEffect(() => {
        axios
            .get(`http://localhost:8000/ViewMyPatients/${doctorID}`)
            .then((response) => {
                setDoctorPatientsData(response.data);
            })
            .catch((error) => {
                console.error('Error fetching doctor data:', error);
            });
    }, []);

    return (
        <div>
          <h1>My Patients</h1>
            <div style={{ overflowX: 'auto' }}>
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
                                <b>Mobile Number</b>
                            </TableCell>
                            <TableCell>
                                <b>Date Of Birth</b>
                            </TableCell>
                            <TableCell>
                                <b>Gender</b>
                            </TableCell>
                            <TableCell>
                                <b>Medical History</b>
                            </TableCell>
                            <TableCell>
                                <b>Allergies</b>
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {doctorPatientsData.map((patient) => (
                            <TableRow key={patient.doctorID}>
                                <TableCell>{patient.name}</TableCell>
                                <TableCell>{patient.email}</TableCell>
                                <TableCell>{patient.mobileNumber}</TableCell>
                                <TableCell>{patient.dateofBirth}</TableCell>
                                <TableCell>{patient.gender}</TableCell>
                                <TableCell>{patient.medicalHistory}</TableCell>
                                <TableCell>{patient.allergies}</TableCell>
                                <TableCell>
                                    <Button color="primary" startIcon={<AddCircleOutline />} component={RouterLink} to={`/doctor-dashboard/${doctorID}/selectPatient/${patient._id}`}>
                                        Select Patient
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

export default ViewDoctorPatients;

