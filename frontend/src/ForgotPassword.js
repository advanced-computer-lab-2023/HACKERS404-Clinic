import React, { useState, useEffect} from 'react';
import axios from 'axios';
import { AppBar, Paper, Button, Toolbar, Container, Grid, TextField,CircularProgress, ListItemButton , Drawer, List, ListItem, ListItemText } from '@mui/material';
import { AddCircleOutline, LocalPharmacy, Person,  ExitToApp,Password } from '@mui/icons-material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';



function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);
    const [error, setError] = useState(null);
    const navigate = useNavigate(); 

    const Login = '/';


    useEffect(() => {
        // Disable scrolling when the component mounts
        document.body.style.overflow = 'hidden';
      
        // Re-enable scrolling when the component is unmounted
        return () => {
          document.body.style.overflow = 'auto';
        };
          }, []);

    const requestOTP = async (event) => {
        event.preventDefault();
        setLoading(true);
        setError(null); 
        setMessage(null); 
    
        try {
            const response = await axios.post('http://localhost:8000/routes/request-otp', { email: email.toLowerCase() });

          

            if (response.status === 200) {
              
                navigate('/confirmation');
               
             
            }
        } catch (error) {
            console.error("Error requesting OTP", error);
    
            if (error.response) {
                if (error.response.status === 400) {
                    setError("Email does not exist in the system");
                } else if (error.response.status === 500) {
                    setError("Server error");
                } else {
                    setError("An unexpected error occurred.");
                }
            } else {
                setError("Error occurred while requesting OTP.");
            }
        } finally {
            setLoading(false);
        }
    };
    

    return (

        <div >
        <AppBar style={{ backgroundColor: '#0066ff' }}>
            <Toolbar>
                <Button color="inherit" startIcon={<Password />}  style={{ flexGrow: 1,fontSize: '18px',  marginRight: 1040 }}>
                    Forgot Password
                </Button>
                <Button
                  color= "inherit"
                  style={{ marginLeft: 130 }}
                  startIcon={<ExitToApp />}
                  component={RouterLink}
                  to={Login}
                  onMouseOver={(e) => e.currentTarget.style.color = 'white'}
                  onMouseOut={(e) => e.currentTarget.style.color = ''}
                >
                  Back
                </Button>
            </Toolbar>
        </AppBar>

        <Container maxWidth="sm" style={{ margin: '110px auto',backgroundColor: '#f7fcfe', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)' }}>       
                  <form onSubmit={requestOTP}>
                    <Grid container spacing={3} direction="column">
                      <Grid item>
                        <label htmlFor="email" style={{ fontSize: '20px', color: '#333', fontFamily: 'Arial, sans-serif'  }}>Email:</label>
                        <br>
                        </br>
                        <TextField label="Enter your Email" value={email}    id="email"  type="email" required onChange={(e) => setEmail(e.target.value)} fullWidth />

                      
                      </Grid>
                      
                      <Grid item>
                        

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
                        {loading ? "Requesting OTP..." : "Request OTP"}
                     </button>
                      </Grid>
                    </Grid>
                  </form>
                  <div>
                    {message && <p style={{ color: 'blue', fontSize: '18px', marginTop: '20px' }}>{message}</p>}
                    {error && <p style={{ color: 'blue', fontSize: '18px', marginTop: '20px' }}>{error}</p>}
                  </div>
                </Container>

        
            
        </div>
    );
}

export default ForgotPassword;
