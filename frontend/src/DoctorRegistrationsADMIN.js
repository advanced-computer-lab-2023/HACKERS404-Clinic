import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom'; // Correctly import useParams
import { Container, TextField, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, Box, Grid, List, ListItem, ListItemButton, ListItemText } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';


function DoctorRegistrationsADMIN() {
    const { adminid } = useParams();
    const [doctors, setDoctors] = useState([]);
    const [doctorMarkup, setDoctorMarkup] = useState('');
 
    const AdminDashboard = `/AdminDashboard/${adminid}`;
    const admindashboard = `/AdminDashboard/${adminid}`;
    const healthpackges = `/AdminDashboard/healthpackges`;
    const changepassword = `/AdminDashboard/${adminid}/ChangePasswordforadmin`;
    const Adminstrator = `/AdminDashboard/${adminid}/adminstrator`;
    const Patient = `/AdminDashboard/${adminid}/patient`;
    const DoctorRegistration= '/admin/doctor-registrations';
    const Doctor='/admin/doctors';
    const RemoveUser='/admin/remove-user';
    const AdminTable = `/AdminDashboard/${adminid}/admintable`;
    useEffect(() => {
        const fetchUnapprovedDoctors = async () => {
            try {
                const response = await axios.get('http://localhost:8000/api/adminstrator/unapproved-doctors');
                setDoctors(response.data);
            } catch (error) {
                console.error('Error fetching unapproved doctors:', error);
            }
        };
        fetchUnapprovedDoctors();
    }, []);

    const handleApprove = async (id) => {
        try {
            await axios.put(`http://localhost:8000/api/adminstrator/approve-doctor/${id}`, { markup: doctorMarkup });
            setDoctors(doctors.filter(doctor => doctor._id !== id));
            setDoctorMarkup('');
        } catch (error) {
            console.error('Error approving doctor:', error);
        }
    };

    const handleReject = async (id) => {
        try {
            await axios.put(`http://localhost:8000/api/adminstrator/reject-doctor/${id}`);
            setDoctors(doctors.filter(doctor => doctor._id !== id));
        } catch (error) {
            console.error('Error rejecting doctor:', error);
        }
    };

    return (
        <Container style={{ marginTop: '4em' }}>
        <Typography variant="h4" style={{ marginBottom: '1em' }}>Doctor Registrations</Typography>
        <TableContainer component={Paper}>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>Name</TableCell>
                        <TableCell>Email</TableCell>
                        <TableCell>Specialty</TableCell>
                        <TableCell>Actions</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {doctors.map(doctor => (
                        <TableRow key={doctor._id}>
                            <TableCell>{doctor.name}</TableCell>
                            <TableCell>{doctor.email}</TableCell>
                            <TableCell>{doctor.specialty}</TableCell>
                            <TableCell>
                                <Box display="flex" justifyContent="space-between">
                                    <TextField 
                                        fullWidth
                                        variant="outlined"
                                        margin="normal"
                                        label="Markup" 
                                        value={doctorMarkup} 
                                        onChange={(e) => setDoctorMarkup(e.target.value)} 
                                    />
                                    <Button variant="contained" color="primary" onClick={() => handleApprove(doctor._id)}>
                                        Approve
                                    </Button>
                                    <Button variant="contained" color="secondary" onClick={() => handleReject(doctor._id)}>
                                        Reject
                                    </Button>
                                </Box>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
        <Grid container spacing={12}>
                <Grid item xs={2}>
                    <Paper style={{ backgroundColor: '#f7fcfe', color: 'black', marginTop: '-220px', marginLeft: '-220px', marginRight: '140px' }}>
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

                  <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={RemoveUser   }>
                    <ListItemButton>
                      <ListItemText primary="Remove User" />
                    </ListItemButton>
                  </ListItem>

                  <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} >
                    <ListItemButton style={{backgroundColor: '#56cdf1'}}>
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
                    <ListItemButton>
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
            </Grid>
        </Container>
    );
    }

export default DoctorRegistrationsADMIN;
