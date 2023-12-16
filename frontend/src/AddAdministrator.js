import React, { useState } from 'react';
import axios from 'axios';
import { Button, TextField, Box } from '@mui/material';

function AddAdministrator() {
    const [newAdminUsername, setNewAdminUsername] = useState('');
    const [newAdminPassword, setNewAdminPassword] = useState('');
    const [newAdminEmail, setNewAdminEmail] = useState('');

    const handleAddAdmin = async () => {
        try {
            await axios.post('http://localhost:8000/Admindashboard/add-admin', { 
                username: newAdminUsername, 
                password: newAdminPassword, 
                email: newAdminEmail  
            });
            alert('Administrator added successfully!');
        } catch (error) {
            console.error('Error adding administrator:', error);
            alert('Failed to add administrator. Try Again!!');
        }   
    };

    return (
        <Box p={3} style={{ marginTop: '4em' }}>
            <h2>Add Administrator</h2>
            <TextField 
                fullWidth
                variant="outlined"
                margin="normal"
                label="Username" 
                value={newAdminUsername} 
                onChange={(e) => setNewAdminUsername(e.target.value)} 
            />
            <TextField 
                fullWidth
                variant="outlined"
                margin="normal"
                type="password" 
                label="Password" 
                value={newAdminPassword} 
                onChange={(e) => setNewAdminPassword(e.target.value)} 
            />
            <TextField 
                fullWidth
                variant="outlined"
                margin="normal"
                type="Email" 
                label="Email" 
                value={newAdminEmail} 
                onChange={(e) => setNewAdminEmail(e.target.value)}
            />
            <Button variant="contained" color="primary" onClick={handleAddAdmin}>Add Administrator</Button>
        </Box>
    );
}

export default AddAdministrator;    