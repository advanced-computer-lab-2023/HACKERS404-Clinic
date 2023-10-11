import React, { useState } from 'react';
import axios from 'axios';
import { Button, TextField, Typography, Grid } from '@mui/material';

function PharmacistRegistration() {
const [formData, setFormData] = useState({
    username: '',
    name: '',
    email: '',
    password: '',
    dateOfBirth: '',
    hourlyRate: '',
    sepcialty: '',
    affiliation: '',
    educationalBackground: '',
});

const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      // Replace the URL with your API endpoint
      const response = await axios.post('http://localhost:8000/api/Doctor/register', formData);
      console.log('Data saved:', response.data);
      // Handle success (e.g., display a success message, redirect user, etc.)
    } catch (error) {
      console.error('Error saving data:', error);
      // Handle error (e.g., display an error message, etc.)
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
        <TextField label="Date of Birth" name="dateofBirth" type="date" required onChange={handleChange} fullWidth InputLabelProps={{ shrink: true }} />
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
        <Button type="submit" variant="contained" color="primary">Submit Request</Button>
        </Grid>
    </Grid>
    </form>
);
}

export default PharmacistRegistration;
