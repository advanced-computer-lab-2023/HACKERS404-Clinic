import React, { useEffect, useState, setNotifications } from 'react';
import axios from 'axios';
import { AppBar, Table, Paper, Container, TableHead, List, ListItem, ListItemText, ListItemButton, TableBody, TableRow, Toolbar, TableCell, Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions, Grid } from '@mui/material';
import { AddCircleOutline, Person, LocalHospital, PersonSearch, ManageAccounts, AddShoppingCart, ExitToApp } from '@mui/icons-material';
import { Link as RouterLink, useParams } from 'react-router-dom';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import GroupsIcon from '@mui/icons-material/Groups';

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
    const pathToViewPrescriptionsForDoctor = `/doctor-dashboard/${doctorID}/viewDoctorPrescriptions`;
    const ViewPharmacists = `/doctor-dashboard/${doctorID}/viewPharmacists`;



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
            alert("Appointment Completed successfully.");

            // Update the status of the appointment in the state
            setAppointments(appointments.map(app =>
                app._id === id ? { ...app, status: 'Completed' } : app
            ));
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
        setIsOnSite(event.target.value === 'true');
        console.log(event.target.value); // Add this line
    };

    const handleSaveFollowUp = async () => {
        const onSiteBool = isOnSite; // Convert the isOnSite value to a boolean
        console.log(onSiteBool);
        try {
            await axios.put(`http://localhost:8000/doctor/followupappointmentforpatient/${selectedAppointment._id}`, {
                date: followUpDate,
                onSite: isOnSite  // Convert the isOnSite value to a boolean
            });
            alert("Appointment followed Up successfully.");
            window.location.reload();
            setSelectedAppointment(null);
            setFollowUpDate('');
        } catch (error) {
            console.log('Error requesting follow-up:', error);
        }
    };

    const handleReschedule = (id) => {
        const appointment = appointments.find(app => app._id === id);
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
                // window.location.reload();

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
            <AppBar style={{ backgroundColor: '#0066ff' }}>
                <Toolbar>
                    <Button
                        color="inherit"
                        startIcon={<GroupsIcon />}
                        style={{ fontSize: '18px', marginRight: 900 }}
                    >
                        View Appointments
                    </Button>
                    <Button
                        color="inherit"
                        style={{ marginLeft: 240 }}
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
            <Grid container spacing={12}>
                <Grid item xs={3}>
                    <Paper style={{ backgroundColor: '#f7fcfe', color: 'black', marginTop: '100px', marginLeft: '10px' }}>
                        <List>
                            <ListItem style={{ color: 'white', fontFamily: 'Arial, sans-serif' }} >
                                <ListItemButton style={{ backgroundColor: '#000000', padding: '5px 10px' }}>
                                    <ListItemText primary="Navigate" />
                                </ListItemButton>
                            </ListItem>
                            <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={DoctorDashboard}>
                                <ListItemButton style={{ padding: '5px 10px' }}>
                                    <ListItemText primary="Dashboard" />
                                </ListItemButton>
                            </ListItem>
                            <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={UpdateDoctorInfo}>
                                <ListItemButton style={{ padding: '5px 10px' }}>
                                    <ListItemText primary="Update Info" />
                                </ListItemButton>
                            </ListItem>

                            <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={Doctor_Patient_Lists}>
                                <ListItemButton style={{ padding: '5px 10px' }}>
                                    <ListItemText primary="View My Patients" />
                                </ListItemButton>
                            </ListItem>
                            <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={FilterAppointments}>
                                <ListItemButton style={{ padding: '5px 10px' }}>
                                    <ListItemText primary="Filter Appointment" />
                                </ListItemButton>
                            </ListItem>
                            <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }}>
                                <ListItemButton style={{ backgroundColor: '#56cdf1', padding: '5px 10px' }}>
                                    <ListItemText primary="View Appointments" />
                                </ListItemButton>
                            </ListItem>
                            <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={ChangeDoctorPassword}>
                                <ListItemButton style={{ padding: '5px 10px' }}>
                                    <ListItemText primary="Change Password" />
                                </ListItemButton>
                            </ListItem>
                            <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={pathToViewPrescriptionsForDoctor}>
                                <ListItemButton style={{ padding: '5px 10px' }}>
                                    <ListItemText primary="Prescriptions" />
                                </ListItemButton>
                            </ListItem>

                            <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={VideoCall}>
                                <ListItemButton style={{ padding: '5px 10px' }}>
                                    <ListItemText primary="Video Call" />
                                </ListItemButton>
                            </ListItem>

                            <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={ViewFollowUpRequests}>
                                <ListItemButton style={{ padding: '5px 10px' }}>
                                    <ListItemText primary="View Follow Up Requests" />
                                </ListItemButton>
                            </ListItem>
                            <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={AddAvailableAppointments}>
                                <ListItemButton style={{ padding: '5px 10px' }}>
                                    <ListItemText primary="Add Available Appointments" />
                                </ListItemButton>
                            </ListItem>
                            <ListItem style={{ color: 'black', fontFamily: 'Arial, sans-serif' }} component={RouterLink} to={ViewPharmacists}>
                                <ListItemButton>
                                    <ListItemText primary="Pharmacists" />
                                </ListItemButton>
                            </ListItem>
                        </List>
                    </Paper>

                </Grid>
                <Grid item xs={8.5}>
                    <Container style={{ marginTop: '100px', backgroundColor: '#f7fcfe', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)' }}>
                        <TextField
                            label="Status"
                            variant="outlined"
                            size="small"
                            value={statusFilter}
                            onChange={handleStatusFilterChange}
                            style={{
                                marginRight: '16px',
                                backgroundColor: '#f7fcfe', // match the background color
                                borderRadius: '5px', // add some border radius
                                borderColor: '#0066ff', // match the border color
                            }}
                            InputLabelProps={{
                                shrink: true,
                                style: {
                                    color: '#0066ff', // match the text color
                                    fontSize: '18px', // match the text size
                                },
                            }}
                        />
                        <TextField
                            label="Date"
                            variant="outlined"
                            size="small"
                            type="datetime-local"
                            value={dateFilter}
                            onChange={handleDateFilterChange}
                            style={{
                                marginRight: '16px',
                                backgroundColor: '#f7fcfe', // match the background color
                                borderRadius: '5px', // add some border radius
                                borderColor: '#0066ff', // match the border color
                            }}
                            InputLabelProps={{
                                shrink: true,
                                style: {
                                    color: '#0066ff', // match the text color
                                    fontSize: '18px', // match the text size
                                },
                            }}
                        />
                        <table style={{ width: '100%' }}>
                            <thead>
                                <tr>
                                    <th>Patient Name</th>
                                    <th>Date</th>
                                    <th>Location</th>
                                    <th>On site</th>
                                    <th>Status</th>
                                    <th>Type</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredAppointmentsData.map((appointment, index) => (
                                    <tr key={appointment._id} style={{ color: '#4d8aff', backgroundColor: index % 2 === 0 ? '#f7faff' : '#e6efff' }}>
                                        <td>{appointment.patientName}</td>
                                        <td>{appointment.date}</td>
                                        <td>{appointment.location}</td>
                                        <td>{appointment.onSite ? 'Yes' : 'No'}</td>
                                        <td>{appointment.status}</td>
                                        <td>{appointment.type}</td>
                                        <td>
                                            {appointment.status !== 'Completed' && appointment.status !== 'Cancelled' && (
                                                <>
                                                    <button
                                                        type="submit"
                                                        style={{
                                                            cursor: 'pointer',
                                                            transition: 'background-color 0.3s ease',
                                                            alignContent: 'center',
                                                            backgroundColor: '#1976D2', // Blue color
                                                            color: 'white',
                                                            borderRadius: '4px',
                                                            padding: '10px 20px' // Adjust the padding to change the height and width of the button
                                                        }}
                                                        onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#2196F3'} // Lighter blue on hover
                                                        onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#1976D2'}
                                                        onClick={() => handleComplete(appointment._id)}
                                                    >
                                                        Complete Appointment
                                                    </button>

                                                    <button
                                                        type="submit"
                                                        style={{
                                                            cursor: 'pointer',
                                                            transition: 'background-color 0.3s ease',
                                                            alignContent: 'center',
                                                            backgroundColor: '#1976D2', // Red color
                                                            color: 'white',
                                                            borderRadius: '4px',
                                                            padding: '10px 20px' // Adjust the padding to change the height and width of the button
                                                        }}
                                                        onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'lightblue'}
                                                        onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#1976D2'}
                                                        onClick={() => handleCancel(appointment._id)}
                                                    >
                                                        Cancel Appointment
                                                    </button>
                                                    <button
                                                        type="submit"
                                                        style={{
                                                            cursor: 'pointer',
                                                            transition: 'background-color 0.3s ease',
                                                            alignContent: 'center',
                                                            backgroundColor: '#1976D2', // Red color
                                                            color: 'white',
                                                            borderRadius: '4px',
                                                            padding: '10px 20px' // Adjust the padding to change the height and width of the button
                                                        }}
                                                        onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'lightblue'}
                                                        onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#1976D2'}
                                                        onClick={() => handleFollowUp(appointment)}
                                                    >
                                                        FollowUp
                                                    </button>

                                                    <button
                                                        type="submit"
                                                        style={{
                                                            cursor: 'pointer',
                                                            transition: 'background-color 0.3s ease',
                                                            alignContent: 'center',
                                                            backgroundColor: '#1976D2', // Red color
                                                            color: 'white',
                                                            borderRadius: '4px',
                                                            padding: '10px 20px' // Adjust the padding to change the height and width of the button
                                                        }}
                                                        onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'lightblue'}
                                                        onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#1976D2'}
                                                        onClick={() => handleReschedule(appointment._id)}
                                                    >
                                                        Reschedule Appointment
                                                    </button>
                                                </>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </Container>
                </Grid>
            </Grid>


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
                            value={isOnSite.toString()} // Convert the boolean to a string for the RadioGroup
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
