import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { AppBar, Toolbar, Button, Container, Grid, Paper, List, ListItem, ListItemButton, ListItemText, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Box, Typography } from '@mui/material';
import { Link as RouterLink, useParams, useNavigate } from 'react-router-dom';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { ExitToApp } from '@mui/icons-material';

function HealthPackges() {
  const {healthpackgesID} = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    doctorSessionDiscount: '',
    medicineDiscount: '',
    familyMemberDiscount: '',
  });
  const [HealthPackges, setHealthPackges] = useState([]);
  const [error, setError] = useState(null);

  const fetchHealthPackges = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/view-health-packages');
      setHealthPackges(response.data);
    } catch (err) {
      setError('Error fetching HealthPackges data');
      console.error(err);
    }
  };

  useEffect(() => {
    fetchHealthPackges();
  }, []);

  const handleDeleteClick = (id) => {
    axios
      .delete(`http://localhost:8000/api/administrator/health-packages/${id}`)
      .then((response) => {
        console.log('Record deleted successfully.');
        fetchHealthPackges();
      })
      .catch((error) => {
        console.error('Error deleting record:', error);
      });
  };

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
      setTimeout(() => {
        navigate('/AdminDashboard/healthpackges');
      }, 1000);
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };

  return (
    <div>
      <AppBar style={{ backgroundColor: '#0066ff' }}>
        <Toolbar>
          <Button
            color="inherit"
            style={{ fontSize: '18px' }}
            startIcon={<AddCircleOutlineIcon />}
          >
            Edit Health Package
          </Button>
          <Button
            color="inherit"
            style={{ marginLeft: 989 }}
            startIcon={<ExitToApp />}
            component={RouterLink}
            to="/AdminDashboard/healthpackges"
            onMouseOver={(e) => e.currentTarget.style.color = 'white'}
            onMouseOut={(e) => e.currentTarget.style.color = ''}
          >
            Back
          </Button>
        </Toolbar>
      </AppBar>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
  <   Paper style={{ padding: '16px', marginTop: '160px', marginBottom: '16px', borderRadius: '15px', width: '50%' }}>
          <form onSubmit={handleSubmit}>
        <Grid container spacing={3} direction="column">
          <Grid item>
            <label htmlFor="Name" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif' }}>Name</label>
            <br />
            <TextField label="Enter the name" name="name" required onChange={handleChange} fullWidth />
          </Grid>
          <Grid item>
            <label htmlFor="Price" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif' }}>Price</label>
            <br />
            <TextField label="Enter the price" name="price" type="number" required onChange={handleChange} fullWidth />
          </Grid>
          <Grid item>
            <label htmlFor="Doctor Session Discount" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif' }}>Doctor Session Discount</label>
            <br />
            <TextField label="Enter the doctor session discount" name="doctorSessionDiscount" type="number" required onChange={handleChange} fullWidth />
          </Grid>
          <Grid item>
            <label htmlFor="Medicine Discount" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif' }}>Medicine Discount</label>
            <br />
            <TextField label="Enter the medicine discount" name="medicineDiscount" type="number" required onChange={handleChange} fullWidth />
          </Grid>
          <Grid item>
            <label htmlFor="Family Member Discount" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif' }}>Family Member Discount</label>
            <br />
            <TextField label="Enter the family member discount" name="familyMemberDiscount" type="number" required onChange={handleChange} fullWidth />
          </Grid>
          <Grid item>
            <Button 
              type="submit" 
              variant="contained" 
              style={{ 
                backgroundColor: '#56cdf1', 
                color: 'black', 
                padding: '15px 100px', 
                textAlign: 'center', 
                textDecoration: 'none', 
                display: 'inline-block', 
                fontSize: '16px', 
                margin: '4px 0px', 
                cursor: 'pointer',
                transition: 'background-color 0.3s ease',
                borderRadius: '4px',
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = 'lightblue';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = '#56cdf1';
              }}
            >
              Update Health Package
            </Button>
          </Grid>
        </Grid>
      </form>
            </Paper>
            </div>
    </div>
  );
}

export default HealthPackges;
