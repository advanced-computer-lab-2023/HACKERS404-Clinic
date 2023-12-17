import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { AppBar, Toolbar, Button, Container, Grid, Paper, List, ListItem, ListItemButton, ListItemText, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Box, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { ExitToApp } from '@mui/icons-material';
import { useParams } from 'react-router-dom';





function HealthPackges() {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    doctorSessionDiscount: '',
    medicineDiscount: '',
    familyMemberDiscount: '',
  });
  const { adminid } = useParams();
  const [HealthPackges, setHealthPackges] = useState([]);
  const [error, setError] = useState(null);
  const admindashboard = `/AdminDashboard/${adminid}`;
  const healthpackges = `/AdminDashboard/healthpackges`;
  const changepassword = `/AdminDashboard/${adminid}/ChangePasswordforadmin`;
  const Adminstrator = `/AdminDashboard/${adminid}/adminstrator`;
  const Patient = `/AdminDashboard/${adminid}/patient`;
  const DoctorRegistration= '/admin/doctor-registrations';
  const Doctor='/admin/doctors';
  const AdminTable = `/AdminDashboard/${adminid}/admintable`;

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
      const response = await axios.post('http://localhost:8000/api/administrator/health-packages', formData);
      console.log('Data saved:', response.data);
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
            Health Packages
          </Button>

          <Button
            color="inherit"
            style={{ marginLeft: 1025 }}
            startIcon={<ExitToApp />}
            component={RouterLink}
            to={admindashboard}
            onMouseOver={(e) => e.currentTarget.style.color = 'white'}
            onMouseOut={(e) => e.currentTarget.style.color = ''}
          >
            Back
          </Button>
        </Toolbar>
      </AppBar>
      <Grid container spacing={12}>
        <Grid item xs={3}>
          <Paper style={{ backgroundColor: '#f7fcfe', color: 'black', marginTop: '100px', marginLeft: '10px' }}>
          <List> 
                        <ListItem style={{color: 'white',fontFamily: 'Arial, sans-serif' }} >
                           <ListItemButton  style={{backgroundColor: '#000000'}}>
                              <ListItemText primary="Navigate" />
                            </ListItemButton>              
                          </ListItem>   
                          
    
                          <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={admindashboard}>
                            <ListItemButton>
                              <ListItemText primary="Dashboard" />
                            </ListItemButton>
                          </ListItem>

                          <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }}component={RouterLink} to={Adminstrator}>
                            <ListItemButton> 
                              <ListItemText primary="Adminstrator" />
                            </ListItemButton>
                          </ListItem>
                          <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }}component={RouterLink} to={Patient} >
                            <ListItemButton >
                              <ListItemText primary="Patient" />
                            </ListItemButton>
                          </ListItem>
                          <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }}component={RouterLink} to={AdminTable} >
                            <ListItemButton >
                              <ListItemText primary="Admin" />
                            </ListItemButton>
                          </ListItem>
                          <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={Doctor}>
                                <ListItemButton>
                                    <ListItemText primary="Doctor" />
                                </ListItemButton>
                            </ListItem>
                            <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={healthpackges}>
                            <ListItemButton style={{backgroundColor: '#56cdf1'}}>
                              <ListItemText primary="HealthPackges" />
                            </ListItemButton>
                          </ListItem>
                            <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={DoctorRegistration}>
                                <ListItemButton>
                                    <ListItemText primary="Doctor Registration" />
                                </ListItemButton>
                            </ListItem>
    
                           
                          <ListItem style={{color: 'black', fontFamily: 'Arial, sans-serif' }}  component={RouterLink} to={changepassword}>
                            <ListItemButton >
                              <ListItemText primary="Change Password" />
                            </ListItemButton>
                          </ListItem>
                          
                        </List>
          </Paper>
        </Grid>
        <Grid item xs={8.5}>
          <Container style={{ marginTop: '100px', backgroundColor: '#f7fcfe', padding: '2em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)' }}>
            <table style={{ width: '100%' }}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Doctor Session Discount</th>
                  <th>Medicine Discount</th>
                  <th>Family Member Discount</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {HealthPackges.map((HealthPackges, index) => (
                  <tr key={HealthPackges._id} style={{ color: '#4d8aff', backgroundColor: index % 2 === 0 ? '#f7faff' : '#e6efff' }}>
                    <td>{HealthPackges.name}</td>
                    <td>{HealthPackges.price}</td>
                    <td>{HealthPackges.doctorSessionDiscount}</td>
                    <td>{HealthPackges.medicineDiscount}</td>
                    <td>{HealthPackges.familyMemberDiscount}</td>
                    <td>
  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
    <RouterLink to={"/AdminDashboard/healthpackges/edit/"+HealthPackges._id}>
      <button
        type="button"
        style={{
          cursor: 'pointer',
          transition: 'background-color 0.3s ease',
          alignContent: 'center',
          backgroundColor: '#1976D2', // Blue color for edit
          color: 'white',
          borderRadius: '4px',
          padding: '10px 30px', // Adjust the padding to change the height and width of the button
          marginRight: '5px' // Add some margin to the right
        }}
        onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#2196F3'} // Lighter blue on hover
        onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#1976D2'}
      >
        Edit
      </button>
    </RouterLink>

    <button
      type="button"
      style={{
        cursor: 'pointer',
        transition: 'background-color 0.3s ease',
        alignContent: 'center',
        backgroundColor: '#f44336', // Red color for delete
        color: 'white',
        borderRadius: '4px',
        padding: '10px 30px' // Adjust the padding to change the height and width of the button
      }}
      onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'lightblue'}
      onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#f44336'}
      onClick={(e) => { e.preventDefault(); handleDeleteClick(HealthPackges._id)}}
    >
      Delete
    </button>
  </div>
</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Container>
          <Paper style={{ padding: '16px', marginTop: '16px', marginBottom: '16px', borderRadius: '15px' }}>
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
    <button 
  type="submit" 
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
  onClick={(e) => {
    e.currentTarget.style.backgroundColor = 'lightblue';
    setTimeout(() => {
      window.location.reload();
    }, 100); // 1500 milliseconds = 1.5 seconds
  }}
>
  Add Health Package
</button>
    </Grid>
  </Grid>
</form>
    </Paper>
        </Grid>
      </Grid>
    </div>
  );
}

export default HealthPackges;