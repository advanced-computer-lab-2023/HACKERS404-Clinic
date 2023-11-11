import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';



function HealthPackagesList() {
    const [healthPackages, setHealthPackages] = useState([]);
    const { patientID } = useParams();
    useEffect(() => {
        fetchHealthPackages();
    }, []);

    const fetchHealthPackages = async () => {
        try {
            const response = await axios.get('http://localhost:8000/api/view-health-packages');
            setHealthPackages(response.data);
        } catch (error) {
            console.error(error);
        }
    };
    const subscribe = async (healthPackageID) => {
        try {
          const response = await axios.get(`http://localhost:8000/patient/viewRegisteredFamilyMembers/${patientID}`);
          const familyMemberIDs = response.data.map((familyMember) => familyMember._id);
          const subscriptionResponse = await axios.post('http://localhost:8000/api/subscriptions', {
            patientID,
            familyMemberIDs,
            healthPackageID
          });
          console.log('Subscription created:', subscriptionResponse.data);
        } catch (error) {
          console.error('Error creating subscription:', error);
        }
      };

      return (
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        {healthPackages.map((healthPackage, index) => (
        <div key={healthPackage._id} style={{ flex: '1', textAlign: 'center' }}>
        {/* Display health package details here */}
        <h3><strong>{healthPackage.name}</strong></h3>
        <p><strong>Price:</strong> {healthPackage.price} EGP</p>
        <p><strong>Doctor Session Discount:</strong> {healthPackage.doctorSessionDiscount}%</p>
        <p><strong>Medicine Discount:</strong> {healthPackage.medicineDiscount}%</p>
        <p><strong>Family Member Discount:</strong> {healthPackage.familyMemberDiscount}%</p>
        <button
        onClick={(e) => {
        subscribe(healthPackage._id);
        e.target.style.backgroundColor = 'silver';
        }}
        style={{
        backgroundColor: index === 0 ? '#964b00' : index === 1 ? '#12af92' : index === 2 ? '#FFB300' : 'inherit',
        width: '90%',
        color: 'white',
        padding: '10px',
        borderRadius: '5px',
        border: 'none',
        cursor: 'pointer',
        marginRight: '10px',
        transition: 'transform 0.3s ease',
        }}
        onMouseOver={(e) => {
        e.target.style.transform = 'scale(1.1)';
        }}
        onMouseOut={(e) => {
        e.target.style.transform = 'scale(1)';
        }}
        >
        Subscribe
        </button>
        </div>
        ))}
        </div>
        );
}

export default HealthPackagesList;