import React, { useState } from 'react';
import axios from 'axios';
import { Button, TextField, Typography, Grid, FormControl, InputLabel, Select, MenuItem, Container } from '@mui/material';

function PatientDoctorRegistration() {
  const [formData, setFormData] = useState({
    username: '',
    name: '',
    email: '',
    password: '',
    dateOfBirth: '',
    gender: '',
    mobileNumber: '',
    emergencyContactFullName: '',
    emergencyContactMobileNumber: '',
    medicalHistory: '',
    allergies: ''
  });

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:8000/api/Patient/register', formData);
      console.log('Data saved:', response.data);
      setError("You have successfully registered!");
    } catch (error) {
      console.error('Error saving data:', error);
      setError('Error saving data', error.response ? error.response.data : error.message);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div >
      <Container maxWidth="sm" style={{ margin: '100px auto', backgroundColor: '#f8f8f8', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)', overflowY: 'auto', maxHeight: '85vh' }}>

        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={6}>
              <TextField label="Username" name="username" required onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={6}>
              <TextField label="Name" name="name" required onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={6}>
              <TextField label="Email" name="email" type="email" required onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={6}>
              <TextField label="Password" name="password" type="password" required onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={6}>
              <TextField label="Date of Birth" name="dateOfBirth" type="date" required onChange={handleChange} fullWidth InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid item xs={6}>
              <FormControl fullWidth required >
                <Select labelId="gender-label" name="gender" onChange={handleChange} displayEmpty value={formData.gender}>
                  <MenuItem value=""><em>Select Gender</em></MenuItem>
                  <MenuItem value="male">Male</MenuItem>
                  <MenuItem value="female">Female</MenuItem>
                  <MenuItem value="other">Other</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={6}>
              <TextField label="Mobile Number" name="mobileNumber" required onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={6}>
              <TextField label="Emergency Contact Name" name="emergencyContactFullName" required onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={6}>
              <TextField label="Emergency Contact Number" name="emergencyContactMobileNumber" required onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={6}>
              <TextField label="Medical History" name="medicalHistory" required onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={6}>
              <TextField label="Allergies" name="allergies" required onChange={handleChange} fullWidth />
            </Grid>

            <Grid item xs={12}>

              <button
                type="submit"
                variant="contained"
                disabled={loading}
                style={{
                  backgroundColor: '#0066ff',
                  color: 'white',
                  padding: '15px 32px',
                  textAlign: 'center',
                  textDecoration: 'none',
                  display: 'inline-block',
                  fontSize: '16px',
                  margin: '4px 0px',
                  cursor: 'pointer',
                  transition: 'background-color 0.3s ease',
                  borderRadius: '4px',

                }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'lightblue'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#0066ff'}
              >
                {loading ? 'Registering...' : 'Register'}
              </button>
            </Grid>
          </Grid>

          {error &&
            <p style={{ color: 'blue', fontSize: '18px', marginTop: '20px' }}>
              {error}
            </p>
          }
        </form>
      </Container>

      <Container maxWidth="sm" style={{ margin: '110px auto', backgroundColor: '#f8f8f8', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)', overflowY: 'auto', maxHeight: '70vh' }}>

        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={6}>
              <TextField label="Username" name="username" required onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={6}>
              <TextField label="Name" name="name" required onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={6}>
              <TextField label="Email" name="email" type="email" required onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={6}>
              <TextField label="Password" name="password" type="password" required onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={6}>
              <TextField label="Date of Birth" name="dateOfBirth" type="date" required onChange={handleChange} fullWidth InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid item xs={6}>
              <TextField label="Hourly Rate" name="hourlyRate" type="number" required onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={6}>
              <TextField label="Affiliation (Hospital)" name="affiliation" required onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={6}>
              <TextField label="Educational Background" name="educationalBackground" required onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={6}>
              <TextField type="file" label="ID Document" name="idDocument" required onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={6}>
              <TextField type="file" label="Medical License" name="medicalLicense" required onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={6}>
              <TextField type="file" label="Medical Degree" name="medicalDegree" required onChange={handleChange} fullWidth />
            </Grid>
            <Grid item xs={12}>

              <button
                type="submit"
                variant="contained"
                disabled={loading}
                style={{
                  backgroundColor: '#0066ff',
                  color: 'white',
                  padding: '15px 32px',
                  textAlign: 'center',
                  textDecoration: 'none',
                  display: 'inline-block',
                  fontSize: '16px',
                  margin: '4px 0px',
                  cursor: 'pointer',
                  transition: 'background-color 0.3s ease',
                  borderRadius: '4px',

                }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'lightblue'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#0066ff'}
              >
                {loading ? 'Registering...' : 'Register'}
              </button>
            </Grid>
          </Grid>

          {error &&
            <p style={{ color: 'blue', fontSize: '18px', marginTop: '20px' }}>
              {error}
            </p>
          }
        </form>
      </Container>


    </div>
  );
}

export default PatientDoctorRegistration;
