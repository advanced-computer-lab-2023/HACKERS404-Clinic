import React, { useState } from 'react';
import axios from 'axios';
import { TextField, Button, FormControlLabel, Checkbox } from '@mui/material';

function AddPrescription({ patientID, doctorID }) {
  const [date, setDate] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [medicine, setMedicine] = useState('');
  const [dosage, setDosage] = useState('');
  const [filled, setFilled] = useState(false);
  const [error, setError] = useState('');

  const handleDateChange = (event) => {
    setDate(event.target.value);
  };

  const handleDiagnosisChange = (event) => {
    setDiagnosis(event.target.value);
  };

  const handleMedicineChange = (event) => {
    setMedicine(event.target.value);
  };

  const handleDosageChange = (event) => {
    setDosage(event.target.value);
  };

  const handleFilledChange = (event) => {
    setFilled(event.target.checked);
  };

  const handleAddPrescription = async (event) => {
    event.preventDefault(); 

    try {
      const response = await axios.post(`http://localhost:8000/doctor/addPrescription/${patientID}/${doctorID}`, {
        date,
        diagnosis,
        medication: 
          {
            medicine,
            dosage,
          },
        filled,
      });

      if (response.status === 201) {
        console.log(response.data);
      } else {
        setError('Failed to add prescription');
      }
    } catch (error) {
      // Handle network or other errors
      setError('Failed to add prescription');
      console.error('Error:', error);
    }
  };

  return (
    <div>
      <h2>Add Prescription</h2>
      <form onSubmit={handleAddPrescription}>
        <TextField
          label="Date"
          type="date"
          fullWidth
          value={date}
          onChange={handleDateChange}
        />
        <TextField
          label="Diagnosis"
          fullWidth
          value={diagnosis}
          onChange={handleDiagnosisChange}
        />
        <TextField
          label="Medicine"
          fullWidth
          value={medicine}
          onChange={handleMedicineChange}
        />
        <TextField
          label="Dosage"
          fullWidth
          value={dosage}
          onChange={handleDosageChange}
        />
        <FormControlLabel
          control={<Checkbox checked={filled} onChange={handleFilledChange} />}
          label="Filled"
        />
        <Button type="submit" variant="contained" color="primary">
          Add Prescription
        </Button>
      </form>
      {error && <p>Error: {error}</p>}
    </div>
  );
}

export default AddPrescription;
