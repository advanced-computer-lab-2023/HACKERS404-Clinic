import React, { useState,useContext, useEffect } from 'react';
import axios from 'axios';
import Doctors from './Doctors';
import { AppBar, Toolbar, Typography, Button, Container, TextField, Grid, Tabs, Tab, Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, } from '@mui/material';
import { AddCircleOutline, AdminPanelSettings,ExitToApp ,PersonSearch} from '@mui/icons-material';

import { Link as RouterLink, useParams, useNavigate } from 'react-router-dom';

import { AuthContext } from './App';
import Adminstrator from './Components/Adminstrator';
function AdminDashboard() {
    const navigate = useNavigate();
    const {adminid} = useParams();
    const { setIsAuthenticated } = useContext(AuthContext);
    const [newAdminUsername, setNewAdminUsername] = useState('');
    const [newAdminPassword, setNewAdminPassword] = useState('');
    const [newAdminEmail, setNewAdminEmail] = useState('');
    const [removeUsername, setRemoveUsername] = useState('');
    const [value, setValue] = useState(0);
    const [markup, setMarkup] = useState('');
    const [doctorMarkup, setDoctorMarkup] = useState('');
    const healthpackges = `/AdminDashboard/healthpackges`;
    const Adminstrator = `/AdminDashboard/${adminid}/adminstrator`;
    const Patient = `/AdminDashboard/${adminid}/patient`;
    const AdminTable = `/AdminDashboard/${adminid}/admintable`;

    const [doctors, setDoctors] = useState([]);
    
    useEffect(() => {
        const fetchUnapprovedDoctors = async () => {
            try {
                const response = await axios.get('http://localhost:8000/api/adminstrator/unapproved-doctors');
                console.log('Unapproved Doctors:', response.data);
                setDoctors(response.data);
            } catch (error) {
                console.error('Error fetching unapproved doctors:', error);
            }
        };
        fetchUnapprovedDoctors();
    }, []);
    const handleApprove = (id) => {
        axios.put(`http://localhost:8000/api/adminstrator/approve-doctor/${id}`, { markup: doctorMarkup })
            .then(res => {
                setDoctors(doctors.filter(doctor => doctor._id !== id));
                setDoctorMarkup('');
            })
            .catch(error => {
                console.error('Error approving doctor:', error);
            });
    };
    const handleReject = async (id) => {
        try {
          await axios.put(`http://localhost:8000/api/adminstrator/reject-doctor/${id}`);
          console.log('Doctor rejected successfully');
          // Remove the rejected doctor from the doctors array
          setDoctors(doctors.filter(doctor => doctor._id !== id));
        } catch (error) {
          console.error('Error rejecting doctor:', error);
        }
      };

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
    

    const handleRemoveUser = async () => {
        try {
            await axios.post('http://localhost:8000/Admindashboard/remove-user', { username: removeUsername });
            alert('User removed successfully!');
        } catch (error) {
            console.error('Error removing user:', error);
            alert('Failed to remove user. Please try again!!');
        }
    };

    const handleChange = (event, newValue) => {
      setValue(newValue);
  };

  const handleLogout = () => {
    axios.get('http://localhost:8000/logout')
    .then((response) => {
        if (response.data.success) {
            localStorage.removeItem('userSession'); // or 'userToken' based on your implementation
            setIsAuthenticated(false); // Update AuthContext state
            navigate('/'); // Navigate to login page
        } else {
            console.error('Logout failed:', response.data.message);
        }
    })
    .catch((error) => {
        console.error('Logout failed:', error);
    });
};
const handleChangePassword=()=>{
    localStorage.removeItem('passwordChanged');
    navigate(`/AdminDashboard$/{adminid}/ChangePasswordforadmin`);
}



  return (
    <div>
     
        <AppBar position="static">
            
    <Toolbar>
        <Typography variant="h6" style={{ flexGrow: 1 }}>
            Welcome to the Admin Dashboard
        </Typography>
        <Button color="inherit" startIcon={<ExitToApp />} onClick={handleLogout}>
            Logout
        </Button>
                <Button color="inherit" startIcon={<ExitToApp />} onClick={handleChangePassword}>
                    Change Password
                </Button>
    </Toolbar>
</AppBar>

        <Container style={{ marginTop: '2em', padding: '2em' }}>
            <h1>Admin Dashboard</h1>
            <AppBar position="static" color="default">
                <Tabs value={value} onChange={handleChange} indicatorColor="primary" textColor="primary" variant="fullWidth">
                    <Tab label="Add Administrator" />
                    <Tab label="Remove User" />
                    <Tab label="Doctors" />
                    <Tab label="Doctors Registrations" />
                </Tabs>
            </AppBar>
           
            <TabPanel value={value} index={0}>
                    <Button color="inherit" startIcon={<AddCircleOutline />} component={RouterLink} to={healthpackges}>
                        Health Packages
                    </Button>
                    <Button color="inherit" startIcon={<AdminPanelSettings />} component={RouterLink} to={Adminstrator}>
                        Adminstrator
                    </Button>
                    <Button color="inherit" startIcon={<PersonSearch />} component={RouterLink} to={Patient}>
                            View Patient
                    </Button>

                    <Button color="inherit" startIcon={<PersonSearch />} component={RouterLink} to={AdminTable}>
                            View Admin
                    </Button>
                    
                <Box p={3}>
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
                        onChange={(e) => setNewAdminEmail(e.target.value)} />
                    <Button variant="contained" color="primary" onClick={handleAddAdmin}>Add Administrator</Button>
                  
                </Box>
            </TabPanel>
            <TabPanel value={value} index={1}>
                <Box p={3}>
                    <h2>Remove User</h2>
                    <TextField 
                        fullWidth
                        variant="outlined"
                        margin="normal"
                        label="Username" 
                        value={removeUsername} 
                        onChange={(e) => setRemoveUsername(e.target.value)} 
                    />
                    <Button variant="contained" color="secondary" onClick={handleRemoveUser}>Remove User</Button>
                </Box>
            </TabPanel>
            <TabPanel value={value} index={2}>
                 <Doctors />
            </TabPanel>
            <TabPanel value={value} index={3}>
            <Box p={3}>
                <h2>Doctor Registrations</h2>
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Name</TableCell>
                                <TableCell>Email</TableCell>
                                <TableCell>Specialty</TableCell>
                                <TableCell>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
    {doctors.map(doctor => (
        <TableRow key={doctor._id}>
            <TableCell>{doctor.name}</TableCell>
            <TableCell>{doctor.email}</TableCell>
            <TableCell>{doctor.specialty}</TableCell>
            <TableCell>
                <TextField 
                    fullWidth
                    variant="outlined"
                    margin="normal"
                    label="Markup" 
                    value={doctorMarkup} 
                    onChange={(e) => setDoctorMarkup(e.target.value)} 
                />
                <Button variant="contained" color="primary" onClick={() => handleApprove(doctor._id)} style={{ width: '50%' }}>
                    Approve
                </Button>
                <Button variant="contained" color="secondary" onClick={() => handleReject(doctor._id)} style={{ width: '50%' }}>
                    Reject
                </Button>
            </TableCell>
        </TableRow>
    ))}
</TableBody>
                    </Table>
                </TableContainer>
            </Box>
        </TabPanel>
        </Container>
    </div>
);
}

function TabPanel(props) {
const { children, value, index, ...other } = props;

return (
    <div
        role="tabpanel"
        hidden={value !== index}
        id={`simple-tabpanel-${index}`}
        aria-labelledby={`simple-tab-${index}`}
        {...other}
    >
        {value === index && (
            <Box>
                <Typography>{children}</Typography>
            </Box>
        )}
    </div>
);
}

export default AdminDashboard;