import React, { useEffect, useState } from 'react';
import axios from 'axios';
import AddHealthRecords from '../AddHealthRecords';
import AddPrescription from './AddPrescriptionDoctor';
import { Button } from '@mui/material';
import { useParams, Link as RouterLink, useSearchParams } from 'react-router-dom';

const SelectPatient = () => {
  const [files, setFiles] = useState([]);
  const [medicalHistory, setMedicalHistory] = useState([]);
  const [error, setError] = useState(null);
  const { doctorID, patientID } = useParams();
  const [prescriptions, setPrescriptions] = useState([]);

useEffect(() => {
  const fetchPrescriptions = async () => {
    try {
      const response = await axios.get(`http://localhost:8000/patient/viewPrescriptions/${patientID}`);
      setPrescriptions(response.data);
    } catch (error) {
      setError('Failed to fetch prescriptions');
    }
  };

  fetchPrescriptions();
}, [patientID]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch uploaded files for the selected patient
        const filesResponse = await axios.get(`http://localhost:8000/patient/getUploadedFiles/${patientID}`);
        setFiles(filesResponse.data);

        // Fetch medical history for the selected patient
        const historyResponse = await axios.get(`http://localhost:8000/patient/viewHealthRecords/${patientID}`);
        setMedicalHistory(historyResponse.data);
      } catch (error) {
        setError('Failed to fetch data');
      }
    };

    fetchData();
  }, [patientID]);

  const handleDownload = (prescriptionID) => {
    window.open(`http://localhost:8000/generatePrescriptionPDF/${prescriptionID}`);
}

return (
  <div>
    <h1>Patient Details</h1>
    {error ? (
      <p>Error: {error}</p>
    ) : (
      <div>
        <h2>Uploaded Files:</h2>
        <ul>
          {files.map((file, index) => (
            <li key={index}>
              <a href={`http://localhost:8000/uploads/patient_documents/${file}`} target="_blank" rel="noopener noreferrer">
                {file}
              </a>
            </li>
          ))}
        </ul>

        <h2>Medical History:</h2>
        <ul>
          {medicalHistory.map((historyItem, index) => (
            <li key={index}>
              {historyItem}
            </li>
          ))}
        </ul>

        <h2>Prescriptions:</h2>
        <ul>
          {prescriptions.map((prescription, index) => (
            <li key={index}>
              <p>Date: {prescription.date}</p>
              <Button variant="contained" color="primary" onClick={() => handleDownload(prescription._id)}>
                Download Prescription
              </Button>
            </li>
          ))}
        </ul>
      </div>
    )}

    <AddHealthRecords patientID={patientID} />
    <AddPrescription patientID={patientID} doctorID={doctorID} />
    <Button color='primary' variant='contained' onClick={e => window.location.href = `/doctor-dashboard/${doctorID}/Doctor_Patient_Lists/${patientID}/chatWithPatient`}>
      Chat With Patient
    </Button>
  </div>
);
};

export default SelectPatient;
