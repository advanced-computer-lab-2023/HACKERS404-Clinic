import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, TableHead, TableBody, TableRow, TableCell, Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { Link as RouterLink, useParams } from 'react-router-dom';

function ViewAppointmentsDoctor() {
    const [appointments, setAppointments] = useState([]);
    const [statusFilter, setStatusFilter] = useState('');
    const [dateFilter, setDateFilter] = useState('');
    const [followUpDate, setFollowUpDate] = useState('');
    const [selectedAppointment, setSelectedAppointment] = useState(null);
    const { doctorID } = useParams();

    useEffect(() => {
        axios
            .get(`http://localhost:8000/doctor/viewAppointments/${doctorID}`)
            .then((response) => {
                const regularAppointments = response.data.filter(appointment => appointment.type === 'Appointment');
                setAppointments(regularAppointments);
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
        try {
            await axios.put(`http://localhost:8000/doctor/cancelAppointment/${id}`);
        } catch (error) {
            console.log('Error cancelling appointment:', error);
        }
    };

    const handlePostpone = async (id) => {
        try {
            await axios.put(`http://localhost:8000/doctor/postponeAppointment/${id}`);
        } catch (error) {
            console.log('Error postponing appointment:', error);
        }
    };

    const handleComplete = async (id) => {
        try {
            await axios.put(`http://localhost:8000/doctor/completeAppointment/${id}`);
        } catch (error) {
            console.log('Error completing appointment:', error);
        }
    };

    const handleFollowUp = (appointment) => {
        setSelectedAppointment(appointment);
    };

    const handleCloseFollowUp = () => {
        setSelectedAppointment(null);
        setFollowUpDate('');
    };

    const handleFollowUpDateChange = (event) => {
        setFollowUpDate(event.target.value);
    };

    const handleSaveFollowUp = async () => {
        try {
            await axios.put(`http://localhost:8000/doctor/followupappointment/${selectedAppointment._id}`, {
                date: followUpDate,
            });
            setSelectedAppointment(null);
            setFollowUpDate('');
        } catch (error) {
            console.log('Error saving follow-up:', error);
        }
    };
    const handleReschedule = (appointment) => {
        setSelectedAppointment(appointment);
    };

    const handleCloseReschedule = () => {
        setSelectedAppointment(null);
        setFollowUpDate('');
    };

    const handleReschuleDateChange = (event) => {
        setFollowUpDate(event.target.value);
    };

    const handleSavereschedule = async () => {
        try {
            await axios.put(`http://localhost:8000/doctor/followupappointment/${selectedAppointment._id}`, {
                date: followUpDate,
            });
            setSelectedAppointment(null);
            setFollowUpDate('');
        } catch (error) {
            console.log('Error saving follow-up:', error);
        }
    };

    const filteredAppointmentsData = appointments.filter((appointment) => {
        if (statusFilter && !appointment.status.includes(statusFilter)) {
            return false;
        }

        if (dateFilter && !appointment.date.includes(dateFilter)) {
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
                            <TableCell>
                                <b>Actions</b>
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredAppointmentsData.map((appointment) => (
                            <TableRow key={appointment._id}>
                                <TableCell>{appointment.patientName}</TableCell>
                                <TableCell>{appointment.doctorName}</TableCell>
                                <TableCell>{appointment.date}</TableCell>
                                <TableCell>{appointment.onSite ? 'Yes' : 'No'}</TableCell>
                                <TableCell>{appointment.location}</TableCell>
                                <TableCell>{appointment.status}</TableCell>
                                <TableCell>
    {appointment.status === 'Cancelled' || appointment.status === 'Completed' ? (
        '-'
    ) : (
        <>
            <div>
                <Button color="primary" component={RouterLink} onClick={() => handleCancel(appointment._id)}>
                    Cancel Appointment
                </Button>
            </div>
            <div>
                <Button color="primary" component={RouterLink} onClick={() => handleFollowUp(appointment)}>
                    Reschedule Appointment
                </Button>
            </div>
            <div>
                <Button color="primary" component={RouterLink} onClick={() => handleComplete(appointment._id)}>
                    Mark As Complete
                </Button>
            </div>
            <div>
                <Button color="primary" onClick={() => handleFollowUp(appointment)}>
                    Follow-Up
                </Button>
            </div>
        </>
    )}
</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            <Dialog open={!!selectedAppointment} onClose={handleCloseFollowUp}>
                <DialogTitle>Follow-Up Date</DialogTitle>
                <DialogContent>
                    <TextField
                        label="Follow-Up Date"
                        variant="outlined"
                        type="datetime-local"
                        value={followUpDate}
                        onChange={handleFollowUpDateChange}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseFollowUp} color="primary">
                        Cancel
                    </Button>
                    <Button onClick={handleSaveFollowUp} color="primary">
                        Save
                    </Button>
                </DialogActions>
            </Dialog>
            <Dialog open={!!selectedAppointment} onClose={handleCloseReschedule}>
                <DialogTitle>Reschedule Date</DialogTitle>
                <DialogContent>
                    <TextField
                        label="Reschedule Date"
                        variant="outlined"
                        type="datetime-local"
                        value={followUpDate}
                        onChange={handleReschuleDateChange}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseReschedule} color="primary">
                        Cancel
                    </Button>
                    <Button onClick={handleSavereschedule} color="primary">
                        Save
                    </Button>
                </DialogActions>
            </Dialog>
        </div>
    );
}

export default ViewAppointmentsDoctor;
