import React, { useState,useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AppBar, Typography, Button, Toolbar, Container } from '@mui/material';
import { AddCircleOutline, LocalHospital, Person, Healing } from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';


import { AuthContext } from './App';



function Login() {
    const { setIsAuthenticated } = useContext(AuthContext);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate(); 

    // Add this to the top of your Login component
    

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
                    contractstatus:response.data.contractstatus,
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
                        navigate(`/AdminDashboard/${response.data.id2}`);
                        break;
                        case 'Doctor':
                            console.log('Contract status:', response.data.userType); // Print contract status
                            console.log(`Contract status: ${response.data.status}`);

                            if (response.data.contractstatus == 'pending') {
                                navigate(`/ViewContract/${response.data.id2}`);
                            } else if (response.data.contractstatus == 'accepted') {
                                navigate(`/doctor-dashboard/${response.data.id2}`);
                                console.log("CAME HERE");
                            }
                            break;
                    case 'Patient':
                        navigate(`/patient-dashboard/${response.data.id2}`);
                        break;
                    default:
                        setError({ message: 'Unknown user type', color: 'red' });
                }
            } else {
                if (response.data.message === 'Your application to join the platform is pending') {
                    setError('Your application to join the platform is pending');

                    
                } else if (response.data.message === 'Your application to join the platform has been rejected') {
                    setError("Your application to join the platform has been rejected");
                }else{
                   setError('Invalid credentials');

                }
                
            }
        } catch (error) {
            
            setError("Login Error");
            console.error('Login error', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div >
        <Container maxWidth="sm" style={{ margin: '150px auto', backgroundColor: '#f8f8f8', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)' }}>       
             <form onSubmit={handleLogin}>
             <label htmlFor="username" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif' }}>Username</label>
                <br></br>
                <input 
                    type="text" 
                    id="username"
                    placeholder="Username" 
                    value={username} 
                    onChange={(e) => setUsername(e.target.value)} 
                    required
                    style={{ marginBottom: '20px', padding: '10px', fontSize: '16px', width: '100%', borderRadius: '4px' }}
                />
                <br></br>
                <label htmlFor="password" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif' }}>Password</label>
                <br></br>
                <input 
                    type="password" 
                    id="password"
                    placeholder="Password" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    required
                    style={{ marginBottom: '20px', padding: '10px', fontSize: '16px', width: '100%', borderRadius: '4px' }}
                />
                <br></br>
                <button 
                    type="submit" 
                    disabled={loading} 
                    style={{ 
                        backgroundColor: '#0066ff', 
                        color: 'white', 
                        padding: '15px 32px', 
                        textAlign: 'center', 
                        textDecoration: 'none', 
                        display: 'inline-block', 
                        fontSize: '16px', 
                        margin: '4px 0px', 
                        cursor: 'pointer',
                        transition: 'background-color 0.3s ease',
                        borderRadius: '4px',

                    }}
                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'lightblue'}
                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#0066ff'}
                >
                    {loading ? 'Logging in...' : 'Login'}
                </button>
                </form>
                 <p style={{ marginTop: '20px', fontSize: '20px', color: '#66a3ff' }}>  {/* You can adjust the style as you see fit */}
                 <RouterLink 
                     to="/ForgotPassword" 
                     style={{  color: '#0066ff' }}
                     onMouseOver={(e) => e.currentTarget.style.color = 'darkblue'}
                     onMouseOut={(e) => e.currentTarget.style.color = '#0066ff'}
                 >
                     Forgot password?
                 </RouterLink>
                 </p>

                 {error && 
                     <p style={{ color: 'blue', fontSize: '18px', marginTop: '20px' }}>
                         {error}
                     </p>
                 }
           </Container>
        
       
    </div>
    );
}

  

export default Login;
