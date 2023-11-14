import React, { useState } from 'react';
import axios from 'axios';
import { Button, TextField, Typography, Grid } from '@mui/material';

function DoctorRegistration() {
    const [formData, setFormData] = useState({
        username: '',
        name: '',
        email: '',
        password: '',
        dateOfBirth: '',
        hourlyRate: '',
        specialty: '',
        affiliation: '',
        educationBackground: '',
        
    });

    const handleChange = (event) => {
        const { name, type, value, files } = event.target;
        if (type === 'file') {
            setFormData(prevState => ({ ...prevState, [name]: files[0] }));
        } else {
            setFormData(prevState => ({ ...prevState, [name]: value }));
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        
        const data = new FormData();
        for (const key in formData) {
            if (formData[key] instanceof File || typeof formData[key] === 'string') {
                data.append(key, formData[key]);
            }
        }
        for (let [key, value] of data.entries()) {
            console.log(key, value);
        }
        try {
            console.log(data);
            const response = await axios.post('http://localhost:8000/api/Doctor/register', data);
            console.log('Data saved:', response.data);
        } catch (error) {
            console.error('Error saving data:', error.response ? error.response.data : error.message);
        }
    };

return (
    <form onSubmit={handleSubmit}>
    <Typography variant="h4" gutterBottom>Doctor Registration</Typography>
    <Grid container spacing={3} direction="column">
        <Grid item>
        <TextField label="Username" name="username" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
        <TextField label="Name" name="name" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
        <TextField label="Email" name="email" type="email" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
        <TextField label="Password" name="password" type="password" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
        <TextField label="Date of Birth" name="dateOfBirth" type="date" required onChange={handleChange} fullWidth InputLabelProps={{ shrink: true }} />
        </Grid>
        <Grid item>
        <TextField label="Hourly Rate" name="hourlyRate" type="number" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
        <TextField label="Specialty" name="specialty" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
        <TextField label="Affiliation (Hospital)" name="affiliation" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
        <TextField label="Educational Background" name="educationBackground" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
       <TextField type="file" label="ID Document" name="idDocument" required onChange={handleChange} fullWidth />
       </Grid>
      <Grid item>
      <TextField type="file" label="Medical License" name="medicalLicense" required onChange={handleChange} fullWidth />  
      </Grid>
      <Grid item>
      <TextField type="file" label="Medical Degree" name="medicalDegree" required onChange={handleChange} fullWidth />
      </Grid>
      <Grid item>
      <Button type="submit" variant="contained" color="primary">Submit Request</Button>
       </Grid>
      </Grid>
      </form>
);
}

export default DoctorRegistration;
