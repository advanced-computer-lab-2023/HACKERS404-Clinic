import React, { useState, useEffect } from "react";
import axios from "axios";
import { Table, TableHead, TableBody, TableRow, TableCell } from '@mui/material';
import { useParams } from "react-router-dom";

const Prescriptions = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const {patientID} = useParams();
  const pathToSelectPrescription = `/patient-dashboard/${patientID}/selectPrescription`;

  useEffect(() => {
    // Fetch the list of prescriptions from the backend API.
    axios.get(`http://localhost:8000/patient/viewPrescriptions/${patientID}`).then(response => {
      setPrescriptions(response.data);
    }).catch(error => {
      console.error("error fetching data:", error)
    });
  });

  return (
    <div>
      <h1>Prescriptions</h1>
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
          {prescriptions.map((prescription) => (
            <TableRow key={prescription._id}>
              <TableCell>{prescription.patientID}</TableCell>
              <TableCell>{prescription.doctorID}</TableCell>
              <TableCell>{prescription.date}</TableCell>
              <TableCell>{prescription.diagnosis}</TableCell>
              <TableCell>{prescription.medication.join(", ")}</TableCell>
              <TableCell>{(prescription.filled)? "Yes" : "No"}</TableCell>
              <TableCell>
                                <Button color="primary" startIcon={<AddCircleOutline />} component={RouterLink} to={pathToSelectPrescription}>
                                    Select Prescription
                                </Button>
                                </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default Prescriptions;