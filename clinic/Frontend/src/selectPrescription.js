import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { Table, TableHead, TableBody, TableRow, TableCell} from '@mui/material';

function PrescriptionDetails() {
    const [prescriptions, setPrescriptions] = useState([]);
    const {prescriptionID} = useParams();

    useEffect(() => {
        axios.get(`http://localhost:8000/patient/selectPrescription/${prescriptionID}`)
            .then(response => {
                setPrescriptions(response.data);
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
                        <TableCell>Patient Name</TableCell>
                        <TableCell>Doctor Name</TableCell>
                        <TableCell>Issue Date</TableCell>
                        <TableCell>Diagnosis</TableCell>
                        <TableCell>Medication</TableCell>
                        <TableCell>Filled</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                {prescriptions.map((prescription) => (
                <TableRow key={prescription._id}>
                  <TableCell>{prescription.patientName}</TableCell>
                  <TableCell>{prescription.doctorName}</TableCell>
                  <TableCell>{prescription.date}</TableCell>
                  <TableCell>{prescription.diagnosis}</TableCell>
                  <TableCell>{prescription.medication.join(", ")}</TableCell>
                  <TableCell>{(prescription.filled)? "Yes" : "No"}</TableCell>
                </TableRow>
              ))}
                </TableBody>
            </Table>
        </div>
    );
}

export default PrescriptionDetails;
