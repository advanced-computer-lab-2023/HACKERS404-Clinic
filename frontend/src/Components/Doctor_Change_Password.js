import React, { useState } from 'react';
import axios from 'axios';
import { Link as RouterLink, useParams } from 'react-router-dom';

function ChangeDoctorPasswordForm() {
  const [doctorId, setDoctorId] = useState(''); // State to hold doctor's ID
  const [userId, setUserId] = useState(''); // State to hold user's ID
  const [password, setPassword] = useState(''); // State to hold the new password
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const { doctorID } = useParams();
  const { userID } = useParams();

  const handlePasswordChange = async (e) => {
    e.preventDefault();

    try {
        const response = await axios.put(`http://localhost:8000/Doctor/ChangePassword`, {
        doctorId,
        userId,
        password,
      });

      if (response.status === 200) {
        // Password change was successful
        const data = response.data;
        setSuccessMessage('Password updated successfully');
        setErrorMessage('');
        console.log(data);
      } else if (response.status === 404) {
        // User not found
        setSuccessMessage('');
        setErrorMessage('User not found');
      } else {
        // Handle other error cases
        setSuccessMessage('');
        setErrorMessage('Failed to update password');
      }
    } catch (error) {
      console.error('Error:', error);
      setSuccessMessage('');
      setErrorMessage('Failed to update password');
    }
  };

  return (
    <div>
      <h3>Change Password</h3>
      <form onSubmit={handlePasswordChange}>
        <div className="form-group">
          <label>Doctor ID:</label>
          <input
            type="text"
            value={doctorId}
            onChange={(e) => setDoctorId(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>User ID:</label>
          <input
            type="text"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>New Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className="form-group">
          <button type="submit">Change Password</button>
        </div>
      </form>
      {successMessage && <p className="success">{successMessage}</p>}
      {errorMessage && <p className="error">{errorMessage}</p>}
    </div>
  );
}

export default ChangeDoctorPasswordForm;
