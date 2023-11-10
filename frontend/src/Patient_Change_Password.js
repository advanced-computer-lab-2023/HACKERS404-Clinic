import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link as RouterLink, useParams } from 'react-router-dom';

function ChangepatientPasswordForm() {
  const [password, setPassword] = useState(''); // State to hold the new password
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const {patientID} = useParams();

  const handlePasswordChange = async (e) => {
    e.preventDefault();

    try {
        const response = await axios.put(`http://localhost:8000/patient/changePasswordforpatient/${patientID}`, {
        password,
      });

      console.log('Updated Password:', response.data);
      // Display a success message
      setSuccessMessage('User Password updated successfully');
      setErrorMessage('');
    } catch (error) {
      console.error('Error updating Password:', error);
      // Display an error message
      setSuccessMessage('');
      setErrorMessage('Failed to update Password');
    }
  };

  return (
    <div>
      <h3>Change Password</h3>
      <form onSubmit={handlePasswordChange}>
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

export default ChangepatientPasswordForm;
