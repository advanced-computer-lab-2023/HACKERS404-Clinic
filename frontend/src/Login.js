import React, { useState,useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AppBar, Typography, Button, Toolbar, Container } from '@mui/material';
import { AddCircleOutline, LocalPharmacy } from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';

import { AuthContext } from './App';
function Login() {
    const { setIsAuthenticated } = useContext(AuthContext);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate(); 

    const handleLogin = async (event) => {
        event.preventDefault(); 
        
        if (!username || !password) {
            setError({ message: 'Username and password are required', color: 'red' });
            return;
        }
        
        setLoading(true);
        setError(null);
        
        try {
            const response = await axios.post('http://localhost:8000/login', { username, password });
            if (response.data.message === 'Login successful') {
                // Store user session information in local storage
                setIsAuthenticated(true);
                const userSessionData = {
                    userType: response.data.userType,
                    userID: response.data.ID
                };
                localStorage.setItem('userSession', JSON.stringify(userSessionData));
                for (let i = 0; i < localStorage.length; i++) {
                    const key = localStorage.key(i);
                    const value = localStorage.getItem(key);
                    console.log(`${key}: ${value}`);
                }
                  
                // Navigate based on user type
                switch(response.data.userType) {
                    case 'Admin':
                        navigate(`/AdminDashboard`);
                        break;
                    case 'Doctor':
                        navigate(`/doctor-dashboard/${response.data.id2}`);
                        break;
                    case 'Patient':
                        navigate(`/patient-dashboard/${response.data.id2}`);
                        break;
                    default:
                        setError({ message: 'Unknown user type', color: 'red' });
                }
            } else {
                let color = '';
                if (response.data.message === 'Your application to join the platform is pending') {
                    color = 'orange';
                } else if (response.data.message === 'Your application to join the platform has been rejected') {
                    color = 'red';
                }
                setError({ message: 'Login failed: ' + response.data.message, color: color });
            }
        } catch (error) {
            let errorMessage = 'An error occurred during login. Please try again.';
            let color = 'red';
            if (error.response && error.response.data.message) {
                errorMessage = error.response.data.message;
                if (errorMessage === 'Your application to join the platform is pending') {
                    color = 'orange';
                } else if (errorMessage === 'Your application to join the platform has been rejected') {
                    color = 'red';
                }
            }
            setError({ message: errorMessage, color: color });
            console.error('Login error', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <AppBar>
                <Toolbar>
                    <Typography variant="h6" style={{ flexGrow: 1 }}>
                        Login
                    </Typography>
                    <Button color="inherit" startIcon={<AddCircleOutline />} component={RouterLink} to="/ViewContract">
                        Register Doctor
                    </Button>
                    <Button color="inherit" startIcon={<LocalPharmacy />} component={RouterLink} to="/register-patient-doctor">
                        Register Patient
                    </Button>
                </Toolbar>
            </AppBar>
            <Container style={{ marginTop: '2em', backgroundColor: '#f8f8f8', padding: '2em', borderRadius: '8px' }}>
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
                {error && <p style={{ color: error.color }}>{error.message}</p>}
                <p style={{ marginTop: '10px' }}>
                    <RouterLink to="/ForgotPassword">Forgot password?</RouterLink>
                </p>
            </Container>
        </div>
    );
}

export default Login;
