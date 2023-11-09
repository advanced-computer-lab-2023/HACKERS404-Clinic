
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, TableHead, TableBody, TableRow, TableCell, Button, TextField } from '@mui/material';
import { Link as RouterLink, useParams } from 'react-router-dom';

function ViewAppointmentsDoctor() {
    const [appointments, setAppointments] = useState([]);
    const [statusFilter, setStatusFilter] = useState('');
    const [dateFilter, setDateFilter] = useState('');
    const { doctorID } = useParams();

    useEffect(() => {
        axios
            .get(`http://localhost:8000/doctor/viewAppointments/${doctorID}`)
            .then((response) => {
                setAppointments(response.data);
            })
            .catch((error) => {
                console.error('Error fetching doctor data:', error);
            });
    }, []);

    const handleStatusFilterChange = (event) => {
        setStatusFilter(event.target.value);
    };

    const handleDateFilterChange = (event) => {
        setDateFilter(event.target.value);
    };

    const handleCancel = async (id) => {
        try{
            await axios.put(`http://localhost:8000/doctor/cancelAppointment/${id}`).catch(error => console.log(error));
        }catch(error){
            //
        }
    }

    const handlePostpone = async (id) => {
        try{
            await axios.put(`http://localhost:8000/doctor/postponeAppointment/${id}`).catch(error => console.log(error));
        }catch(error){
            //
        }
    }

    const handleComplete = async (id) => {
        try{
            await axios.put(`http://localhost:8000/doctor/completeAppointment/${id}`).catch(error => console.log(error));
        }catch(error){
            //
        }
    }

    const filteredAppointmentsData = appointments.filter((appointment) => {
        if (statusFilter && !appointment.status.includes(statusFilter)) {
            return false;
        }

        if (dateFilter && !(appointment.date.includes(dateFilter))) {
            return false;
        }

        return true;
    });

    return (
        <div>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
                <TextField
                    label="Status"
                    variant="outlined"
                    size="small"
                    value={statusFilter}
                    onChange={handleStatusFilterChange}
                    style={{ marginRight: '16px' }}
                />
                <TextField
                    label="Date"
                    variant="outlined"
                    size="small"
                    type="date"
                    value={dateFilter}
                    onChange={handleDateFilterChange}
                    style={{ marginRight: '16px' }}
                />
            </div>
            <div style={{ overflowX: 'auto' }}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>
                                <b>Patient Name</b>
                            </TableCell>
                            <TableCell>
                                <b>Doctor Name</b>
                            </TableCell>
                            <TableCell>
                                <b>Date</b>
                            </TableCell>
                            <TableCell>
                                <b>On Site</b>
                            </TableCell>
                            <TableCell>
                                <b>Location</b>
                            </TableCell>
                            <TableCell>
                                <b>Status</b>
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredAppointmentsData.map((appointment) => (
                            <TableRow key={appointment._id}>
                                <TableCell>{appointment.patientName}</TableCell>
                                <TableCell>{appointment.doctorName}</TableCell>
                                <TableCell>{appointment.date}</TableCell>
                                <TableCell>{(appointment.onSite)? "Yes" : "No"}</TableCell>
                                <TableCell>{appointment.location}</TableCell>
                                <TableCell>{appointment.status}</TableCell>
                                <TableCell>
                                    {(appointment.status == "Cancelled" || appointment.status == "Completed") ? "-" :
                                    <Button color="primary" component={RouterLink} onClick={() => handleCancel(appointment._id)}>
                                        Cancel Appointment
                                    </Button>
                                    }
                                </TableCell>
                                <TableCell>
                                    {(appointment.status == "Postponed" || appointment.status == "Cancelled" || appointment.status == "Completed") ? "-" :
                                    <Button color="primary" component={RouterLink} onClick={() => handlePostpone(appointment._id)}>
                                        Postpone Appointment
                                    </Button>
                                    }
                                </TableCell>
                                <TableCell>
                                    {(appointment.status == "Completed" || appointment.status == "Cancelled") ? "-" :
                                    <Button color="primary" component={RouterLink} onClick={() => handleComplete(appointment._id)}>
                                        Mark As Complete
                                    </Button>
                                    }
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
        
    );
}

export default ViewAppointmentsDoctor;