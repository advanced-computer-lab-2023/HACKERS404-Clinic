import React, { useState } from 'react';
import axios from 'axios';
import { TextField, Button, Typography, Container, Grid ,Checkbox,FormControlLabel} from '@mui/material';

function AddPrescription({ patientID, doctorID }) {
  const [date, setDate] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [medicine, setMedicine] = useState('');
  const [dosage, setDosage] = useState('');
  const [filled, setFilled] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleDateChange = (event) => {
    setDate(event.target.value);
  };

  const handleDiagnosisChange = (event) => {
    setDiagnosis(event.target.value);
  };

  const handleMedicineChange = (event) => {
    setMedicine(event.target.value);
  };

  const handleDosageChange = (event) => {
    setDosage(event.target.value);
  };

  const handleFilledChange = (event) => {
    setFilled(event.target.checked);
  };

  const handleAddPrescription = async (event) => {
    event.preventDefault(); 

    try {
      const response = await axios.post(`http://localhost:8000/doctor/addPrescription/${patientID}/${doctorID}`, {
        date,
        diagnosis,
        medication: 
          {
            medicine,
            dosage,
          },
        filled,
      });

      if (response.status === 201) {
        console.log(response.data);
      } else {
        setError('Failed to add prescription');
      }
    } catch (error) {
      // Handle network or other errors
      setError('Failed to add prescription');
      console.error('Error:', error);
    }
  };

  return (
    
      <Grid item xs={6}>
        <Container maxWidth="sm" style={{ marginTop: -400, marginLeft: -120, backgroundColor: '#f7fcfe', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)' }}>
      <h2>Add Prescription</h2>
      <form onSubmit={handleAddPrescription}>
      <Grid container spacing={3} direction="column">
      <Grid item>
        <label htmlFor="password" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif' }}>Date</label>
        <br></br>
        <TextField label="Date" type="date" fullWidth value={date} onChange={handleDateChange}/>
      </Grid>
      <Grid item>
        <label htmlFor="password" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif' }}>Diagnosis</label>
        <br></br>
        <TextField label="Diagnosis" fullWidth value={diagnosis}  onChange={handleDiagnosisChange}/>
      </Grid>
      <Grid item>
        <label htmlFor="password" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif' }}>Medicine</label>
        <br></br>
        <TextField label="Medicine"  fullWidth     value={medicine}      onChange={handleMedicineChange}/>
      </Grid>
      <Grid item>
        <label htmlFor="password" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif' }}>Dosage</label>
        <br></br>
        <TextField label="Dosage"   fullWidth  value={dosage}  onChange={handleDosageChange}
        />
      </Grid>
      <FormControlLabel
          control={<Checkbox checked={filled} onChange={handleFilledChange} />}
          label="Filled"
        />
        <Grid item>
        <Button
                type="submit"
                disabled={loading}
                variant="contained"
                color="primary"
                style={{
                  padding: '15px 32px',
                  textAlign: 'center',
                  textDecoration: 'none',
                  display: 'inline-block',
                  fontSize: '16px',
                  margin: '4px 0px',
                  borderRadius: '4px',
                }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'lightblue'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#1976D2'}
              >
                {loading ? 'Adding' : 'Add Pescription'}
              </Button>
              </Grid>
        </Grid>
      </form>
      {error && <p>Error: {error}</p>}
      </Container>
      </Grid>
    
  );
}

export default AddPrescription;