import React, { useEffect, useState ,setNotifications} from 'react';
import axios from 'axios';
import { AppBar,Table, Paper,Container,TableHead, List, ListItem, ListItemText,ListItemButton,TableBody, TableRow, Toolbar,TableCell, Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions,Grid } from '@mui/material';
import { AddCircleOutline, Person, LocalHospital, PersonSearch, ManageAccounts, AddShoppingCart } from '@mui/icons-material';
import { Link as RouterLink, useParams } from 'react-router-dom';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';


function ViewDoctorPatients() {
    const [doctorPatientsData, setDoctorPatientsData] = useState([]);
    const { doctorID } = useParams();
    const [nameFilter, setNameFilter] = useState('');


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
    useEffect(() => {
        axios
            .get(`http://localhost:8000/ViewMyPatients/${doctorID}`)
            .then((response) => {
                setDoctorPatientsData(response.data);
            })
            .catch((error) => {
                console.error('Error fetching doctor data:', error);
            });
    }, []);

    const handleNameFilterChange = (event) => {
        setNameFilter(event.target.value);
    };

    const filteredDoctorData = doctorPatientsData.filter((patient) => {
        if (nameFilter && !patient.name.includes(nameFilter)) {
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
                        startIcon={<PersonSearch />}
                        style={{ fontSize: '18px', marginRight: 900 }}
                    >
                        My Patients
                    </Button>
                    <Button
                      color= "inherit"
                      style={{ marginLeft: 320 }}
                      startIcon={<AddCircleOutline />}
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
                  <Paper style={{ backgroundColor: '#f7fcfe' , color: 'black', marginTop: '70px', marginLeft: '100px'}}>
                    <List> 
                    <ListItem style={{color: 'white',fontFamily: 'Arial, sans-serif' }} >
                       <ListItemButton  style={{backgroundColor: '#000000'}}>
                          <ListItemText primary="Navigate" />
                        </ListItemButton>              
                      </ListItem>   
                      <ListItem style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={DoctorDashboard}>
                        <ListItemButton>
                          <ListItemText primary="Dashboard" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={UpdateDoctorInfo}>
                        <ListItemButton>
                          <ListItemText primary="Update Info" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={Doctor_Patient_Lists}>
                        <ListItemButton style={{backgroundColor: '#56cdf1'}}>
                          <ListItemText primary="View My Patients" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={FilterAppointments}>
                        <ListItemButton>
                          <ListItemText primary="Filter Appointment" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={pathToViewAppointments}>
                        <ListItemButton>
                          <ListItemText primary="View Appointments" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem style={{color: 'black', fontFamily: 'Arial, sans-serif' }}  component={RouterLink} to={ChangeDoctorPassword}>
                        <ListItemButton>
                          <ListItemText primary="Change Password" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={VideoCall}>
                        <ListItemButton>
                          <ListItemText primary="Video Call" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={ViewFollowUpRequests}>
                      <ListItemButton >
                          <ListItemText primary="View Follow Up Requests" />
                        </ListItemButton>
                      </ListItem>
                    </List>
                  </Paper>
                
              </Grid>
                <Grid item xs={9}>
                    <Container style={{ marginTop: '7%', backgroundColor: '#f7fcfe', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)' }}>
                    <TextField
                        label="Name"
                        variant="outlined"
                        size="small"
                        value={nameFilter}
                        onChange={handleNameFilterChange}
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
                                    <th>medical History</th>
                                    
                                </tr>
                            </thead>
                            <tbody>
                                {doctorPatientsData.map((patient, index) => (
                                    <tr key={patient._id} style={{ color: '#4d8aff', backgroundColor: index % 2 === 0 ? '#f7faff' : '#e6efff' }}>
                                        <td>{patient.name}</td>
                                       <td>{patient.medicalHistory}</td>
                                        <td><Button
                                        color="primary"
                                        startIcon={<AddCircleOutline />}
                                        component={RouterLink}
                                        to={`/doctor-dashboard/${doctorID}/Doctor_Patient_Lists/${patient._id}`}
                                    >
                                        Select Patient
                                    </Button></td>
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

export default ViewDoctorPatients;
