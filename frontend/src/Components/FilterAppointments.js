import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { Table, TableHead, TableBody, TableRow, TableCell, Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';


function FilterByDateAndTime() {
  const [date, setDate] = useState('');
  const [filteredAppointments, setFilteredAppointments] = useState([]);
  const [dateFilter, setDateFilter] = useState('');
  const [error, setError] = useState(null);
  const {doctorID}=useParams();
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const response = await axios.get(`http://localhost:8000/doctor/viewAppointments/${doctorID}`);
        setAppointments(response.data);
      } catch (error) {
        setError(error.message);
      }
    };

    fetchAppointments();
  }, [doctorID]);

  const handleDateFilterChange = (event) => {
    setDateFilter(event.target.value);
  };
  
  const filteredAppointmentsData = appointments.filter((appointment) => {
    if (dateFilter && !appointment.date.startsWith(dateFilter)) {
      return false;
    }
    return true;
  });

  return (
    <div>
      <h1>Doctor Appointments</h1>
      <TextField
                    label="Date"
                    variant="outlined"
                    size="small"
                    type="datetime-local"
                    value={dateFilter}
                    onChange={handleDateFilterChange}
                    style={{ marginRight: '16px' }}
                />
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <table>
        <thead>
          <tr>
            <th>Patient Name</th>
            <th>Doctor Name</th>
            <th>Date</th>
            <th>On Site</th>
            <th>Location</th>
            <th>Status</th>
            <th>Type</th>
          </tr>
        </thead>
                <TableBody>
          {filteredAppointmentsData.map((appointment) => (
            <TableRow key={appointment._id}>
              <TableCell>{appointment.patientName}</TableCell>
              <TableCell>{appointment.doctorName}</TableCell>
              <TableCell>{appointment.date}</TableCell>
              <TableCell>{appointment.onSite ? 'Yes' : 'No'}</TableCell>
              <TableCell>{appointment.location}</TableCell>
              <TableCell>{appointment.status}</TableCell>
              <TableCell>{appointment.type}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </table>
    </div>
  );
}

export default FilterByDateAndTime;
