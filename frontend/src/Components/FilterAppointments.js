import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import axios from 'axios';
import { AppBar, Paper, Button, Toolbar, Container, Grid, TextField, CircularProgress, ListItemButton, Drawer, List, ListItem, ListItemText } from '@mui/material';
import { AddCircleOutline, Person, LocalHospital, PersonSearch, ManageAccounts, ExitToApp } from '@mui/icons-material';
import '../Table.css';
import FilterAltIcon from '@mui/icons-material/FilterAlt';

function FilterByDateAndTime() {
  const [date, setDate] = useState('');
  const [filteredAppointments, setFilteredAppointments] = useState([]);
  const [dateFilter, setDateFilter] = useState('');
  const [error, setError] = useState(null);
  const {doctorID}=useParams();
  const [appointments, setAppointments] = useState([]);
  const DoctorDashboard = `/doctor-dashboard/${doctorID}`;
  const UpdateDoctorInfo = `/doctor-dashboard/${doctorID}/UpdateDoctorInfo`;
  const Doctor_Patient_Lists = `/doctor-dashboard/${doctorID}/Doctor_Patient_Lists`;
  const SearchPatientsbyname = `/doctor-dashboard/${doctorID}/SearchPatientsbyname`;
  const FilterAppointments = `/doctor-dashboard/${doctorID}/FilterAppointments`;
  const pathToViewAppointments = `/doctor-dashboard/${doctorID}/viewAppointments`;
  const ChangeDoctorPassword = `/doctor-dashboard/${doctorID}/ChangeDoctorPasswordForm`;
  const AddAvailableAppointments = `/doctor-dashboard/${doctorID}/AddAvailableAppointments`;
  const VideoCall = `/doctor-dashboard/${doctorID}/video`;
  const ViewFollowUpRequests = `/doctor/${doctorID}/follow-up-requests`;
  const pathToViewPrescriptionsForDoctor = `/doctor-dashboard/${doctorID}/viewDoctorPrescriptions`;

  
  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const response = await axios.get(`http://localhost:8000/doctor/viewAppointments/${doctorID}`);
        setAppointments(response.data);
      } catch (error) {
        setError(error.message);
      }
    };

    fetchAppointments();
  }, [doctorID]);

  const handleDateFilterChange = (event) => {
    setDateFilter(event.target.value);
  };
  
  const filteredAppointmentsData = appointments.filter((appointment) => {
    if (dateFilter && !appointment.date.startsWith(dateFilter)) {
      return false;
    }
    return true;
  });

  return (
    <div>
      <AppBar style={{ backgroundColor: '#0066ff' }}>
                <Toolbar>
                    <Button
                        color="inherit"
                        startIcon={<FilterAltIcon />}
                        style={{ fontSize: '18px', marginRight: 900 }}
                    >
                        Filter Appointments
                    </Button>
                    <Button
                      color= "inherit"
                      style={{ marginLeft: 250 }}
                      startIcon={<ExitToApp />}
                      component={RouterLink}
                      to={DoctorDashboard}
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
                <ListItemButton style={{ backgroundColor: '#000000', padding: '5px 10px' }}>
                  <ListItemText primary="Navigate" />
                </ListItemButton>
              </ListItem>
              <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={DoctorDashboard}>
                <ListItemButton style={{ padding: '5px 10px' }}>
                  <ListItemText primary="Dashboard" />
                </ListItemButton>
              </ListItem>
              <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }}  component={RouterLink} to={UpdateDoctorInfo}>
                <ListItemButton style={{ padding: '5px 10px' }}>
                  <ListItemText primary="Update Info" />
                </ListItemButton>
              </ListItem>

              <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }}  component={RouterLink} to={Doctor_Patient_Lists}>
                <ListItemButton style={{  padding: '5px 10px' }}>
                  <ListItemText primary="View My Patients" />
                </ListItemButton>
              </ListItem>
              <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} >
                <ListItemButton style={{ backgroundColor: '#56cdf1',padding: '5px 10px' }}>
                  <ListItemText primary="Filter Appointment" />
                </ListItemButton>
              </ListItem>
              <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={pathToViewAppointments}>
                <ListItemButton style={{ padding: '5px 10px' }}>
                  <ListItemText primary="View Appointments" />
                </ListItemButton>
              </ListItem>
              <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={ChangeDoctorPassword}>
                <ListItemButton style={{ padding: '5px 10px' }}>
                  <ListItemText primary="Change Password" />
                </ListItemButton>
              </ListItem>
              <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={pathToViewPrescriptionsForDoctor}>
                <ListItemButton style={{ padding: '5px 10px' }}>
                  <ListItemText primary="Prescriptions" />
                </ListItemButton>
              </ListItem>

              <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={VideoCall}>
                <ListItemButton style={{ padding: '5px 10px' }}>
                  <ListItemText primary="Video Call" />
                </ListItemButton>
              </ListItem>

              <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={ViewFollowUpRequests}>
                <ListItemButton style={{ padding: '5px 10px' }}>
                  <ListItemText primary="View Follow Up Requests" />
                </ListItemButton>
              </ListItem>
              <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={AddAvailableAppointments}>
                <ListItemButton style={{ padding: '5px 10px' }}>
                  <ListItemText primary="Add Available Appointments" />
                </ListItemButton>
              </ListItem>
            </List>
          </Paper>
                
              </Grid>
                <Grid item xs={8.5}>
                    <Container style={{ marginTop: '100px', backgroundColor: '#f7fcfe', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)' }}>
                    <TextField
  label="Date"
  variant="outlined"
  size="small"
  type="datetime-local"
  value={dateFilter}
  onChange={handleDateFilterChange}
  style={{
    marginRight: '16px',
    backgroundColor: '#f7fcfe', // match the background color
    borderRadius: '5px', // add some border radius
    borderColor: '#0066ff', // match the border color
  }}
  InputLabelProps={{
    shrink: true,
    style: {
      color: '#0066ff', // match the text color
      fontSize: '18px', // match the text size
    },
  }}
/>
                        <table style={{ width: '100%' }}>
                            <thead>
                                <tr>
                                    <th>Patient Name</th>
                                    <th>Date</th>
                                    <th>Location</th>
                                    <th>On site</th>
                                    <th>Status</th>
                                    <th>Type</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredAppointmentsData.map((appointment, index) => (
                                    <tr key={appointment._id} style={{ color: '#4d8aff', backgroundColor: index % 2 === 0 ? '#f7faff' : '#e6efff' }}>
                                        <td>{appointment.patientName}</td>
                                        <td>{appointment.date}</td>
                                        <td>{appointment.location}</td>
                                        <td>{appointment.onSite ? 'Yes' : 'No'}</td>
                                        <td>{appointment.status}</td>
                                        <td>{appointment.type}</td>
                                        
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </Container>
                </Grid>
            </Grid>
    </div>
  );
}

export default FilterByDateAndTime;
