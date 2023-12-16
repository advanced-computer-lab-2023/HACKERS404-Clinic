import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import axios from 'axios';
import { AppBar, Paper, Button, Toolbar, Container, Grid, TextField,CircularProgress, ListItemButton , Drawer, List, ListItem, ListItemText } from '@mui/material';

import { AddCircleOutline, Person, LocalHospital,PersonSearch,ManageAccounts ,AddShoppingCart } from '@mui/icons-material';
import '../Table.css';

const ViewPharmacists = () => {
    const { doctorID } = useParams();
    const doctorDashboard = `/doctor-dashboard/${doctorID}`;
    const [pharmacists, setPharmacists] = useState([]);
    const UpdateDoctorInfo = `/doctor-dashboard/${doctorID}/UpdateDoctorInfo`;
    const Doctor_Patient_Lists = `/doctor-dashboard/${doctorID}/Doctor_Patient_Lists`;
    const FilterAppointments = `/doctor-dashboard/${doctorID}/FilterAppointments`;
    const pathToViewAppointments = `/doctor-dashboard/${doctorID}/viewAppointments`;
    const ChangeDoctorPassword = `/doctor-dashboard/${doctorID}/ChangeDoctorPasswordForm`;
    const VideoCall = `/doctor-dashboard/${doctorID}/video`;
    const ViewFollowUpRequests = `/doctor/${doctorID}/follow-up-requests`;

    useEffect(() => {
        const getPharmacists = async () => {
            await axios.get(`http://localhost:8000/getAllPharmacists`)
            .then((response) => {
                setPharmacists(response.data);
                console.log(pharmacists);
            })
            .catch((error) => console.error(error));
        };
        getPharmacists();
    }, []);

    const redirectToChatWithPharmacist = async(pharmacistUserId, pharmacistid) => {
      console.log(`Came here with ${pharmacistUserId} and ${pharmacistid}`);
      let doctorUserID;
      await axios.get(`http://localhost:8000/getDoctorUserID/${doctorID}`)
      .then((response) => {
        doctorUserID = response.data.doctorUserID;
      })
      .catch((error) => console.error(error));
      window.location.href = `/doctor-dashboard/${doctorID}/viewPharmacists/chatWithPharmacist/${doctorUserID}/${pharmacistUserId}/${pharmacistid}`;
    };

    return (
        <div>
            <AppBar style={{ backgroundColor: '#0066ff' }}>
                <Toolbar>
                    <Button
                        color="inherit"
                        startIcon={<PersonSearch />}
                        style={{ fontSize: '18px', marginRight: 900 }}
                    >
                        Pharmacists
                    </Button>
                    <Button
                    color= "inherit"
                    startIcon={<AddCircleOutline />}
                    component={RouterLink}
                    to={doctorDashboard}
                    onMouseOver={(e) => e.currentTarget.style.color = 'white'}
                    onMouseOut={(e) => e.currentTarget.style.color = ''}
                >
                    Back
                </Button>
                </Toolbar>
            </AppBar>
            <Grid container spacing={12}>
            <Grid item xs={2}>
            <Paper style={{ backgroundColor: '#f7fcfe' , color: 'black', marginTop: '80px', marginLeft: '10px'}}>
            <List> 
                    <ListItem style={{color: 'white',fontFamily: 'Arial, sans-serif' }} >
                       <ListItemButton  style={{backgroundColor: '#000000'}}>
                          <ListItemText primary="Navigate" />
                        </ListItemButton>              
                      </ListItem>   
                      <ListItem style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={doctorDashboard}>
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
                        <ListItemButton>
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
                      <ListItemButton>
                          <ListItemText primary="View Follow Up Requests" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink}>
                      <ListItemButton style={{backgroundColor: '#56cdf1'}}>
                          <ListItemText primary="Pharmacists" />
                        </ListItemButton>
                      </ListItem>
                    </List>
                  </Paper>
                
              </Grid>

              <Grid item xs={9}>
                <Container  style={{  marginTop: '7%', backgroundColor: '#f7fcfe', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)', overflowX:'auto', maxWidth:'100%' }}>       
                <table style={{ width: '100%' }}>
                    <thead>
                      <tr >
                        <th >Name</th>
                        <th >Email</th>
                        <th >Hourly Rate</th>
                        <th >Affiliation</th>
                        <th >Action</th>
                      </tr>
                    </thead>
                    <tbody>
                    {pharmacists.map((pharmacist, index) => (
                          <tr key={pharmacist._id} style={{ color:'#4d8aff' , backgroundColor: index % 2 === 0 ? '#f7faff' : '#e6efff' }}>
                            <td >{pharmacist.name}</td>
                            <td >{pharmacist.email}</td>
                            <td >{pharmacist.hourlyRate}</td>
                            <td >{pharmacist.affiliation}</td>
                            <td >
                            <button 
                        type="submit" 
                        style={{  cursor: 'pointer',
                        transition: 'background-color 0.3s ease',alignContent: 'center' ,backgroundColor: '#0000ff', color: 'white', borderRadius: '4px',     padding: '15% 15%' }} 
                       
                        onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'lightblue'}
                        onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#0000ff'}
                        onClick={() => {redirectToChatWithPharmacist(pharmacist.userData, pharmacist._id);}}

                    >
                        Chat
                    </button>
                             
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </Container>
              </Grid>
            </Grid>
        </div>
    );
};

export default ViewPharmacists;