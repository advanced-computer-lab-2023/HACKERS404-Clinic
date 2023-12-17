import React, { useState,useContext, useEffect } from 'react';
import axios from 'axios';
import Doctors from './Doctors';
import { AppBar, Toolbar, Typography, Button, Container, TextField, Grid, Tabs, Tab, Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, } from '@mui/material';
import { AssignmentInd,LocalHospital,RemoveCircleOutline,AddCircleOutline, AdminPanelSettings,ExitToApp ,PersonSearch, Drawer} from '@mui/icons-material';
import SupervisorAccountIcon from '@mui/icons-material/SupervisorAccount';
import { LocalHospital as LocalHospitalIcon, AssignmentInd as AssignmentIndIcon, AddCircleOutline as AddCircleOutlineIcon, ExitToApp as ExitToAppIcon, PersonRemove as PersonRemoveIcon, AdminPanelSettings as AdminPanelSettingsIcon, Visibility as VisibilityIcon, PersonSearch as PersonSearchIcon } from '@mui/icons-material';

import { Link as RouterLink, useParams, useNavigate,Link } from 'react-router-dom';

import { AuthContext } from './App';
import Adminstrator from './Components/Adminstrator';

import CloseIcon from '@mui/icons-material/Close';
import DeleteIcon from '@mui/icons-material/Delete';

import NotificationsIcon from '@mui/icons-material/Notifications';
import './Button.css';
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
        <AppBar style={{ backgroundColor: '#0066ff' }}>
            <Toolbar>
                <SupervisorAccountIcon style={{marginRight: '8px'}} />
                <Typography variant="h6" style={{ flexGrow: 1 }}>
                  Admin Dashboard
                </Typography>
                <Button color="inherit" startIcon={<ExitToApp />} onClick={handleChangePassword}>
                    Change Password
                </Button>
                <Button color="inherit" startIcon={<ExitToApp />} onClick={handleLogout}>
                    Logout
                </Button>
            </Toolbar>
        </AppBar>

        <Container style={{ marginTop: '8em' }}>
            <Container maxWidth="sm" style={{   
                margin: '0px auto',
                backgroundColor: '#f8f8f8',
                padding: '2em',
                borderRadius: '15px',
                boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)',
            }}>
           <div className="dashboard-buttons">
                        <Link to="/admin/doctors" className="dashboard-button">
                        <PersonSearchIcon /> <span className="dashboard-button-label">View Doctors</span>
                        </Link>
                        <Link to="/admin/doctor-registrations" className="dashboard-button">
                            <AssignmentIndIcon /> <span className="dashboard-button-label">Doctors Registrations</span>
                        </Link>
                        <Link to={`/AdminDashboard/healthpackges`} className="dashboard-button">
                            <AddCircleOutlineIcon /> <span className="dashboard-button-label">Health Packages</span>
                        </Link>
                        <Link to={`/admin/remove-user`} className="dashboard-button">
                            <PersonRemoveIcon /> <span className="dashboard-button-label">Remove User</span>
                        </Link>
                        <Link to={Adminstrator} className="dashboard-button">
                            <AdminPanelSettingsIcon /> <span className="dashboard-button-label">Administrator</span>
                        </Link>
                        <Link to={`/AdminDashboard/${adminid}/patient`} className="dashboard-button">
                        <PersonSearchIcon /> <span className="dashboard-button-label">View Patient</span>
                        </Link>
                        <Link to={`/AdminDashboard/${adminid}/admintable`} className="dashboard-button">
                            <PersonSearchIcon /> <span className="dashboard-button-label">View Admin</span>
                        </Link>
                    </div>
        </Container>
        </Container>
    </div>
);
}


export default AdminDashboard;