import React, { useState, useEffect } from 'react';
import axios from 'axios';

function doctorDetails({ doctorID }) {
    const [doctor, setDoctor] = useState(null);

    useEffect(() => {
        axios.get(`http://localhost:8000/patient/selectDoctor/${doctorID}`)
            .then(response => {
                setDoctor(response.data);
            })
            .catch(error => {
                console.error('Error fetching selected doctor:', error);
            });
    }, []);


    if (!doctor) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <h1>Prescription Details</h1>

            {doctor.map(doctor => (
            <><p key={doctor.doctorID}>ID: {doctor.id}</p>
            <p>Name: {doctor.name}</p>
            <p>Email: {doctor.email}</p>
            <p>Specialty: {doctor.specialty}</p>
            <p>Affiliation: {doctor.affiliation}</p>
            <p>Educational Background:  {doctor.educationalBackground}</p>
            <p>Hourly Rate:  {doctor.hourlyRate}</p></>
        
            ))}
        </div>
    );
}

module.exports = doctorDetails;
