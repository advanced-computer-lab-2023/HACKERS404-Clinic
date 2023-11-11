import React, { useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const AddAvailableAppointments = () => {
  const [timeslots, setTimeslots] = useState('');  // Updated variable name
  const { doctorID } = useParams();

  const handleAddAppointment = async () => {
    try {
      if (!doctorID || !timeslots) {
        console.error('Doctor ID or date-time is missing.');
        return;
      }

      const response = await axios.put(`http://localhost:8000/doctor/addAvailableAppointments/${doctorID}`, {
        availableSlots: timeslots,  // Updated key name
      });

      console.log(response.data); // Log the response from the server
    } catch (error) {
      console.error('Error adding available appointments:', error);
    }
  };

  return (
    <div>
      <h2>Add Available Appointments</h2>
      <br />
      <label>
        Date and Time:
        <input type="datetime-local" value={timeslots} onChange={(e) => setTimeslots(e.target.value)} />  {/* Updated onChange handler */}
      </label>
      <br />
      <button onClick={handleAddAppointment}>Add Available Appointments</button>
    </div>
  );
};

export default AddAvailableAppointments;
