import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

function PrescriptionDetails({ prescriptionId }) {
    const [prescription, setPrescription] = useState(null);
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


    if (!prescription) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <h1>Prescription Details</h1>

            {prescription.map(prescription => (
            <><p key={prescription.prescriptionId}>ID: {prescription.id}</p>
            <p>Patient: {prescription.patientID}</p>
            <p>Doctor: {prescription.doctorID}</p>
            <p>Date: {prescription.date}</p>
            <p>Diagnosis: {prescription.diagnosis}</p>
            <p>Medication: {prescription.medication.join(", ")}</p>
            <p>Filled:  {(prescription.filled)? "Yes" : "No"}</p></>
        
            ))}
        </div>
    );
}

export default PrescriptionDetails;
