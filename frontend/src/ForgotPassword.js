import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; 

function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);
    const [error, setError] = useState(null);
    const navigate = useNavigate(); 

    const requestOTP = async (event) => {
        event.preventDefault();
        setLoading(true);
        setError(null); // reset error before making a new request
        setMessage(null); // reset message before making a new request
    
        try {
            const response = await axios.post('http://localhost:8000/routes/request-otp', { email: email.toLowerCase() });
          

            if (response.status === 200) {
              
                navigate('/confirmation');
               
             
            }
        } catch (error) {
            console.error("Error requesting OTP", error);
    
            // Check for error response and display the corresponding error message
            if (error.response) {
                // Differentiate based on the status code
                if (error.response.status === 400) {
                    setError("Email does not exist in the system");
                } else if (error.response.status === 500) {
                    setError("Server error");
                } else {
                    setError("An unexpected error occurred.");
                }
            } else {
                setError("Error occurred while requesting OTP.");
            }
        } finally {
            setLoading(false);
        }
    };
    

    return (
        <div>
            <h3>Forgot Password</h3>
            <form onSubmit={requestOTP}>
                <label htmlFor="email">Email:</label>
                <input 
                    type="email" 
                    id="email" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    required 
                />
                <button type="submit" disabled={loading}>
                    {loading ? "Requesting OTP..." : "Request OTP"}
                </button>
            </form>
            {message && <p>{message}</p>}
            {error && <p>{error}</p>}
        </div>
    );
}

export default ForgotPassword;
