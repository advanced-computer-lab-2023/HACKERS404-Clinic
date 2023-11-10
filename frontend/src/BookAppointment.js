import { AppBar, Typography, Button, Toolbar, Container } from '@mui/material';
import { AddCircleOutline, Accessibility, EditAttributes } from '@mui/icons-material';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { ExitToApp } from '@mui/icons-material';
import { Link as RouterLink, useParams, useNavigate } from 'react-router-dom';

function BookAppointment({ myself }){
    //
    //
    return (
        <div>
            <AppBar>
                <Typography variant='h6' style={{ flexGrow: 1 }}>
                    Book Appointment
                </Typography>
            </AppBar>
        </div>
    );
};

export default BookAppointment;