import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, TableHead, TableBody, TableRow, TableCell, Button } from '@mui/material';
import { useParams } from 'react-router-dom';
import AddHealthRecords from '../AddHealthRecords';

function SelectPatient() {
    const [doctorPatientsData, setDoctorPatientsData] = useState([]);
    const { doctorID, patientID } = useParams();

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

    const filteredData = doctorPatientsData.filter((data) => {
        if (data._id === patientID) {
            return true;
        }
        return false;
    });

    return (
        <div>
            <h1>Patient Details</h1>
            <div style={{ overflowX: 'auto' }}>
                <Table>
                    <TableHead>
                        <TableRow>
                            {/* Include table headers here */}
                            <TableCell>Name</TableCell>
                            <TableCell>Email</TableCell>
                            {/* Add more headers as needed */}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredData.map((patient) => (
                            <TableRow key={patient._id}>
                                {/* Include table cells with patient details here */}
                                <TableCell>{patient.name}</TableCell>
                                <TableCell>{patient.email}</TableCell>
                                {/* Add more cells as needed */}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
            <AddHealthRecords patientID={patientID} />
        </div>
    );
}

export default SelectPatient;
