import React, { useEffect, useState } from 'react';
import axios from 'axios';

function HealthPackagesList() {
    const [healthPackages, setHealthPackages] = useState([]);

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

    return (
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            {healthPackages.map((healthPackage) => (
                <div key={healthPackage._id} style={{ flex: '1' }}>
                    <h3><strong>{healthPackage.name}</strong></h3>
                    <p><strong>Price:</strong> {healthPackage.price} EGP</p>
                    <p><strong>Doctor Session Discount:</strong> {healthPackage.doctorSessionDiscount}%</p>
                    <p><strong>Medicine Discount:</strong> {healthPackage.medicineDiscount}%</p>
                    <p><strong>Family Member Discount:</strong> {healthPackage.familyMemberDiscount}%</p>
                </div>
            ))}
        </div>
    );
}

export default HealthPackagesList;