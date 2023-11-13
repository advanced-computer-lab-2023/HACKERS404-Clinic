// frontend/src/components/ViewUploadedDocuments.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
const ViewUploadedDocuments = () => {
  const [files, setFiles] = useState([]);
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
    fetchUploadedFiles();
  }, [patientID]);
  return (
    <div>
      <h1>Uploaded Files</h1>
      {error ? (
        <p>Error: {error}</p>
      ) : (
        <div>
          <h2>Files:</h2>
          <ul>
            {console.log(files)}
            {files.map((file, index) => (
              <li key={index}>
                <a href={`http://localhost:8000/uploads/patient_documents/${file}`} target="_blank" rel="noopener noreferrer">
                  {file}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ViewUploadedDocuments;
