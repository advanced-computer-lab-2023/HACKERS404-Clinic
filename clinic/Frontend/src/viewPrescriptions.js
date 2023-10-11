import React, { useState, useEffect } from "react";
import axios from "axios";

const Prescriptions = () => {
  const [prescriptions, setPrescriptions] = useState([]);

  useEffect(() => {
    // Fetch the list of prescriptions from the backend API.
    axios.get(`http://localhost:8000/patient/viewPrescriptions/${patientID}`).then(response => {
      setPrescriptions(response.data);
    });
  }, []);

  return (
    <div>
      <h1>Prescriptions</h1>

      <Table>
        <thead>
          <tr>
            <th>Medication</th>
            <th>Dosage</th>
            <th>Instructions</th>
          </tr>
        </thead>
        <tbody>
          {prescriptions.map((prescription) => (
            <tr key={prescription.id}>
              <td>{prescription.medication}</td>
              <td>{prescription.dosage}</td>
              <td>{prescription.instructions}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default Prescriptions;