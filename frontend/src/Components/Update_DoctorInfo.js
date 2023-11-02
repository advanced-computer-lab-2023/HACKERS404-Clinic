import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link as RouterLink, useParams } from 'react-router-dom';

function UpdateDoctorInfoComponent() {
  const [userId, setUserId] = useState('');
  const [email, setEmail] = useState('');
  const [hourlyRate, setHourlyRate] = useState('');
  const [affiliation, setAffiliation] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const { doctorID } = useParams();

  // Function to handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.put(`http://localhost:8000/updateUser/${doctorID}`, {
        email,
        hourlyRate,
        affiliation,
      });
      console.log('Updated user:', response.data);
      // Display a success message
      setSuccessMessage('User updated successfully');
      setErrorMessage('');
    } catch (error) {
      console.error('Error updating user:', error);
      // Display an error message
      setSuccessMessage('');
      setErrorMessage('Failed to update user');
    }
  };

  return (
    <div>
      <h3>Update User Information</h3>
      <form onSubmit={handleSubmit}>
        
        <div className="form-group">
          <label>Email:</label>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Hourly Rate:</label>
          <input
            type="number"
            value={hourlyRate}
            onChange={(e) => setHourlyRate(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Affiliation:</label>
          <input
            type="text"
            value={affiliation}
            onChange={(e) => setAffiliation(e.target.value)}
          />
        </div>
        <div className="form-group">
          <button type="submit" className="btn btn-primary">
            Update
          </button>
        </div>
        {successMessage && <p className="success">{successMessage}</p>}
        {errorMessage && <p className="error">{errorMessage}</p>}
      </form>
    </div>
  );
}

export default UpdateDoctorInfoComponent;
