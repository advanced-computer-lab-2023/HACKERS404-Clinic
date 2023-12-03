import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { Table, TableHead, TableBody, TableRow, TableCell, Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';


function ViewFollowUpRequestsDoctor() {
    const [appointments, setAppointments] = useState([]);
    const { doctorID } = useParams();

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const response = await axios.get(`http://localhost:8000/doctor/viewAppointments/${doctorID}`);
                const followUpAppointments = response.data.filter(appointment => appointment.type === 'Follow Up');
                setAppointments(followUpAppointments);
            } catch (error) {
                console.error('Error fetching appointments:', error);
            }
        };
    
        fetchAppointments();
    }, []);

    const handleAccept = async (id) => {
        try {
            await axios.put(`http://localhost:8000/doctor/acceptFollowUp/${id}`);
            window.location.reload();
        } catch (error) {
            console.error('Error accepting follow-up:', error);
        }
    };
    
    const handleReject = async (id) => {
        try {
            await axios.put(`http://localhost:8000/doctor/revokeFollowUp/${id}`);
            window.location.reload();
        } catch (error) {
            console.error('Error rejecting follow-up:', error);
        }
    };

    return (
        <div>
            <div style={{ overflowX: 'auto' }}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>
                                <b>Patient Name</b>
                            </TableCell>
                            <TableCell>
                                <b>Date</b>
                            </TableCell>
                            <TableCell>
                                <b>Status</b>
                            </TableCell>
                            <TableCell>
                                <b>Type</b>
                            </TableCell>
                            <TableCell colSpan={2} align="center">
                                <b>Actions</b>
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {appointments.length > 0 ? (
                            appointments.map(appointment => (
                                <TableRow key={appointment._id}>
                                    <TableCell>{appointment.patientName}</TableCell>
                                    <TableCell>{appointment.date}</TableCell>
                                    <TableCell>{appointment.status}</TableCell>
                                    <TableCell>{appointment.type}</TableCell>
                                    <TableCell>
                                        <Button onClick={() => handleAccept(appointment._id)}>Accept</Button>
                                    </TableCell>
                                    <TableCell>
                                        <Button onClick={() => handleReject(appointment._id)}>Reject</Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={5}>No follow-up requests found.</TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}

export default ViewFollowUpRequestsDoctor;