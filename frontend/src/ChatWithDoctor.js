import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, TableHead, TableBody, TableRow, TableCell, TextField, Button, FormControl, InputLabel, MenuItem, Select, Grid } from '@mui/material';
import { useParams, Link as RouterLink, useSearchParams } from 'react-router-dom';

function ChatWithDoctor(){
    const {doctorID, patientID} = useParams();
    const [message, setMessage] = useState("");

    const handleFormSubmit = async (event) => {
        event.preventDefault();
        console.log(`The Message Is: ${message}`);
        setMessage("");
    }

    return (
        <div>
            <form onSubmit={handleFormSubmit}>
                <Grid container spacing={3} direction="row">
                    <TextField
                    type='text'
                    placeholder='Write A Message'
                    name='message'
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    />
                    <Button type='submit' color='primary' variant='contained'>
                        Send
                    </Button>
                </Grid>
            </form>
            {/*TODO Chat Page*/}
        </div>
    );
};

export default ChatWithDoctor;