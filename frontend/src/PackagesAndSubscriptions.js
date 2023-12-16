import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { format, addYears } from 'date-fns';
import HealthPackagesList from './HealthPackagesList';
import HealthPackage from './HealthPackage';
import axios from 'axios';

const PackagesAndSubscriptions = () => {
    const [latestPackage, setLatestPackage] = useState(null);
    const [subscriptionEndDate, setSubscriptionEndDate] = useState(null);
    const [message, setMessage] = useState(null);
    const { patientID } = useParams();

    useEffect(() => {
        axios.get(`http://localhost:8000/patient/viewSubscribedPackages/${patientID}`)
            .then((res) => {
                setLatestPackage(res.data);

                // Calculate subscription end date (1 year from current date)
                const currentDate = new Date();
                const endDate = addYears(currentDate, 1);
                setSubscriptionEndDate(endDate);
            })
            .catch((error) => {
                console.error(error);
            });
    }, [patientID]);

    const cancelSubscription = async (healthPackageID) => {
        try {
            await axios.post('http://localhost:8000/patient/cancelSubscription', {
                patientID,
                healthPackageID,
            });
            setMessage({ text: 'Subscription Cancelled', color: 'green' });

            // Reset subscription end date to null
            setSubscriptionEndDate(null);
        } catch (error) {
            console.error('Error cancelling subscription:', error);
        }
    };

    return (
        <div>
            <div style={{ marginTop: '80px' }}>
                <HealthPackagesList />
            </div>
            <div style={{ textAlign: 'center' }}>
                <hr />
                <h2 style={{ textAlign: 'center' }}>Currently Subscribed Health Package:</h2>
                <div>
                    {latestPackage ? (
                        <>
                            <HealthPackage key={latestPackage._id} healthPackage={latestPackage} />
                            {subscriptionEndDate && (
                                <p>Subscription End Date: {format(subscriptionEndDate, 'MMMM d, yyyy')}</p>
                            )}
                            <button onClick={() => cancelSubscription(latestPackage._id)}>Cancel Subscription</button>
                        </>
                    ) : (
                        <p>No subscribed health package found</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PackagesAndSubscriptions;