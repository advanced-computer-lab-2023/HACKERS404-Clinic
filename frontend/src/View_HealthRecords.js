import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const ViewUploadedDocuments = () => {
  const [files, setFiles] = useState([]);
  const [medicalHistory, setMedicalHistory] = useState([]);
  const [error, setError] = useState(null);
  const { patientID } = useParams();

  useEffect(() => {
    const fetchUploadedFiles = async () => {
      try {
        const response = await axios.get(`http://localhost:8000/patient/getUploadedFiles/${patientID}`);

        if (response.status === 200) {
          setFiles(response.data);
        } else {
          setError(response.data.error);
        }
      } catch (error) {
        setError('Failed to fetch uploaded files');
      }
    };

    const fetchMedicalHistory = async () => {
      try {
        const response = await axios.get(`http://localhost:8000/patient/viewHealthRecords/${patientID}`);

        if (response.status === 200) {
          setMedicalHistory(response.data);
        } else {
          setError(response.data.error);
        }
      } catch (error) {
        setError('Failed to fetch medical history');
      }
    };

    fetchUploadedFiles();
    fetchMedicalHistory();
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
    </div>
  );
};

export default ViewUploadedDocuments;
