import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Button, TextField, Typography, Grid } from '@mui/material';

function HealthPackges() {

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    doctorSessionDiscount: '',
    medicineDiscount: '',
    familyMemberDiscount: '',
  });
  const [healthPackages, setHealthPackages] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHealthPackages = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/administrator/health-packages');
        setHealthPackages(response.data);
      } catch (err) {
        setError('Error fetching HealthPackages data');
        console.error(err);
      }
    };

    fetchHealthPackages();
  }, []);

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
      const response = await axios.put('http://localhost:8000/api/administrator/health-packages', formData);
      console.log('Data saved:', response.data);
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };

  const deleteRecordById = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/api/administrator/health-packages/${id}`);
      console.log('Record deleted successfully.');
    } catch (error) {
      console.error('Error deleting record:', error);
    }
  };

  const handleDeleteClick = (id) => {
    deleteRecordById(id);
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
      <div style={{ overflowX: 'auto' }}>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Price</th>
              <th>Doctor Session Discount</th>
              <th>Medicine Discount</th>
              <th>Family Member Discount</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {healthPackages.map((healthPackage) => (
              <tr key={healthPackage._id}>
                <td>{healthPackage._id}</td>
                <td>{healthPackage.name}</td>
                <td>{healthPackage.price}</td>
                <td>{healthPackage.doctorSessionDiscount}</td>
                <td>{healthPackage.medicineDiscount}</td>
                <td>{healthPackage.familyMemberDiscount}</td>
                <td>
                  <Button variant="contained" color="secondary" onClick={() => handleDeleteClick(healthPackage._id)}>Delete</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default HealthPackges;
