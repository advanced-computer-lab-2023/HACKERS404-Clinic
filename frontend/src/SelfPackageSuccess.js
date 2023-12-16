import React, { useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

function PackageSuccess() {
  const { patientID } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const healthPackageID = urlParams.get('healthPackageID');

    if (healthPackageID) {
      // Fetch family member information
      axios.get(`http://localhost:8000/patient/viewRegisteredFamilyMembers/${patientID}`)
        .then((familyMembersResponse) => {
          const familyMemberIDs = familyMembersResponse.data.map((familyMember) => familyMember._id);

          // Create subscription
          axios.post('http://localhost:8000/api/subscriptions', {
            patientID,
            familyMemberIDs,
            healthPackageID
          }).then((response) => {
            console.log('Subscription created:', response.data);
          }).catch((error) => {
            console.error('Error creating subscription:', error);
          });
        }).catch((error) => {
          console.error('Error fetching family members:', error);
        });
    } else {
      console.error('No healthPackageID found in URL query parameters');
    }

    // Redirect to patient dashboard after 5 seconds
    const redirectTimeout = setTimeout(() => {
      navigate(`/packages-and-subscriptions/${patientID}`);
    }, 3000);

    // Clean up the timeout when the component unmounts
    return () => clearTimeout(redirectTimeout);
  }, [patientID, navigate]);

  const style = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      backgroundColor: '#e8f5e9', // light green background
    },
    box: {
      backgroundColor: 'white',
      borderRadius: '20px',
      padding: '20px',
      textAlign: 'center',
    },
    toolbar: {
      backgroundColor: '#4caf50', // green toolbar
      color: 'white',
      padding: '10px',
      marginBottom: '20px',
      width: '100%',
      textAlign: 'center',
    },
  };

  return (
    <div style={style.container}>
      <div style={style.toolbar}>
        <h1>Confirmation</h1>
      </div>
      <div style={style.box}>
        <h1>Payment Successful</h1>
        <p>Your subscription will be activated shortly.</p>
      </div>
    </div>
  );
}

export default PackageSuccess;