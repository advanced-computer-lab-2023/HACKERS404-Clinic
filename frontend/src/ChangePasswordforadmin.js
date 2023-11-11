import React, { useState } from 'react';
import axios from 'axios';

function ChangePasswordforadmin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleChangePassword = async () => {
    try {
      if (!email || !password ) {
        alert('Please fill in all fields.');
        return;
      }

      const response = await axios.put('http://localhost:8000/Admin/changePasswordforadmin', {
        email,
        password
      });

      alert(response.data.message);
    } catch (error) {
      console.error('Error changing password:', error);
      alert('Failed to change password. Please try again!');
    }
  };

  return (
    <div>
      <h2>Change Password</h2>
      <label>
        Email:
        <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <br />
      <label>
        Current Password:
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </label>
      <br />
      <br />
      <button onClick={handleChangePassword}>Change Password</button>
    </div>
  );
}

export default ChangePasswordforadmin;
