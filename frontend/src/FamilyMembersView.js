import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, TableHead, TableBody, TableRow, TableCell, Button, Toolbar, AppBar, Grid, Container, ListItemButton, List, ListItem, ListItemText, Paper } from '@mui/material';
import { useParams, Link as RouterLink } from 'react-router-dom';
import { ExitToApp, PersonSearch } from '@mui/icons-material';

function FamilyMembersView() {
    const [familyMemberData, setFamilyMemberData] = useState([]);
    const {patientID} = useParams();
    const patientDashboard = `/patient-dashboard/${patientID}`;
    const addFamilyMember = `/patient-dashboard/${patientID}/addFamilyMember`;
    const viewDoctors = `/patient-dashboard/${patientID}/viewDoctors`;
    const viewPrescriptions = `/patient-dashboard/${patientID}/viewPrescriptions`;
    const viewAppointments = `/patient-dashboard/${patientID}/viewAppointments`;
    const linkPatient = `/patient-dashboard/${patientID}/linkPatient`;
    const viewHealthRecords = `/patient-dashboard/${patientID}/viewHealthRecords`;
    const changePassword = `/patient-dashboard/${patientID}/ChangePatientPassword`;
    const viewPackagesAndSubscriptions = `/packages-and-subscriptions/${patientID}`;

    useEffect(() => {
        axios.get(`http://localhost:8000/patient/viewRegisteredFamilyMembers/${patientID}`)
            .then(response => {
                setFamilyMemberData(response.data);
            })
            .catch(error => {
                console.error('Error fetching doctor data:', error);
            });
    }, []);

    return (
        <div style={{ overflowX: 'auto', overflowY:'auto' }}>
            <AppBar style={{ backgroundColor: '#0066ff' }}>
                <Toolbar>
                    <Button
                        color="inherit"
                        startIcon={<PersonSearch />}
                        style={{ fontSize: '16px', marginRight: 900 }}
                    >
                        View Family Members
                    </Button>
                    <Button
                    color= "inherit"
                    startIcon={<ExitToApp />}
                    component={RouterLink}
                    to={patientDashboard}
                    onMouseOver={(e) => e.currentTarget.style.color = 'white'}
                    onMouseOut={(e) => e.currentTarget.style.color = ''}
                >
                    Back
                </Button>
                </Toolbar>
            </AppBar>
            <Grid container spacing={3}>
            <Grid item xs={3}>
            <Paper style={{ backgroundColor: '#f7fcfe' , color: 'black', marginTop: '100px', marginLeft: '10px'}}>
            <List> 
                    <ListItem style={{color: 'white',fontFamily: 'Arial, sans-serif' }} >
                       <ListItemButton  style={{backgroundColor: '#000000'}}>
                          <ListItemText primary="Navigate" />
                        </ListItemButton>              
                      </ListItem>   
                      <ListItem style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={patientDashboard}>
                        <ListItemButton>
                          <ListItemText primary="Dashboard" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={addFamilyMember}>
                        <ListItemButton>
                          <ListItemText primary="Add Family Member" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink}>
                      <ListItemButton style={{backgroundColor: '#56cdf1'}}>
                          <ListItemText primary="View Family Members" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={viewDoctors}>
                        <ListItemButton>
                          <ListItemText primary="View Doctors" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={viewPrescriptions}>
                        <ListItemButton>
                          <ListItemText primary="View Perscription" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={viewAppointments}>
                        <ListItemButton>
                          <ListItemText primary="View Appointments" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem style={{color: 'black', fontFamily: 'Arial, sans-serif' }}  component={RouterLink} to={linkPatient}>
                        <ListItemButton>
                          <ListItemText primary="Link Patient" />
                        </ListItemButton>
                      </ListItem>

                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={viewHealthRecords}>
                        <ListItemButton>
                          <ListItemText primary="View Health Records" />
                        </ListItemButton>
                      </ListItem>

                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={changePassword}>
                      <ListItemButton>
                          <ListItemText primary="Change Password" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={viewPackagesAndSubscriptions}>
                      <ListItemButton>
                          <ListItemText primary="View Packages and Subscription" />
                        </ListItemButton>
                      </ListItem>
                    </List>
                  </Paper>
                
              </Grid>
              <Grid item xs={8.5}>
                <Container style={{  marginTop: '110px', backgroundColor: '#f7fcfe', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)', overflowX:'auto', maxWidth:'100%' }}>
                <Table style={{ width: '100%' }}>
                <TableHead>
                    <TableRow>
                        <TableCell><b>Member ID</b></TableCell>
                        <TableCell><b>Name</b></TableCell>
                        <TableCell><b>National ID</b></TableCell>
                        <TableCell><b>Age</b></TableCell>
                        <TableCell><b>Gender</b></TableCell>
                        <TableCell><b>Relation</b></TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {familyMemberData.map(familyMember => (
                        <TableRow key={familyMember._id}>
                            <TableCell>{familyMember._id}</TableCell>
                            <TableCell>{familyMember.name}</TableCell>
                            <TableCell>{familyMember.nationalID}</TableCell>
                            <TableCell>{familyMember.age}</TableCell>
                            <TableCell>{familyMember.gender}</TableCell>
                            <TableCell>{familyMember.relation}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
                </Container>
              </Grid>
            </Grid>
        </div>
    );
}

export default FamilyMembersView;