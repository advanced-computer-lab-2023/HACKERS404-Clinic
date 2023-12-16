import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { createRoot } from 'react-dom/client';
import PaymentMethodSelection from './PaymentMethodSelection';

function HealthPackagesList() {
  const [healthPackages, setHealthPackages] = useState([]);
  const { patientID } = useParams();
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();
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
      // Fetch family member information
      const familyMembersResponse = await axios.get(`http://localhost:8000/patient/viewRegisteredFamilyMembers/${patientID}`);
      const familyMemberIDs = familyMembersResponse.data.map((familyMember) => familyMember._id);
  
      // Continue with subscription logic
      const paymentMethod = await selectPaymentMethod();
  
      if (paymentMethod === 'wallet') {
        await purchasePackageWithWallet(patientID, healthPackageID, familyMemberIDs);
      } else if (paymentMethod === 'creditCard') {
        const response = await axios.post('http://localhost:8000/patient/create-checkout-session-for-package', {
          patientID,
          familyMemberIDs,
          packageID: healthPackageID
        });
  
        window.location = response.data.url;
      }
    } catch (error) {
      console.error('Error creating subscription:', error);
    }
  };
  

  const purchasePackageWithWallet = async (patientID, healthPackageID, familyMemberIDs) => {
    try {
      const res = await axios.post(`http://localhost:8000/patient/purchasePackage/${patientID}/${healthPackageID}`);
      // Handle success case
      setMessage({ text: 'Payment Successful', color: 'green' });
      setTimeout(() => {
        window.location.reload(); // Refresh the page after 1 second
      }, 2000);
      console.log(res);
  
      // Now, make the subscription API call
      const subscriptionResponse = await axios.post('http://localhost:8000/api/subscriptions', {
        patientID,
        familyMemberIDs,
        healthPackageID
      });
  
      console.log('Subscription created:', subscriptionResponse.data);
  
    } catch (error) {
      if (error.response && error.response.status === 400) {
        // Handle insufficient balance case
        setMessage({ text: 'Insufficient Balance', color: 'red' });
        setTimeout(() => {
          window.location.reload(); // Refresh the page after 1 second
        }, 3000);
      } else {
        console.error('Error:', error.message);
      }
    }
  };
  
  const selectPaymentMethod = async () => {
    return new Promise((resolve) => {
      const handleSelectPaymentMethod = (paymentMethod) => {
        resolve(paymentMethod);
      };

      const container = document.getElementById('payment-method-selection');
      const root = createRoot(container);
      root.render(<PaymentMethodSelection onSelectPaymentMethod={handleSelectPaymentMethod} />);
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {message && 
        <div style={{ 
          backgroundColor: 'white', 
          padding: '10px', 
          borderRadius: '5px', 
          width: '96%', 
          textAlign: 'center',
          marginBottom: '20px',
          marginRight: '15px',
          border: '2px dashed black'
        }}>
          <p style={{ color: message.color }}>
            {message.text}
          </p>
        </div>
      }
      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
        {healthPackages.map((healthPackage, index) => {
          const buttonColor = index === 0 ? '#964b00' : index === 1 ? '#12af92' : index === 2 ? '#FFB300' : 'inherit';
          return (
            <div 
              key={healthPackage._id} 
              style={{ 
                flex: '1', 
                textAlign: 'center', 
                backgroundColor: 'white', 
                borderRadius: '5px', 
                border: `2px solid ${buttonColor}`, 
                padding: '10px' ,
                marginRight: '15px'
              }}
            >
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
                  backgroundColor: buttonColor,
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
          );
        })}
        {/* Add the payment method selection container here */}
        <div id="payment-method-selection"></div>
      </div>
    </div>
  );
}

export default HealthPackagesList;

