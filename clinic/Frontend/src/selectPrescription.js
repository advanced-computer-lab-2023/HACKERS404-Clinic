import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { Table, TableHead, TableBody, TableRow, TableCell} from '@mui/material';

function PrescriptionDetails() {
    const [prescription, setPrescription] = useState();
    const {prescriptionID} = useParams();

    useEffect(() => {
        axios.get(`http://localhost:8000/patient/selectPrescription/${prescriptionID}`)
            .then(response => {
                setPrescription(response.data);
            })
            .catch(error => {
                console.error('Error fetching selected prescription:', error);
            });
    }, []);

    return (
        <div>
            <h1>Prescription Details</h1>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>Patient</TableCell>
                        <TableCell>Doctor</TableCell>
                        <TableCell>Date</TableCell>
                        <TableCell>Diagnosis</TableCell>
                        <TableCell>Medication</TableCell>
                        <TableCell>Filled</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    <TableRow key={prescription._id}>
                    <TableCell>{prescription.patientID}</TableCell>
                    <TableCell>{prescription.doctorID}</TableCell>
                    <TableCell>{prescription.date}</TableCell>
                    <TableCell>{prescription.diagnosis}</TableCell>
                    <TableCell>{prescription.medication.join(", ")}</TableCell>
                    <TableCell>{(prescription.filled)? "Yes" : "No"}</TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </div>
    );
}

export default PrescriptionDetails;
