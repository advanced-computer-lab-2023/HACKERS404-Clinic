import React, { useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { AppBar, Typography, Button, Toolbar,  } from '@mui/material';
import { ExitToApp, VideoCall } from '@mui/icons-material';



const Video = () => {
  const {  patientId } = useParams();
  const domain = "https://AhmedHesham.daily.co/";
  const navigate = useNavigate();
  const iframeRef = useRef(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`http://localhost:8000/video-call/Doctor`);
        if (response.status === 200) {
          const script = document.createElement("script");
          script.src = "https://unpkg.com/@daily-co/daily-js";
          script.async = true;

          script.onload = () => {
            const iframe = window.DailyIframe.createFrame({
              iframeStyle: {
                position: "fixed",
                top: "58px", // Adjust the top position as needed
                left: 0,
                width: "100%",
                height: "93%",
                border: "0",
                zIndex: 9999,
              },
              showLeaveButton: true,
            });

            iframe.join({
              url: `${domain}Doctor`,
            });

            // Save the iframe reference for cleanup
            iframeRef.current = iframe;
          };

          document.body.appendChild(script);

          // Cleanup function to remove the script
          return () => {
            document.body.removeChild(script);
          };
        }
      } catch (error) {
        console.error("Error fetching video call data:", error);
      }
    };

    fetchData();

    // Cleanup function to remove the iframe reference
    return () => {
      iframeRef.current = null;
    };
  }, [domain]);

  const handleButtonClick = () => {
    // Navigate to another page when the button is clicked
    window.location.assign(`/patient-dashboard/${patientId}`);
  };

  return (
   
      <AppBar style={{ backgroundColor: '#0066ff' }}>
      <Toolbar>
          <Button color="inherit" startIcon={<VideoCall />}  style={{ flexGrow: 1,fontSize: '18px',  marginRight: 1240 }}>
              VideioCall
          </Button>
          
          <Button
            color= "inherit"
            startIcon={<ExitToApp />}
            onClick={handleButtonClick}
            onMouseOver={(e) => e.currentTarget.style.color = 'white'}
            onMouseOut={(e) => e.currentTarget.style.color = ''}
          >
            Back
          </Button>
      </Toolbar>
  </AppBar>
  );
};

export default Video;
