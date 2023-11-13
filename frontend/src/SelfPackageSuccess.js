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
      navigate(`/patient-dashboard/${patientID}`);
    }, 5000);

    // Clean up the timeout when the component unmounts
    return () => clearTimeout(redirectTimeout);
  }, [patientID, navigate]);

  return (
    <div>
      <h1>Payment Successful</h1>
      <p>Your subscription will be activated shortly.</p>
    </div>
  );
}

export default PackageSuccess;