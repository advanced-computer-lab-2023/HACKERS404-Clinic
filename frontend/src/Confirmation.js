import React, { useState, useEffect} from 'react';
import axios from 'axios';
import { AppBar, Paper, Button, Toolbar, Container, Grid, TextField,CircularProgress, ListItemButton , Drawer, List, ListItem, ListItemText } from '@mui/material';
import { AddCircleOutline, LocalPharmacy, Check,  LocalHospital,ExitToApp } from '@mui/icons-material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';



const Confirmation = () => {
  const navigate = useNavigate();



  const ForgotPassword = '/ForgotPassword';
  useEffect(() => {
    // Disable scrolling when the component mounts
    document.body.style.overflow = 'hidden';
  
    // Re-enable scrolling when the component is unmounted
    return () => {
      document.body.style.overflow = 'auto';
    };
      }, []);
  // Function to handle navigation to the resetPassword page
  const goToResetPassword = () => {
    navigate('/resetPassword'); // Update this path to the correct path for your reset password route
  };

  return (
    <div >


        <AppBar style={{ backgroundColor: '#0066ff' }}>
            <Toolbar>
                <Button color="inherit" startIcon={<Check />}  style={{ flexGrow: 1,fontSize: '18px',  marginRight: 1100 }}>
                    Confirmation
                </Button>
                <Button
                  color= "inherit"
                  style={{ marginLeft: 130 }}
                  startIcon={<ExitToApp />}
                  component={RouterLink}
                  to={ForgotPassword}
                  onMouseOver={(e) => e.currentTarget.style.color = 'white'}
                  onMouseOut={(e) => e.currentTarget.style.color = ''}
                >
                  Back
                </Button>
            </Toolbar>
        </AppBar>

        <Container maxWidth="sm" style={{ margin: '110px auto',backgroundColor: '#f7fcfe', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)' }}>       
                    <Grid container spacing={3} direction="column">
                      <Grid item>
                      <h1>Check Your Email</h1>
                      <p>Please check your inbox for the OTP code. Don't forget to check your spam folder too!</p>
                      </Grid>
                      
                      <Grid item>
                        

                        <button 
                        type="submit" 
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
                        onClick={goToResetPassword}
                        onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'lightblue'}
                        onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#0066ff'}
                    >
                          Received OTP?
                    </button>
                      </Grid>
                    </Grid>
                 
                </Container>


    
      </div>
  );
};

export default Confirmation;
