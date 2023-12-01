import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function ResetPassword() {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [otpVerified, setOtpVerified] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const [tempToken, setTempToken] = useState('');

  const verifyOtp = async (event) => {
    event.preventDefault(); // Prevent default form submission
    try {
      const response = await axios.post('http://localhost:8000/api/resetpassword/verify-otp', { email, otp });
      if (response.data.success) {
        setOtpVerified(true);
        setError('');
        setTempToken(response.data.tempToken); // Save the temporary token
      } else {
        setError('Invalid OTP, please try again.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred while verifying OTP.');
    }
  };

  const handlePasswordReset = async (event) => {
    event.preventDefault(); // Prevent default form submission
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    
    try {
      const response = await axios.post('http://localhost:8000/api/resetpassword/reset-password', {
        email,
        password: newPassword,
        resetToken: tempToken,
      });
      
      if (response.data.success) {
        console.log(response.data);
        const userType = response.data.userType;
        const ID = response.data.ID;
        
        switch(userType) {
            case 'Admin':
                navigate('/AdminDashboard');
                break;
            case 'Doctor':
                navigate(`/doctor-dashboard/${ID}`);
                break;
            case 'Patient':
                navigate(`/patient-dashboard/${ID}`);
                break;
            default:
                console.error('Unknown user type');
                setError('Unknown user type. Unable to navigate to the dashboard.');
        }
      } else {
        setError('Failed attempt, please try again.');
      }
    } catch (error) {
        console.error('Reset password error', error);
        setError(error.response?.data?.message || 'An error occurred during password reset. Please try again.');
    }
  };
  

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', padding: '20px' }}>
      <h2>Reset Password</h2>
      {!otpVerified ? (
        <form onSubmit={verifyOtp}>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
          />
          <button type="submit">Verify OTP</button>
        </form>
      ) : (
        <form onSubmit={handlePasswordReset}>
          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Confirm New Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
          <button type="submit">Reset Password</button>
        </form>
      )}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}

export default ResetPassword;
