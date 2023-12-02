import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, TableHead, TableBody, TableRow, TableCell, Button } from '@mui/material';
import { useParams } from 'react-router-dom';
import AddHealthRecords from '../AddHealthRecords';

const SelectPatient = () => {
  const [files, setFiles] = useState([]);
  const [medicalHistory, setMedicalHistory] = useState([]);
  const [error, setError] = useState(null);
  const { doctorID, patientID } = useParams();
  const [formData, setFormData] = useState({
    date: '',
    diagnosis: '',
    medication: '',
    filled: true,
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(`http://localhost:8000/doctor/addPrescription/${patientID}/${doctorID}`, 
        formData
      );  
      console.log('Prescription created:', data);
      
    } catch (error) {
      console.error('Error creating prescription:', error);
     
    }
  };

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
      <form onSubmit={handleSubmit}>
      <h2>Add Prescription</h2>
      <label>
        Date:
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />
      </label>
      <br />
      <label>
        Diagnosis:
        <input
          type="text"
          name="diagnosis"
          value={formData.diagnosis}
          onChange={handleChange}
          required
        />
      </label>
      <br />
      <label>
        Medication:
        <input
          type="text"
          name="medication"
          value={formData.medication}
          onChange={handleChange}
          required
        />
      </label>
      <br />
      <label>
        Filled:
        <select
          name="filled"
          value={formData.filled}
          onChange={handleChange}
          required
        >
          <option value={true}>True</option>
          <option value={false}>False</option>
        </select>
      </label>
      <br />
      <button type="submit">Submit Prescription</button>
    </form>
    </div>
  );
};

export default SelectPatient;
