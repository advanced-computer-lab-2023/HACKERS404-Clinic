import React from 'react';
import { useNavigate } from 'react-router-dom';

const Confirmation = () => {
  const navigate = useNavigate();

  // Function to handle navigation to the resetPassword page
  const goToResetPassword = () => {
    navigate('/resetPassword'); // Update this path to the correct path for your reset password route
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center', padding: '50px' }}>
      <h1>Check Your Email</h1>
      <p>Please check your inbox for the OTP code. Don't forget to check your spam folder too!</p>
      <button onClick={goToResetPassword} style={{ marginTop: '20px' }}>
        Received OTP?
      </button>
    </div>
  );
};

export default Confirmation;
