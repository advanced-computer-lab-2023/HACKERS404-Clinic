import React, { useEffect, useState ,setNotifications} from 'react';
import axios from 'axios';
import { Table, TableHead, TableBody, TableRow, TableCell, Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { Link as RouterLink, useParams } from 'react-router-dom';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';

function ViewAppointmentsDoctor() {
    const [appointments, setAppointments] = useState([]);
    const [statusFilter, setStatusFilter] = useState('');
    const [dateFilter, setDateFilter] = useState('');
    const [isOnSite, setIsOnSite] = useState(true);
    const [selectedAppointment, setSelectedAppointment] = useState(null);
    const { doctorID } = useParams();
    const [rescheduleDialogOpen, setRescheduleDialogOpen] = useState(false);
    const [followUpDialogOpen, setFollowUpDialogOpen] = useState(false);
    const [followUpDate, setFollowUpDate] = useState('');



    useEffect(() => {
        axios
            .get(`http://localhost:8000/doctor/viewAppointments/${doctorID}`)
            .then((response) => {
                setAppointments(response.data); // Set all appointments
            })
            .catch((error) => {
                console.error('Error fetching doctor data:', error);
            });
    }, [doctorID]);

    const handleStatusFilterChange = (event) => {
        setStatusFilter(event.target.value);
    };

    const handleDateFilterChange = (event) => {
        setDateFilter(event.target.value);
    };

    const handleCancel = async (id) => {
        try {
            await axios.put(`http://localhost:8000/doctor/cancelAppointment/${id}`);
            alert("Appointment cancelled successfully.");
            window.location.reload();

            const appointment = appointments.find(app => app._id === id);
    
            if (appointment && appointment.patientID) {
                const response = await axios.get(`http://localhost:8000/patient/getNotifications/${appointment.patientID}`);
                
            }
        } catch (error) {
            console.log('Error cancelling appointment:', error);
        }
    };
    

    const handlePostpone = async (id) => {
        try {
            await axios.put(`http://localhost:8000/doctor/postponeAppointment/${id}`);
            alert("Appointment postponed successfully.");
            window.location.reload();

            const appointment = appointments.find(app => app._id === id);
    
            if (appointment && appointment.patientID) {
                const response = await axios.get(`http://localhost:8000/patient/getNotifications/${appointment.patientID}`);
                
            }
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
        setFollowUpDialogOpen(true);
    };

    const handleFollowUpDateChange = (event) => {
        setFollowUpDate(event.target.value);
    };

    const handleOnSiteChange = (event) => {
        setIsOnSite(event.target.value);
        console.log(event.target.value); // Add this line
    };

    const handleSaveFollowUp = async () => {
        const onSiteBool = isOnSite === 'true'; // Convert the isOnSite value to a boolean
    console.log(onSiteBool);
        try {
            await axios.put(`http://localhost:8000/doctor/followupappointmentforpatient/${selectedAppointment._id}`, {
                date: followUpDate,
                onSite: isOnSite === 'true', // Convert the isOnSite value to a boolean
            });
            setSelectedAppointment(null);
            setFollowUpDate('');
        } catch (error) {
            console.log('Error requesting follow-up:', error);
        }
    };
 
    const handleReschedule = (appointment) => {
        setSelectedAppointment(appointment);
        setRescheduleDialogOpen(true);
    };
 
    
    

    const handleCloseReschedule = () => {
        setSelectedAppointment(null);
        setRescheduleDialogOpen(false);
        setFollowUpDate('');
    };

const handleCloseFollowUp = () => {
    setSelectedAppointment(null);
    setFollowUpDialogOpen(false);
    setFollowUpDate('');
};

    const handleReschuleDateChange = (event) => {
        setFollowUpDate(event.target.value);
    };

    const handleSaveReschedule = async (id) => {
        if (selectedAppointment && followUpDate) {
            try {
                await axios.put(`http://localhost:8000/doctor/followupappointment/${selectedAppointment._id}`, {
                    date: followUpDate,
                });
    
                alert("Appointment rescheduled successfully.");
                window.location.reload();

                setAppointments(prevAppointments => prevAppointments.map(app => 
                    app._id === selectedAppointment._id ? { ...app, date: followUpDate } : app
                ));
                setSelectedAppointment(null);
                setFollowUpDate('');
                setRescheduleDialogOpen(false);

                const appointment = appointments.find(app => app._id === id);
    
                if (appointment && appointment.patientID) {
                    const response = await axios.get(`http://localhost:8000/patient/getNotifications/${appointment.patientID}`);
                    
                }
            } catch (error) {
                console.error('Error rescheduling appointment:', error);
                alert("Failed to reschedule the appointment.");
            }
        } else {
            alert("Please select a new date to reschedule the appointment.");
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
                    type="datetime-local"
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
                <Button color="primary" component={RouterLink} onClick={() => handleReschedule(appointment)}>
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

            <Dialog open={rescheduleDialogOpen} onClose={handleCloseReschedule}>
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
        <Button onClick={handleSaveReschedule} color="primary">
            Save
        </Button>
    </DialogActions>
</Dialog>

<Dialog open={followUpDialogOpen} onClose={handleCloseFollowUp}>
    <DialogTitle>Follow-Up Date</DialogTitle>
    <DialogContent>
        <TextField
            label="Follow-Up Date"
            variant="outlined"
            type="datetime-local"
            value={followUpDate}
            onChange={handleFollowUpDateChange}
        />
        <FormControl component="fieldset">
            <FormLabel component="legend">On Site</FormLabel>
            <RadioGroup
                            row
                            aria-label="onSite"
                            name="row-radio-buttons-group"
                            value={isOnSite.toString()} // Use isOnSite directly
                            onChange={handleOnSiteChange}
                        >
                            <FormControlLabel value="true" control={<Radio />} label="Yes" />
                            <FormControlLabel value="false" control={<Radio />} label="No" />
                        </RadioGroup>
        </FormControl>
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
        </div>
    );
}

export default ViewAppointmentsDoctor;
