import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import AddHealthRecords from '../AddHealthRecords';
import AddPrescription from './AddPrescriptionDoctor';

const SelectPatient = () => {
  const [files, setFiles] = useState([]);
  const [medicalHistory, setMedicalHistory] = useState([]);
  const [error, setError] = useState(null);
  const { doctorID, patientID } = useParams();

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
        </div>
      )}

      <AddHealthRecords patientID={patientID} />
      <AddPrescription patientID={patientID} doctorID={doctorID} />
    </div>
  );
};

export default SelectPatient;
