import React, { useState } from 'react';
import axios from 'axios';
import { AppBar, Typography, Button, Toolbar, Container, MenuItem, Select, FormControl } from '@mui/material';
import { useParams } from 'react-router-dom';

function LinkPatient() {
    const [email, setEmail] = useState('');
    const [mobilePhone, setMobilePhone] = useState('');
    const [relation, setRelation] = useState('');
    const [nationalID, setNationalID] = useState('');
    const {patientID} = useParams();

    const handleLink = async (event) => {
        const form = new FormData();
        form.append('email', email);
        form.append('mobilePhone', mobilePhone);
        form.append('relation', relation);
        form.append('nationalID', nationalID);
        await axios.post(`http://localhost:8000/linkPatient/${patientID}`, form)
        .then(res => {})
        .catch(error => console.error(error));
  };
  

    return (
        <div>
            <AppBar>
                <Toolbar>
                    <Typography variant="h6" style={{ flexGrow: 1 }}>
                        Link Patient
                    </Typography>
                </Toolbar>
            </AppBar>
            <Container style={{ marginTop: '2em', backgroundColor: '#f8f8f8', padding: '2em', borderRadius: '8px' }}>
                <form onSubmit={handleLink}>
                    <label htmlFor="email">Email:&nbsp;</label>
                    <input 
                        type="email" 
                        id="email"
                        placeholder="Email" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <br/><br/>
                    <label htmlFor="mobilephone">Mobile Phone:&nbsp;</label>
                    <input 
                        type="text" 
                        id="mobilePhone"
                        placeholder="Mobile Phone" 
                        value={mobilePhone} 
                        onChange={(e) => setMobilePhone(e.target.value)} 
                    />
                    <br/><br/>
                    <label htmlFor="relation">Relation:&nbsp;</label>
                    <FormControl required>
                        <Select labelId="relation" name="relation" displayEmpty value={relation} onChange={(e) => setRelation(e.target.value)}>
                            <MenuItem value="Son">Son</MenuItem>
                            <MenuItem value="Daughter">Daughter</MenuItem>
                            <MenuItem value="Husband">Husband</MenuItem>
                            <MenuItem value="Wife">Wife</MenuItem>
                        </Select>
                    </FormControl>
                    <br/><br/>
                    <label htmlFor="nationalID">NationalID:&nbsp;</label>
                    <input 
                        type="text" 
                        id="nationalID"
                        placeholder="National ID" 
                        value={nationalID}
                        onChange={(e) => setNationalID(e.target.value)} 
                    />
                    <br/><br/>
                    <Button color='primary' variant='contained' type='submit'>
                        Link Patients
                    </Button>
                    </form>
               </Container>
        </div>
    );
}

export default LinkPatient;
