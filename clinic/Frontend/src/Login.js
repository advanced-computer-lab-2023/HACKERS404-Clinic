import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate(); 

    const handleLogin = async (event) => {
        event.preventDefault(); 

        if (!username || !password) {
            setError('Username and password are required');
            return;
        }

        setLoading(true);
        setError(null);

        try {
          const response = await axios.post('http://localhost:8000/login', { username, password });
          if (response.data.message === 'Login successful') {
              switch(response.data.userType) {
                  case 'Admin':
                      navigate('/AdminDashboard');
                      break;
                  case 'Doctor':
                      navigate('/doctor-dashboard');
                      break;
                  case 'Patient':
                      navigate('/patient-dashboard');
                      break;
                  default:
                      console.error('Unknown user type');
              }
          } else {
              setError('Login failed');
          }
      } catch (error) {
          console.error('Login error', error);
          setError('An error occurred during login. Please try again.');
      } finally {
          setLoading(false);
      }
  };

    return (
        <div>
            <h1>Login</h1>
            <form onSubmit={handleLogin}>
                <label htmlFor="username">Username</label>
                <input 
                    type="text" 
                    id="username"
                    placeholder="Username" 
                    value={username} 
                    onChange={(e) => setUsername(e.target.value)} 
                    required
                />
                <label htmlFor="password">Password</label>
                <input 
                    type="password" 
                    id="password"
                    placeholder="Password" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    required
                />
                <button type="submit" disabled={loading}>
                    {loading ? 'Logging in...' : 'Login'}
                </button>
            </form>
            {error && <p>{error}</p>}
        </div>
    );
}

export default Login;
