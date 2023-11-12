import React, { useEffect, useState } from 'react';
import axios from 'axios';
// import { styled } from '@mui/material/styles';
import { Button, TextField, Typography, Grid, Table, TableHead, TableRow, TableCell, TableBody } from '@mui/material';
import { useParams } from 'react-router-dom';
// import { CloudUpload } from '@mui/icons-material';

// const VisuallyHiddenInput = styled('input')({
//     clip: 'rect(0 0 0 0)',
//     clipPath: 'inset(50%)',
//     height: 1,
//     overflow: 'hidden',
//     position: 'absolute',
//     bottom: 0,
//     left: 0,
//     whiteSpace: 'nowrap',
//     width: 1,
//   });

function PatientEditInfo() {
  const [formData, setFormData] = useState({
    username: '',
    name: '',
    email: '',
    dateOfBirth: '',
    mobileNumber: '',
    emergencyContactFullName: '',
    emergencyContactMobileNumber: '',
    medicalHistory: '',
    allergies: ''
  });

  const { patientID } = useParams();

  const [file, setFile] = useState();
  const [uploadedFiles, setUploadedFiles] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:8000/patient/getUploadedFiles/${patientID}`)
    .then((res) => {
      setUploadedFiles(res.data);
    })
    .catch(error => console.error(error));
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const uploadFiles = async(event) => {
    const form = new FormData();
    form.append('file', file);
    await axios.post(`http://localhost:8000/uploadFile/${patientID}`, form)
    .then(res => {})
    .catch(error => console.error(error));
  };

  const deleteFile = async(fileName) => {
    await axios.post(`http://localhost:8000/patient/deleteFile/${patientID}/${fileName}`)
    .then(res => {})
    .catch(error => console.error(error));
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await axios.post('To be Decided', formData);
      console.log('Data saved:', response.data);
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Typography variant="h4" gutterBottom>Edit Your Information</Typography>
      <Grid container spacing={3} direction="column">
        <Grid item>
          <TextField label="Username" name="username" onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
          <TextField label="Name" name="name" onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
          <TextField label="Email" name="email" type="email" onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
          <TextField label="Date of Birth" name="dateOfBirth" type="date" onChange={handleChange} fullWidth InputLabelProps={{ shrink: true }} />
        </Grid>
        <Grid item>
          <TextField label="Mobile Number" name="mobileNumber" onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
          <TextField label="Emergency Contact Name" name="emergencyContactFullName" onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
          <TextField label="Emergency Contact Number" name="emergencyContactMobileNumber" onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
          <TextField label="Medical History" name="medicalHistory" onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
          <TextField label="allergies" name="allergies" onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
          <input type='file' onChange={(e) => setFile(e.target.files[0])}/>
          <Button variant='contained' color='primary' onClick={uploadFiles}>Upload</Button>
        </Grid>
        <Grid>
          {(uploadedFiles && uploadedFiles.length === 0) ? (<p>No Documents Uploaded</p>) : (
            <Table>
            <TableHead>
              <TableRow>
                <TableCell>
                  Uploaded Documents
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
                    <Button color='primary' variant='contained' value={fileName} onClick={e => deleteFile(e.target.value)}>
                      Remove
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          )}
        </Grid>
        <Grid item>
          <Button type="submit" variant="contained" color="primary">Save Changes</Button>
        </Grid>
      </Grid>
    </form>
  );
}

export default PatientEditInfo;
