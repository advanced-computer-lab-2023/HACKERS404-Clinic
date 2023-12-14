import React, { useState, useEffect } from 'react';
import { Button, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Link as RouterLink, useParams } from 'react-router-dom';
import axios from 'axios';

const ViewContract = () => {
  const navigate = useNavigate();
  const { doctorID } = useParams();
  const [doctor, setDoctor] = useState(null);


  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const response = await axios.get(`http://localhost:8000/api/doctors/${doctorID}`);
        setDoctor(response.data);
      } catch (error) {
        console.error('Error fetching doctor:', error);
      }
    };
    fetchDoctor();
  }, [doctorID]);

  const handleAccept = async () => {
    try {
      await axios.put(`http://localhost:8000/doctor/acceptContract/${doctorID}`);
      navigate(`/doctor-dashboard/${doctorID}`);
    } catch (error) {
      console.error('Error accepting contract:', error);
    }
  };

  const handleReject = () => {
    // Redirect to / when the user rejects the contract
    navigate('/');
  };

  return (
    <div style={{ padding: '16px' }}>
      <Typography variant="h4" gutterBottom>
        EMPLOYMENT CONTRACT
      </Typography>
      <ol>
        <li>
          <Typography variant="body2">
            <b>POSITION AND DUTIES</b><br />
            Employer agrees to employ Employee as a Doctor. Employee agrees to diligently and effectively perform the duties and responsibilities associated with the position.
          </Typography>
        </li>
        <li>
        <Typography variant="body2">
        <b>COMPENSATION</b><br />
          In consideration for services rendered, Employer agrees to pay Employee a base salary of {doctor ? doctor.markup : 'loading...'}$ per Month. Additional compensation, such as bonuses or incentives, may be provided based on performance.
        </Typography>
        </li>
        <li>
          <Typography variant="body2">
            <b>WORK HOURS</b><br />
            Employee's regular working hours shall be 8 Hours for 5 days. Overtime may be required on occasion, and Employee will be compensated for overtime work in accordance with applicable laws.
          </Typography>
        </li>
        <li>
          <Typography variant="body2">
            <b>BENEFITS</b><br />
            Employee may be eligible for certain benefits, including health insurance and retirement plans. The details of benefits will be outlined in a separate Benefits Document.
          </Typography>
        </li>
        <li>
          <Typography variant="body2">
            <b>CONFIDENTIALITY</b><br />
            Employee agrees not to disclose or use any confidential information obtained during employment for personal gain or the benefit of competitors.
          </Typography>
        </li>
        <li>
          <Typography variant="body2">
            <b>TERM OF EMPLOYMENT</b><br />
            This Contract shall commence on 2/2/2024 and continue until terminated by either party with 2 weeks written notice.
          </Typography>
        </li>
        <li>
          <Typography variant="body2">
            <b>TERMINATION</b><br />
            Either party may terminate this Contract for cause with immediate effect in the event of a material breach. Employer reserves the right to terminate employment for any reason with 3 months written notice.
          </Typography>
        </li>
        <li>
          <Typography variant="body2">
            <b>NON-COMPETE</b><br />
            Employee agrees not to engage in any employment or business activity that directly competes with the business of the Employer during the term of employment and for one year after termination.
          </Typography>
        </li>
        <li>
          <Typography variant="body2">
            <b>MISCELLANEOUS</b><br />
            (a) Governing Law: This Contract shall be governed by and construed in accordance with the laws of Jurisdiction.<br />
            (b) Entire Agreement: This Contract constitutes the entire agreement between the parties and supersedes all prior negotiations, understandings, and agreements.
          </Typography>
        </li>
      </ol>
      <div style={{ marginTop: '16px' }}>
        <Button variant="contained" color="primary" onClick={handleAccept}>
          Accept
        </Button>
        <Button variant="contained" color="secondary" onClick={handleReject} style={{ marginLeft: '16px' }}>
          Reject
        </Button>
      </div>
      <Typography variant="body2" style={{ marginTop: '16px' }}>
        IN WITNESS WHEREOF, the parties hereto have executed this Employment Contract as of the Effective Date first above written.
        <br />
        El7a2ni Clinic Admin
      </Typography>
    </div>
  );
};

export default ViewContract;
