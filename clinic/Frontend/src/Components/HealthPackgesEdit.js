import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Button, TextField, Typography, Grid } from '@mui/material';
import {Link as RouterLink, useParams} from 'react-router-dom';


function HealthPackges() {
  const {healthpackgesID} = useParams();
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    doctorSessionDiscount: '',
    medicineDiscount: '',
    familyMemberDiscount: '',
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
      const response = await axios.put(`http://localhost:8000/api/administrator/health-packages/${healthpackgesID}`, formData);
      console.log('Data saved:', response.data);
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };

 



  return (
    <div>
      <form onSubmit={handleSubmit}>
        <Typography variant="h4" gutterBottom>HealthPackages</Typography>
        <Grid container spacing={3} direction="column">
          <Grid item>
            <TextField label="Name" name="name" required onChange={handleChange} fullWidth />
          </Grid>
          <Grid item>
            <TextField label="Price" name="price" type="number" required onChange={handleChange} fullWidth />
          </Grid>
          <Grid item>
            <TextField label="Doctor Session Discount" name="doctorSessionDiscount" type="number" required onChange={handleChange} fullWidth />
          </Grid>
          <Grid item>
            <TextField label="Medicine Discount" name="medicineDiscount" type="number" required onChange={handleChange} fullWidth />
          </Grid>
          <Grid item>
            <TextField label="Family Member Discount" name="familyMemberDiscount" type="number" required onChange={handleChange} fullWidth />
          </Grid>
          <Grid item>
            <Button type="submit" variant="contained" color="primary">Add</Button>
          </Grid>
        </Grid>
      </form>
      
    </div>
  );
}

export default HealthPackges;
