import { AppBar, Typography, Button, Toolbar, Container } from '@mui/material';
import { AddCircleOutline, LocalPharmacy } from '@mui/icons-material';
import {Link as RouterLink} from 'react-router-dom';

function PatientDashboard() {
    return (
        <div>
            <AppBar>
                <Toolbar>
                    <Typography variant="h6" style={{ flexGrow: 1 }}>
                        Login
                    </Typography>
                    <Button color="inherit" startIcon={<AddCircleOutline />} component={RouterLink} to="/addFamilyMember">
                        Add Family Member
                    </Button>
                    <Button color="inherit" startIcon={<LocalPharmacy />} component={RouterLink} to="/register-patient-doctor">
                        Register Patient 
                    </Button>
                </Toolbar>
            </AppBar>
            <Container style={{ marginTop: '2em', backgroundColor: '#f8f8f8', padding: '2em', borderRadius: '8px' }}>
                
            </Container>
        </div>
    );
}

export default PatientDashboard;
