import React, { useEffect,useState } from 'react';
import axios from 'axios';
import { Button, TextField, Typography, Grid } from '@mui/material';
import { Link } from 'react-router-dom';



function HealthPackges() {


    function deleteRecordById(id) {
        axios.delete(`'http://localhost:8000/api/administrator/health-packages/`+id)
          .then(response => {
            // Handle success (e.g., update UI)
            console.log('Record deleted successfully.');
          })
          .catch(error => {
            // Handle error (e.g., show an error message)
            console.error('Error deleting record:', error);
          });
      }
      const handleDeleteClick = (id) => {
        deleteRecordById(id);
      };

const [formData, setFormData] = useState({
    name: '',
    price: '',
    doctorSessionDiscount: '',
    medicineDiscount: '',
    familyMemberDiscount: '',
   
})
const [HealthPackges, setHealthPackges] = useState([]);
const [error, setError] = useState(null);

useEffect(() => {
  const fetchHealthPackges = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/administrator/health-packages');
      setHealthPackges(response.data);
    } catch (err) {
      setError('Error fetching HealthPackges data');
      console.error(err);
    }
  };

  fetchHealthPackges();
}, []);




const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };


  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      // Replace the URL with your API endpoint
      const response = await axios.post('http://localhost:8000/api/administrator/health-packages', formData);
      console.log('Data saved:', response.data);
      // Handle success (e.g., display a success message, redirect user, etc.)
    } catch (error) {
      console.error('Error saving data:', error);
      // Handle error (e.g., display an error message, etc.)
    }
  };



return (
    <form onSubmit={handleSubmit}>
    <Typography variant="h4" gutterBottom>HealthPackges</Typography>
    <Grid container spacing={3} direction="column">
        <Grid item>
        <TextField label="Name" name="name" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
        <TextField label="Price" name="price" type="number" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
        <TextField label="Doctor Session Discount" name="doctorSessionDiscount" type="number" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
        <TextField label="Medicine Discount" name="medicineDiscount" type="number" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
        <TextField label="Family Member Discount" name="familyMemberDiscount" type="number" required onChange={handleChange} fullWidth />
        </Grid>
        <Grid item>
        <Button type="submit" variant="contained" color="primary">Add</Button>
        </Grid>
    </Grid>
    <div>
      <h1>HealthPackges Information</h1>
      {error && <p>{error}</p>}
      <table>
        <thead>
          <tr>
            <th>name</th>
            <th>price</th>
            <th>doctorSessionDiscount</th>
            <th>medicineDiscount</th>
            <th>familyMemberDiscount</th>
            <th>Edit/Delete</th>
          </tr>
        </thead>
        <tbody>
          {HealthPackges.map((HealthPackges) => (
            <tr key={HealthPackges._id}>
              <td>{HealthPackges.name}</td>
              <td>{HealthPackges.price}</td>
              <td>{HealthPackges.doctorSessionDiscount}</td>
              <td>{HealthPackges.medicineDiscount}</td>
              <td>{HealthPackges.familyMemberDiscount}</td>
              <td>
              <Link to={"/healthpackges/edit/"+HealthPackges._id}>edit</Link> | <a href="" onClick={() => { handleDeleteClick(HealthPackges._id)}}>delete</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </form>
);
}

export default HealthPackges;
