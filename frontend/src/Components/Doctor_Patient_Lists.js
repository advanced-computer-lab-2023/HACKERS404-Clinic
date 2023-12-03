
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, TableHead, TableBody, TableRow, TableCell, Button,TextField} from '@mui/material';
import { Link as RouterLink, useParams } from 'react-router-dom';
import { AddCircleOutline } from '@mui/icons-material';

function ViewDoctorPatients() {
    const [doctorPatientsData, setDoctorPatientsData] = useState([]);
    const { doctorID } = useParams();
    const [nameFilter, setNameFilter] = useState('');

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

    const handleNameFilterChange = (event) => {
        setNameFilter(event.target.value);
    };

    const filteredDoctorData = doctorPatientsData.filter((patient) => {
        if (nameFilter && !patient.name.includes(nameFilter)) {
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
            </div>
            <h1>My Patients</h1>
            <div style={{ overflowX: 'auto' }}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>
                                <b>Name</b>
                            </TableCell>
                            <TableCell>
                                <b>Medical History</b>
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredDoctorData.map((patient) => (
                            <TableRow key={patient._id}>
                                <TableCell>{patient.name}</TableCell>
                                <TableCell>{patient.medicalHistory}</TableCell>
                                <TableCell>
                                    <Button
                                        color="primary"
                                        startIcon={<AddCircleOutline />}
                                        component={RouterLink}
                                        to={`/doctor-dashboard/${doctorID}/Doctor_Patient_Lists/${patient._id}`}
                                    >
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
