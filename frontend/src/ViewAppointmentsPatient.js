import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, TableHead, TableBody, TableRow, TableCell, Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { Link as RouterLink, useParams } from 'react-router-dom';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';


function ViewAppointmentsPatient() {
    const [appointments, setAppointments] = useState([]);
    const [statusFilter, setStatusFilter] = useState('');
    const [dateFilter, setDateFilter] = useState('');
    const { patientID } = useParams();
    const [followUpDate, setFollowUpDate] = useState('');
    const [selectedAppointment, setSelectedAppointment] = useState(null);
    const [isOnSite, setIsOnSite] = useState(false);

      useEffect(() => {
        const fetchData = async () => {
            try {
                const appointmentsResponse = await axios.get(`http://localhost:8000/patient/viewAppointments/${patientID}`);
                const familyAppointmentsResponse = await axios.get(`http://localhost:8000/patient/getfamilymemeberappointments/${patientID}`);

                // Combine appointments from both sources
                const allAppointments = [...appointmentsResponse.data, ...familyAppointmentsResponse.data];

                setAppointments(allAppointments);
            } catch (error) {
                console.error('Error fetching appointments data:', error);
            }
        };

        fetchData();
    }, [patientID]);

    const handleStatusFilterChange = (event) => {
        setStatusFilter(event.target.value);
    };

    const handleDateFilterChange = (event) => {
        setDateFilter(event.target.value);
    };

    const handleCancel = async (id) => {
        try{
            await axios.get(`http://localhost:8000/patient/cancelAppointment/${id}/${patientID}`).catch(error => console.log(error));
            alert("Appointment cancelled successfully.");
            window.location.reload();

            const appointment = appointments.find(app => app._id === id);
    
            if (appointment && appointment.patientID) {
                const response = await axios.get(`http://localhost:8000/doctor/getNotifications/${appointment.doctorID}`);
                
            }
        }catch(error){
            //
        }
    }

    const handlePostpone = async (id) => {
        try{
            await axios.put(`http://localhost:8000/patient/postponeAppointment/${id}`).catch(error => console.log(error));
            alert("Appointment postponed successfully.");
            window.location.reload();

            const appointment = appointments.find(app => app._id === id);
    
            if (appointment && appointment.patientID) {
                const response = await axios.get(`http://localhost:8000/doctor/getNotifications/${appointment.doctorID}`);
                
            }
        }catch(error){
            //
        }
    }

    const handleFollowUp = (appointment) => {
        setSelectedAppointment(appointment);
    };

    const handleFollowUpDateChange = (event) => {
        setFollowUpDate(event.target.value);
    };

    const handleSaveFollowUp = async () => {
        try {
            await axios.put(`http://localhost:8000/patient/requestFollowUpAppointment/${selectedAppointment._id}`, {
                date: followUpDate,
                onSite: isOnSite === 'true' // Convert the isOnSite value to a boolean
            });
    
           
            if (selectedAppointment && selectedAppointment.doctorID) {
                const response = await axios.get(`http://localhost:8000/doctor/getNotifications/${selectedAppointment.doctorID}`);
              
            }
    
            setSelectedAppointment(null);
            setFollowUpDate('');
            alert("Follow-up appointment requested successfully."); 
            window.location.reload();

        } catch (error) {
            console.log('Error requesting follow-up:', error);
        }
    };
    
    const handleOnSiteChange = (event) => {
        setIsOnSite(event.target.value);
        console.log(event.target.value); 
    };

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
                                <b>Type</b>
                            </TableCell>
                            <TableCell colSpan={3} align="center">
                                <b>Actions</b>
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredAppointmentsData.map((appointment) => (
                            <TableRow key={appointment._id}>
                                <TableCell>{appointment.patientName}</TableCell>
                                <TableCell>{appointment.doctorName}</TableCell>
                                <TableCell>{appointment.patientName}</TableCell>
                                <TableCell>{appointment.date}</TableCell>
                                <TableCell>{(appointment.onSite)? "Yes" : "No"}</TableCell>
                                <TableCell>{appointment.location}</TableCell>
                                <TableCell>{appointment.status}</TableCell>
                                <TableCell>{appointment.type}</TableCell>
                                <TableCell>
                                    {(appointment.status == "Cancelled")? "-" :
                                        <Button color="primary" component={RouterLink} onClick={() => handleCancel(appointment._id, appointment.patientID)}>
                                        Cancel Appointment
                                    </Button>}
                                </TableCell>
                                <TableCell>
                                    {(appointment.status == "Postponed" || appointment.status == "Cancelled")? "-" :
                                        <Button color="primary" component={RouterLink} onClick={() => handlePostpone(appointment._id)}>
                                        Postpone Appointment
                                    </Button>}
                                </TableCell>
                                <TableCell>
                                {appointment.status === 'Completed' && (
                                    <Button onClick={() => handleFollowUp(appointment)}>
                                        Request Follow Up
                                    </Button>
                                )}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
            <Dialog open={!!selectedAppointment} onClose={() => setSelectedAppointment(null)}>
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
            <RadioGroup row aria-label="onSite" name="row-radio-buttons-group" value={isOnSite} onChange={handleOnSiteChange}>
                <FormControlLabel value="true" control={<Radio />} label="Yes" />
                <FormControlLabel value="false" control={<Radio />} label="No" />
            </RadioGroup>
        </FormControl>
    </DialogContent>
    <DialogActions>
        <Button onClick={() => setSelectedAppointment(null)} color="primary">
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
                                
export default ViewAppointmentsPatient;