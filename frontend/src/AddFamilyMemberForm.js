import React, { useState } from 'react';
import { useParams, Link as RouterLink } from 'react-router-dom';
import axios from 'axios';
import { Button, TextField, Typography, Grid, FormControl, InputLabel, Select, MenuItem, AppBar, Toolbar, Paper, ListItemButton, List, ListItem, ListItemText, Container } from '@mui/material';
import { ExitToApp } from '@mui/icons-material';

function AddFamilyMemberForm() {
  const { patientID } = useParams();
  const [formData, setFormData] = useState({
    name: '',
    nationalID: '',
    age: '',
    gender: '',
    relation: '',
  });
  const patientDashboard = `/patient-dashboard/${patientID}`;
  const addFamilyMember = `/patient-dashboard/${patientID}/addFamilyMember`;
  const viewDoctors = `/patient-dashboard/${patientID}/viewDoctors`;
  const viewPrescriptions = `/patient-dashboard/${patientID}/viewPrescriptions`;
  const viewAppointments = `/patient-dashboard/${patientID}/viewAppointments`;
  const linkPatient = `/patient-dashboard/${patientID}/linkPatient`;
  const viewHealthRecords = `/patient-dashboard/${patientID}/viewHealthRecords`;
  const changePassword = `/patient-dashboard/${patientID}/ChangePatientPassword`;
  const viewPackagesAndSubscriptions = `/packages-and-subscriptions/${patientID}`;
  const viewFamilyMembers = `/patient-dashboard/${patientID}/viewFamilyMembers`;
  const uploadRemoveDocuments = `/patient-dashboard/${patientID}/editInfo`;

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
    <div>
      <AppBar style={{ backgroundColor: '#0066ff' }}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Add Family Member
          </Typography>
          <Button
            color="inherit"
            startIcon={<ExitToApp />}
            style={{ marginLeft: 300 }}
            component={RouterLink}
            to={patientDashboard}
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
              <ListItem style={{ color: 'white', fontFamily: 'Arial, sans-serif' }} >
                <ListItemButton style={{ backgroundColor: '#000000' }}>
                  <ListItemText primary="Navigate" />
                </ListItemButton>
              </ListItem>
              <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={patientDashboard}>
                <ListItemButton>
                  <ListItemText primary="Dashboard" />
                </ListItemButton>
              </ListItem>
              <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={addFamilyMember}>
                <ListItemButton style={{ backgroundColor: '#56cdf1' }}>
                  <ListItemText primary="Add Family Member" />
                </ListItemButton>
              </ListItem>
              <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={viewFamilyMembers}>
                <ListItemButton>
                  <ListItemText primary="View Family Members" />
                </ListItemButton>
              </ListItem>
              <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={viewDoctors}>
                <ListItemButton>
                  <ListItemText primary="View Doctors" />
                </ListItemButton>
              </ListItem>
              <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={viewPrescriptions}>
                <ListItemButton>
                  <ListItemText primary="View Perscription" />
                </ListItemButton>
              </ListItem>
              <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={viewAppointments}>
                <ListItemButton>
                  <ListItemText primary="View Appointments" />
                </ListItemButton>
              </ListItem>
              <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={linkPatient}>
                <ListItemButton>
                  <ListItemText primary="Link Patient" />
                </ListItemButton>
              </ListItem>

              <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={viewHealthRecords}>
                <ListItemButton>
                  <ListItemText primary="View Health Records" />
                </ListItemButton>
              </ListItem>

              <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={changePassword}>
                <ListItemButton>
                  <ListItemText primary="Change Password" />
                </ListItemButton>
              </ListItem>
              <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={viewPackagesAndSubscriptions}>
                <ListItemButton>
                  <ListItemText primary="View Packages and Subscription" />
                </ListItemButton>
              </ListItem>
              <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={uploadRemoveDocuments}>
                <ListItemButton>
                  <ListItemText primary="Upload/Remove Documents" />
                </ListItemButton>
              </ListItem>
            </List>
          </Paper>
        </Grid>
        <Grid item xs={8.5}>
          <Container style={{ marginTop: '110px', backgroundColor: '#f7fcfe', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)', overflowX: 'auto', maxWidth: '100%' }}>
            <form onSubmit={handleSubmit}>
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
                  <button type="submit" variant="contained" color="primary" style={{
                    backgroundColor: '#56cdf1',
                    color: 'black',
                    padding: '15px 32px',
                    textAlign: 'center',
                    textDecoration: 'none',
                    display: 'inline-block',
                    fontSize: '16px',
                    margin: '4px 0px',
                    cursor: 'pointer',
                    transition: 'background-color 0.3s ease',
                    borderRadius: '4px',

                  }}>Submit Request</button>
                </Grid>
              </Grid>
            </form>
          </Container>
        </Grid>
      </Grid>
    </div>
  );
}

export default AddFamilyMemberForm;
