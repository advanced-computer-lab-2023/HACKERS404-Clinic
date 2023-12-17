import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { AppBar, Toolbar, Button, Grid } from '@mui/material';
import { PersonSearch, AddCircleOutline } from '@mui/icons-material';
import { Link as RouterLink, useParams, useSearchParams } from 'react-router-dom';
import AddHealthRecords from '../AddHealthRecords';
import AddPrescription from './AddPrescriptionDoctor';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';

const SelectPatient = () => {
  const { doctorID, patientID } = useParams();
  const [searchParams] = useSearchParams();
  const patientName = searchParams.get('patientName');
  const [files, setFiles] = useState([]);
  const [medicalHistory, setMedicalHistory] = useState([]);
  const [error, setError] = useState(null);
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
        const filesResponse = await axios.get(`http://localhost:8000/patient/getUploadedFiles/${patientID}`);
        setFiles(filesResponse.data);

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
  };

  return (
    <div>
      <AppBar style={{ backgroundColor: '#0066ff' }}>
        <Toolbar>
          <Button
            color="inherit"
            startIcon={<PersonSearch />}
            style={{ fontSize: '18px', marginRight: 900 }}
          >
            Patient
          </Button>
          <Button
            color="inherit"
            style={{ marginLeft: 320 }}
            startIcon={<ExitToAppIcon />}
            component={RouterLink}
            to={`/doctor-dashboard/${doctorID}`}
            onMouseOver={(e) => e.currentTarget.style.color = 'white'}
            onMouseOut={(e) => e.currentTarget.style.color = ''}
          >
            Back
          </Button>
        </Toolbar>
      </AppBar>
      <h1>Patient Details</h1>

      <Grid container spacing={2}>
        <Grid item xs={6}>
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
        </Grid>
        <Grid item xs={6}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <AddHealthRecords patientID={patientID} />
            </Grid>
            <Grid item xs={12}>
              <AddPrescription patientID={patientID} doctorID={doctorID} />
            </Grid>
            <Grid item xs={12}>
              <Button color='primary' variant='contained' onClick={e => window.location.href = `/doctor-dashboard/${doctorID}/Doctor_Patient_Lists/${patientID}/chatWithPatient?patientName=${patientName}`}>
                Chat With Patient
              </Button>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </div>
  );
};

export default SelectPatient;
