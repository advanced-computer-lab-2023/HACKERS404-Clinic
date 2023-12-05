import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { Table, TableHead, TableBody, TableRow, TableCell, Button} from '@mui/material';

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

    const handleDownload = () => {
        window.open(`http://localhost:8000/generatePrescriptionPDF/${prescriptionID}`);
    }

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
                        <TableCell style={{ textAlign: 'center' }}>Download</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                {prescriptions.map((prescription) => (
                <TableRow key={prescription._id}>
                  <TableCell>{prescription.patientName}</TableCell>
                  <TableCell>{prescription.doctorName}</TableCell>
                  <TableCell>{prescription.date}</TableCell>
                  <TableCell>{prescription.diagnosis}</TableCell>
                  <TableCell>
                {prescription.medication.map((medication, index) => (
                  <div key={index}>
                    <div>Medicine: {medication.medicine}</div>
                    <div>Dosage: {medication.dosage}</div>
                  </div>
                ))}
              </TableCell>
                  <TableCell>{(prescription.filled)? "Yes" : "No"}</TableCell>
                  <TableCell><Button variant="contained" color="primary" onClick={handleDownload}>
                Download Prescription
            </Button></TableCell>
                </TableRow>
              ))}
                </TableBody>
            </Table>
        </div>
    );
}

export default PrescriptionDetails;
