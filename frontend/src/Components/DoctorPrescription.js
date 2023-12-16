import React, { useState, useEffect } from "react";
import axios from "axios";
import { AppBar, Paper, Button, Toolbar, Container, Grid, TextField,CircularProgress, ListItemButton , Drawer, List, ListItem, ListItemText } from '@mui/material';

import { AddCircleOutline, Person, LocalHospital,PersonSearch,ExitToApp ,AddShoppingCart } from '@mui/icons-material';
import { useParams, Link as RouterLink } from "react-router-dom";

  const Prescriptions = () => {
    const [prescriptions, setPrescriptions] = useState([]);
    const [searchDate, setSearchDate] = useState("");
    const {doctorID} = useParams();
    const [error, setError] = useState(null);

    const pathToSelectPrescription = `/doctor-dashboard/${doctorID}/selectPrescription`;
    const pathToDoctorDashboard = `/doctor-dashboard/${doctorID}`;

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
      // Fetch the list of prescriptions from the backend API.
      axios.get(`http://localhost:8000/doctor/viewPrescriptionsForDoctor/${doctorID}`).then(response => {
        setPrescriptions(response.data);
      }).catch(error => {
        console.error("error fetching data:", error)
      });
    }, [doctorID]);

  
  const handleSearch = (event) => {
    setSearchDate(event.target.value);
  }

  // const handleShowFilled = (event) => {
  //   setShowFilled(event.target.value);
  // }

  // const handleSearchDoctor = (event) => {
  //   setSearchDoctor(event.target.value);
  // }

  // const filteredPrescriptions = prescriptions.filter(prescription => {
  //   if (showFilled === "all") {
  //     return true;
  //   } else if (showFilled === "filled") {
  //     return prescription.filled;
  //   } else {
  //     return !prescription.filled;
  //   }
  // }).filter(prescription => prescription.date === searchDate)
  //   .filter(prescription => prescription.doctorID.toLowerCase().includes(searchDoctor.toLowerCase()));

  return (
    <div>

      
      
     <AppBar style={{ backgroundColor: '#0066ff' }}>
       <Toolbar>
         <Button
           color="inherit"
           startIcon={<PersonSearch />}
           style={{ fontSize: '18px', marginRight: 900 }}
         >
         Prescription Information
         </Button>
 
         <Button
           color= "inherit"
           style={{ marginLeft: 170 }}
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
 
     <Grid container spacing={3}>
     <Grid item xs={3}>
                  <Paper style={{ backgroundColor: '#f7fcfe' , color: 'black', marginTop: '100px', marginLeft: '10px'}}>
                    <List> 
                    <ListItem style={{color: 'white',fontFamily: 'Arial, sans-serif' }} >
                       <ListItemButton  style={{backgroundColor: '#000000', padding: '5px 10px'}}>
                          <ListItemText primary="Navigate" />
                        </ListItemButton>              
                      </ListItem>   
                      <ListItem style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={DoctorDashboard}>
                        <ListItemButton style={{padding: '5px 10px'}}>
                          <ListItemText primary="Dashboard" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={UpdateDoctorInfo}>
                        <ListItemButton style={{padding: '5px 10px'}}>
                          <ListItemText primary="Update Info" />
                        </ListItemButton>
                      </ListItem>

                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={Doctor_Patient_Lists}>
                        <ListItemButton style={{padding: '5px 10px'}}>
                          <ListItemText primary="View My Patients" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={FilterAppointments}>
                        <ListItemButton style={{padding: '5px 10px'}}>
                          <ListItemText primary="Filter Appointment" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={pathToViewAppointments}>
                        <ListItemButton style={{padding: '5px 10px'}}>
                          <ListItemText primary="View Appointments" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem style={{color: 'black', fontFamily: 'Arial, sans-serif' }}  component={RouterLink} to={ChangeDoctorPassword}>
                        <ListItemButton style={{padding: '5px 10px'}}>
                          <ListItemText primary="Change Password" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem style={{color: 'black', fontFamily: 'Arial, sans-serif' }}  >
                        <ListItemButton style={{backgroundColor: '#56cdf1', padding: '5px 10px'}}>
                          <ListItemText primary="Prescriptions" />
                        </ListItemButton>
                      </ListItem>

                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={VideoCall}>
                        <ListItemButton style={{padding: '5px 10px'}}>
                          <ListItemText primary="Video Call" />
                        </ListItemButton>
                      </ListItem>

                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={ViewFollowUpRequests}>
                      <ListItemButton style={{padding: '5px 10px'}}>
                          <ListItemText primary="View Follow Up Requests" />
                        </ListItemButton>
                      </ListItem>
                      <ListItem  style={{color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={AddAvailableAppointments}>
                        <ListItemButton style={{padding: '5px 10px'}}>
                          <ListItemText primary="Add Available Appointments" />
                        </ListItemButton>
                      </ListItem>
                    </List>
                  </Paper>
                
              </Grid>
 
               <Grid item xs={8.5}>
               <Container  style={{ maxWidth: '2000px' ,marginTop: 100, marginRight: 30, backgroundColor: '#f7fcfe', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)' }}>       
 
                     <table style={{  marginRight: 10}}>
                       <thead>
                         <tr>
                           <th>Patient</th>
                           <th>Doctor</th>
                           <th>Date</th>
                           <th>Diagnosis</th>
                           <th>Medication</th>
                           <th>Filled</th>
                    
                           <th>Action</th>
                          
                         </tr>
                       </thead>
                    
                       <tbody>
                         {prescriptions.map((prescription, index) => (
                           <tr key={prescription._id}   style={{color:'#4d8aff' , backgroundColor: index % 2 === 0 ? '#f7faff' : '#e6efff' }}> 
                             <td>{prescription.patientName}</td>
                             <td>{prescription.doctorName}</td>
                             <td>{prescription.date}</td>
                             <td>{prescription.diagnosis}</td>
                            <td>
                            {prescription.medication.map((medication, index) => (
                                <div key={index}>
                                  <div>Medicine: {medication.medicine}</div>
                                  <div>Dosage: {medication.dosage}</div>
                                </div>
                              ))}
                            </td>
                            <td>
                            {prescription.filled ? "Yes" : "No"}
                            </td>
                            
                             <td>
                             <Button
                              color="primary"
                              startIcon={<AddCircleOutline />}
                              component={RouterLink}
                              to={`/doctor-dashboard/${doctorID}/selectPrescription/${prescription._id}`}
                            >
                              Select Prescription
                            </Button>
                              </td>
                           </tr>
                         ))}
                       </tbody>
                     </table>
                     </Container>
               </Grid>
               </Grid>
               {error && <p style={{ color: 'blue', fontSize: '18px', marginTop: '20px' }}>{error}</p>}
 
     </div>
     
  );
};
export default Prescriptions;