import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link as RouterLink, useParams } from 'react-router-dom';
function HealthRecords() {
  //const [patientID, setPatientID] = useState(''); // State to store patient ID
  const [healthRecords, setHealthRecords] = useState(''); // State to store health records
  const [error, setError] = useState(''); // State to handle errors
  const { patientID } = useParams();
  const pathToPatientDashboard = `/patient-dashboard/${patientID}`;   
    useEffect(() => {
        axios
            .get(`http://localhost:8000/patient/viewHealthRecords/${patientID}`)
            .then((response) => {
                setDoctorPatientsData(response.data);
            })
            .catch((error) => {
                console.error('Error fetching doctor data:', error);
            });
    }, []);

    return (
        <div>
          <h1>My Health Records</h1>
            <div style={{ overflowX: 'auto' }}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>
                                <b>Health Records</b>
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {doctorPatientsData.map((patient) => (
                            <TableRow key={patient._id}>
                                <TableCell>{patient.medicalHistory}</TableCell>

                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
            <Button color="primary" component={RouterLink} to={pathToPatientDashboard}>
            Back
        </Button>
        </div>
        
    );
}


export default HealthRecords;
