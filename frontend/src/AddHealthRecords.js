import React, { useState } from 'react';
import axios from 'axios';
import { TextField, Button, Typography, Container, Grid } from '@mui/material';

function AddHealthRecords({ patientID }) {
  const [formData, setFormData] = useState({
    medicalHistory: '',
  });
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleAddHealthRecords = async (event) => {
    event.preventDefault(); // Prevent form submission
  
    try {
      setLoading(true);
  
      console.log('Submitting request:', formData); // Add this log
  
      const response = await axios.put(`http://localhost:8000/doctor/addHealthRecords/${patientID}`, {
        medicalHistory: formData.medicalHistory,
      });
  
      console.log('Response:', response); // Add this log
  
      if (response.status === 200) {
        setSuccessMessage('Health Record Added successfully');
        setErrorMessage('');
        // Additional logic, e.g., show a success message, reset the form, etc.
      } else if (response.status === 404) {
        setErrorMessage('Patient not found');
      } else {
        setError('Failed to add health records');
        setSuccessMessage('');
        setErrorMessage('Failed to Add healthRecord');
      }
    } catch (error) {
      setErrorMessage('Failed to add health records');
      setSuccessMessage('');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Grid item xs={6}>
      <Container maxWidth="sm" style={{ marginTop: 100, marginLeft: 350, backgroundColor: '#f7fcfe', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)' }}>
        <form onSubmit={handleAddHealthRecords}>
          <Grid container spacing={3} direction="column">
            <Grid item>
              <label htmlFor="password" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif' }}>HealthRecords</label>
              <br></br>
              <TextField label="Enter HealthRecords" name="medicalHistory" type="text" required onChange={handleChange} fullWidth />
            </Grid>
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
                {loading ? 'Adding' : 'Add healthRecords'}
              </Button>
            </Grid>
          </Grid>
        </form>
        <div>
          {successMessage && <p style={{ color: 'blue', fontSize: '18px', marginTop: '20px' }}>{successMessage}</p>}
          {errorMessage && <p style={{ color: 'blue', fontSize: '18px', marginTop: '20px' }}>{errorMessage}</p>}
        </div>
      </Container>
    </Grid>
  );
}

export default AddHealthRecords;
