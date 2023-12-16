import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, TableHead, TableBody, TableRow, TableCell,CircularProgress, Typography, Button } from '@mui/material';

function Doctors() {
    const [doctorData, setDoctorData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get('http://localhost:8000/api/adminstrator/doctors')
      .then(response => {
        setDoctorData(response.data);
      })
      .catch(error => {
        console.error('Error fetching doctor data:', error);
        setError('Error fetching doctor data. Please try again.');
      });
  }, []);

  const handleDeleteDoctor = async (DoctorId) => {
    setLoading(true);
    try {
      await axios.delete(`http://localhost:8000/adminstrator/removeDoctor/${DoctorId}`);
      setDoctorData(doctorData.filter((Doctor) => Doctor._id !== DoctorId));
    } catch (err) {
      console.error(err);
      setError('Failed to delete doctor. Please try again.');
    } finally {
      setLoading(false);
    }
  };

    return (
        <div>
                {loading && <CircularProgress style={{ margin: '20px' }} />}
                {error && <Typography color="error">{error}</Typography>}
                {doctorData.length === 0 && !loading && <Typography>No doctors available.</Typography>}
                {doctorData.length > 0 && (
                    <div style={{ overflowX: 'auto' }}>
                    <Table>
                        <TableHead>
                        <TableRow>
                            <TableCell><b>Doctor ID</b></TableCell>
                            <TableCell><b>Username</b></TableCell>
                            <TableCell><b>Name</b></TableCell>
                            <TableCell><b>Email</b></TableCell>
                            <TableCell><b>Password</b></TableCell>
                            <TableCell><b>Date of Birth</b></TableCell>
                            <TableCell><b>Hourly Rate</b></TableCell>
                            <TableCell><b>Specialty</b></TableCell>
                            <TableCell><b>Affiliation</b></TableCell>
                            <TableCell><b>Educational Background</b></TableCell>
                            <TableCell><b>Delete</b></TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                            {doctorData.map(doctor => (
                                <TableRow key={doctor._id}>
                                <TableCell>{doctor._id}</TableCell>
                                <TableCell>{doctor.username}</TableCell>
                                <TableCell>{doctor.name}</TableCell>
                                <TableCell>{doctor.email}</TableCell>
                                <TableCell>{doctor.password}</TableCell>
                                <TableCell>{doctor.dateOfBirth}</TableCell>
                                <TableCell>{doctor.hourlyRate}</TableCell>
                                <TableCell>{doctor.specialty}</TableCell>
                                <TableCell>{doctor.affiliation}</TableCell>
                                <TableCell>{doctor.educationBackground}</TableCell>
                                <TableCell>
                                        <Button
                                        variant="contained"
                                        color="secondary"
                                        onClick={() => handleDeleteDoctor(doctor._id)}
                                        disabled={loading}
                                        >
                                            Delete
                                            </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}

export default Doctors;
