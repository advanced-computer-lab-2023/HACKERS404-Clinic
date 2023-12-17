import React, { useEffect, useState } from 'react';
import axios from 'axios';
// import { styled } from '@mui/material/styles';
import { Button, Typography, Grid, Table, TableHead, TableRow, TableCell, TableBody, AppBar, Toolbar, Paper, ListItemButton, List, ListItem, ListItemText, Container, TextField } from '@mui/material';
import { AddCircleOutline, ExitToApp, CloudUpload, EditAttributes } from '@mui/icons-material';
import { useParams, Link as RouterLink } from 'react-router-dom';
// import { CloudUpload } from '@mui/icons-material';

function PatientEditInfo() {
  const { patientID } = useParams();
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

  const [file, setFile] = useState();
  const [uploadedFiles, setUploadedFiles] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:8000/patient/getUploadedFiles/${patientID}`)
      .then((res) => {
        setUploadedFiles(res.data);
      })
      .catch(error => console.error(error));
  });

  const uploadFiles = async (event) => {
    event.preventDefault();
    const form = new FormData();
    form.append('file', file);
    await axios.post(`http://localhost:8000/uploadFile/${patientID}`, form)
      .then(res => { })
      .catch(error => console.error(error));
  };

  const deleteFile = async (fileName) => {
    await axios.post(`http://localhost:8000/patient/deleteFile/${patientID}/${fileName}`)
      .then(res => { })
      .catch(error => console.error(error));
  }

  return (
    <div>
      <AppBar style={{ backgroundColor: '#0066ff' }}>
        <Toolbar>
          <Button
            color="inherit"
            style={{ fontSize: '16px', marginRight: 1100 }}
            startIcon={<EditAttributes />}


          >
            Upload/Remove Documents
          </Button>
          <Button
            color="inherit"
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
                <ListItemButton>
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
                <ListItemButton style={{ backgroundColor: '#56cdf1' }}>
                  <ListItemText primary="Upload/Remove Documents" />
                </ListItemButton>
              </ListItem>
            </List>
          </Paper>
        </Grid>
        <Grid item xs={8.5}>
          <Container style={{ marginTop: '110px', backgroundColor: '#f7fcfe', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)', overflowX: 'auto', maxWidth: '100%' }}>
            <form>
              <Grid container spacing={3} direction="column">
                <Grid item>
                  <label >Upload Document</label>
                  <TextField type="file" onChange={(e) => setFile(e.target.files[0])} fullWidth />
                  <br /><br />
                  {/* <input type='file' onChange={(e) => setFile(e.target.files[0])} /> */}
                  <button startIcon={<CloudUpload />} variant='contained' color='primary' onClick={uploadFiles} style={{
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

                  }}>Upload</button>
                  <br /><br />
                </Grid>
                <Grid>
                  {(uploadedFiles && uploadedFiles.length === 0) ? (<p>No Documents Uploaded</p>) : (
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>
                            Uploaded Documents
                          </TableCell>
                          <TableCell>
                            Remove Documents
                          </TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {uploadedFiles?.map((fileName) => (
                          <TableRow key={fileName.split("_")[0]}>
                            <TableCell>
                              {fileName.substring(fileName.indexOf("_") + 1)}
                            </TableCell>
                            <TableCell>
                              <button color='primary' variant='contained' value={fileName} onClick={e => {e.preventDefault(); deleteFile(e.target.value);}} style={{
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

                              }}>
                                Remove
                              </button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </Grid>
              </Grid>
            </form>
          </Container>
        </Grid>
      </Grid>
    </div>
  );
}

export default PatientEditInfo;
