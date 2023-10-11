import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Button, TextField, Typography, Grid, FormControl, InputLabel, Select, MenuItem } from '@mui/material';

function AddFamilyMemberForm() {
    const {patientID} = useParams();
    const [formData, setFormData] = useState({
        name: '',
        nationalID: '',
        age: '',
        gender: '',
        relation: '',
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
      const response = await axios.post(`http://localhost:8000/patient/addFamilyMember/${patientID}`, formData);
      console.log('Data saved:', response.data);
      // Handle success (e.g., display a success message, redirect user, etc.)
    } catch (error) {
      console.error('Error saving data:', error);
      // Handle error (e.g., display an error message, etc.)
    }
  };

return (
    <form onSubmit={handleSubmit}>
    <Typography variant="h4" gutterBottom>Add Family Member</Typography>
    <Grid container spacing={3} direction="column">
        <Grid item>
        <TextField label="Name" name="name" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
        <TextField label="National ID" name="nationalID" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
        <TextField label="Age" name="age" type="number" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
          <FormControl fullWidth required>
            <InputLabel id="gender-label">Gender</InputLabel>
            <Select labelId="gender-label" name="gender" onChange={handleChange} displayEmpty value={formData.gender}>
              <MenuItem value=""><em>Select</em></MenuItem>
              <MenuItem value="male">Male</MenuItem>
              <MenuItem value="female">Female</MenuItem>
              <MenuItem value="other">Other</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item>
          <FormControl fullWidth required>
            <InputLabel id="relation-label">Relation</InputLabel>
            <Select labelId="relation-label" name="relation" onChange={handleChange} displayEmpty value={formData.relation}>
              <MenuItem value="Husband">Husband</MenuItem>
              <MenuItem value="Wife">Wife</MenuItem>
              <MenuItem value="Son">Son</MenuItem>
              <MenuItem value="Daughter">Daughter</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item>
        <Button type="submit" variant="contained" color="primary">Submit Request</Button>
        </Grid>
    </Grid>
    </form>
);
}

export default AddFamilyMemberForm;
