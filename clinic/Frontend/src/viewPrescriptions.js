import React, { useState, useEffect } from "react";
import axios from "axios";
import { Table, TableHead, TableBody, TableRow, TableCell } from '@mui/material';
import { useParams } from "react-router-dom";

const Prescriptions = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const {patientID} = useParams();
  const pathToSelectPrescription = `/patient-dashboard/${patientID}/selectPrescription`;

  useEffect(() => {
    // Fetch the list of prescriptions from the backend API.
    axios.get(`http://localhost:8000/patient/viewPrescriptions/${patientID}`).then(response => {
      setPrescriptions(response.data);
    }).catch(error => {
      console.error("error fetching data:", error)
    });
  });

  

  import React, { useState, useEffect } from "react";
  import axios from "axios";
  import { Table, TableHead, TableBody, TableRow, TableCell } from '@mui/material';
  import { useParams } from "react-router-dom";
  import { TextField } from '@mui/material';

  const Prescriptions = () => {
    const [prescriptions, setPrescriptions] = useState([]);
    const [searchDate, setSearchDate] = useState("");
    const {patientID} = useParams();
    const pathToSelectPrescription = `/patient-dashboard/${patientID}/selectPrescription`;

    useEffect(() => {
      // Fetch the list of prescriptions from the backend API.
      axios.get(`http://localhost:8000/patient/viewPrescriptions/${patientID}`).then(response => {
        setPrescriptions(response.data);
      }).catch(error => {
        console.error("error fetching data:", error)
      });
    }, [patientID]);

    const handleSearch = (event) => {
      setSearchDate(event.target.value);
    }

    const filteredPrescriptions = prescriptions.filter(prescription => prescription.date === searchDate);

    

    import React, { useState, useEffect } from "react";
    import axios from "axios";
    import { Table, TableHead, TableBody, TableRow, TableCell } from '@mui/material';
    import { useParams } from "react-router-dom";
    import { TextField, FormControl, InputLabel, Select, MenuItem } from '@mui/material';

    import axios from "axios";
    import { Table, TableHead, TableBody, TableRow, TableCell } from '@mui/material';
    import { useParams } from "react-router-dom";
    import { TextField, FormControl, InputLabel, Select, MenuItem } from '@mui/material';

    const Prescriptions = () => {
      const [prescriptions, setPrescriptions] = useState([]);
      const [searchDate, setSearchDate] = useState("");
      const [showFilled, setShowFilled] = useState("all");
      const [searchDoctor, setSearchDoctor] = useState("");
      const {patientID} = useParams();
      const pathToSelectPrescription = `/patient-dashboard/${patientID}/selectPrescription`;

      useEffect(() => {
        // Fetch the list of prescriptions from the backend API.
        axios.get(`http://localhost:8000/patient/viewPrescriptions/${patientID}`).then(response => {
          setPrescriptions(response.data);
        }).catch(error => {
          console.error("error fetching data:", error)
        });
      }, [patientID]);

      const handleSearch = (event) => {
        setSearchDate(event.target.value);
      }

      const handleShowFilled = (event) => {
        setShowFilled(event.target.value);
      }

      const handleSearchDoctor = (event) => {
        setSearchDoctor(event.target.value);
      }

      const filteredPrescriptions = prescriptions.filter(prescription => {
        if (showFilled === "all") {
          return true;
        } else if (showFilled === "filled") {
          return prescription.filled;
        } else {
          return !prescription.filled;
        }
      }).filter(prescription => prescription.date === searchDate)
        .filter(prescription => prescription.doctorID.toLowerCase().includes(searchDoctor.toLowerCase()));

      return (
        <div>
          <h1>Prescriptions</h1>
          <TextField label="Search by date" variant="outlined" onChange={handleSearch} />
          <FormControl variant="outlined" sx={{ m: 1, minWidth: 120 }}>
            <InputLabel id="filled-select-label">Show Filled</InputLabel>
            <Select
              labelId="filled-select-label"
              id="filled-select"
              value={showFilled}
              onChange={handleShowFilled}
              label="Show Filled"
            >
              <MenuItem value="all">All</MenuItem>
              <MenuItem value="filled">Filled</MenuItem>
              <MenuItem value="unfilled">Unfilled</MenuItem>
            </Select>
          </FormControl>
          <TextField label="Search by doctor" variant="outlined" onChange={handleSearchDoctor} />
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Patient</TableCell>
                <TableCell>Doctor</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Diagnosis</TableCell>
                <TableCell>Medication</TableCell>
                <TableCell>Filled</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredPrescriptions.map((prescription) => (
                <TableRow key={prescription._id}>
                  <TableCell>{prescription.patientID}</TableCell>
                  <TableCell>{prescription.doctorID}</TableCell>
                  <TableCell>{prescription.date}</TableCell>
                  <TableCell>{prescription.diagnosis}</TableCell>
                  <TableCell>{prescription.medication.join(", ")}</TableCell>
                  <TableCell>{(prescription.filled)? "Yes" : "No"}</TableCell>
                  <TableCell>
                    <Button color="primary" startIcon={<AddCircleOutline />} component={RouterLink} to={pathToSelectPrescription}>
                      Select Prescription
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      );
  };

    export default Prescriptions;
    