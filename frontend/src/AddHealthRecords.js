import React, { useState } from 'react';
import axios from 'axios';
import { TextField, Button, Typography } from '@mui/material';

function AddHealthRecords({ patientID }) {
    const [healthRecords, setHealthRecords] = useState('');
    const [error, setError] = useState('');

    const handleHealthRecordsChange = (event) => {
        setHealthRecords(event.target.value);
    };

    const handleAddHealthRecords = async (event) => {
        event.preventDefault(); // Prevent form submission

        try {
            const response = await axios.put(`http://localhost:8000/doctor/addHealthRecords/${patientID}`, {
                medicalHistory: healthRecords,
            });

            if (response.status === 200) {
                // Health records added successfully
                console.log(response.data);
                // You can add additional logic, e.g., show a success message, reset the form, etc.
            } else if (response.status === 404) {
                // Patient not found
                setError('Patient not found');
            } else {
                // Handle other error cases
                setError('Failed to add health records');
            }
        } catch (error) {
            // Handle network or other errors
            setError('Failed to add health records');
            console.error('Error:', error);
        }
    };

    return (
        <div>
            <h2>Add Health Records</h2>
            <form onSubmit={handleAddHealthRecords}>
                <TextField
                    label="Medical History"
                    multiline
                    rows={4}
                    variant="outlined"
                    fullWidth
                    value={healthRecords}
                    onChange={handleHealthRecordsChange}
                />
                <Button type="submit" variant="contained" color="primary">
                    Add Health Records
                </Button>
            </form>
            {error && <Typography color="error">{error}</Typography>}
        </div>
    );
}

export default AddHealthRecords;
