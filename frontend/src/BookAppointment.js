import { AppBar, Typography, Button, Toolbar, Container, FormControl, MenuItem, Select } from '@mui/material';
import { AddCircleOutline, Accessibility, EditAttributes } from '@mui/icons-material';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { ExitToApp } from '@mui/icons-material';
import { Link as RouterLink, useParams, useNavigate, useSearchParams } from 'react-router-dom';

function BookAppointment({ myself }){
    const {doctorID, patientID} = useParams();
    const [searchParams] = useSearchParams();
    const date = searchParams.get('date');
    const[onSite, setOnSite] = useState('');
    //
    return (
        <div>
            <AppBar>
                <Typography variant='h6' style={{ flexGrow: 1 }}>
                    Book Appointment
                </Typography>
            </AppBar>
            <Container>
                {(myself) ? (
                    <div>
                        <FormControl>
                            <label>On Site</label>
                            <Select labelId="onSite" name="onSite" onChange={e => setOnSite(e.target.value)} displayEmpty value={onSite}>
                                <MenuItem value="Yes"><em>Yes</em></MenuItem>
                                <MenuItem value="No">No</MenuItem>
                            </Select>
                        </FormControl>
                        <br/><br/><br/>
                        <Button color='primary' variant='contained'>
                            Pay With Wallet
                        </Button>
                        <Button color='primary' variant='contained'>
                            Pay With Credit Card
                        </Button>
                    </div>
                ) : (
                    <div>
                        <FormControl>
                            <label>On Site</label>
                            <Select labelId="onSite" name="onSite" onChange={e => setOnSite(e.target.value)} displayEmpty value={onSite}>
                                <MenuItem value="Yes"><em>Yes</em></MenuItem>
                                <MenuItem value="No">No</MenuItem>
                            </Select>
                        </FormControl>
                        <br/><br/><br/>
                        <Button color='primary' variant='contained'>
                            Pay With Wallet
                        </Button>
                        <Button color='primary' variant='contained'>
                            Pay With Credit Card
                        </Button>
                    </div>
                )}
            </Container>
        </div>
    );
};

export default BookAppointment;