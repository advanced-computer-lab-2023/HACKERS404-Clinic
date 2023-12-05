import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, TableHead, TableBody, TableRow, TableCell, TextField, Button, FormControl, InputLabel, MenuItem, Select, Grid, IconButton, Divider, InputBase, Paper, Container } from '@mui/material';
import { useParams, Link as RouterLink, useSearchParams } from 'react-router-dom';
import { Send } from '@mui/icons-material';

function ChatWithDoctor({patientView}){
    const {doctorID, patientID} = useParams();
    const [message, setMessage] = useState("");
    const [allMessages, setAllMessages] = useState([]);
    const [patientUserID, setPatientUserID] = useState();
    const [doctorUserID, setDoctorUserID] = useState();
    let i = 0;

    window.onload = async() => {
        await axios.get(`http://localhost:8000/patient/getUserDataID?patientID=${patientID}&&doctorID=${doctorID}`)
        .then((res) => {
            setPatientUserID(res.data.patientUserID);
            setDoctorUserID(res.data.doctorUserID);
        })
        .catch(error => console.error(error));
    };

    useEffect(() => {
        if(doctorUserID && patientUserID){
            axios.get(`http://localhost:8000/getMessagesFromChatRoom?patientUserID=${patientUserID}&&doctorUserID=${doctorUserID}`)
            .then((res) => {
                setAllMessages(res.data.messages);
            })
            .catch(error => console.error(error));
        }
    });

    const handleFormSubmit = async (event) => {
        event.preventDefault();
        console.log(`The Message Is: ${message}`);
        // setAllMessages(allMessages.concat([message]));
        // setMessage("");
        if(patientView){
            axios.post(`http://localhost:8000/patient/sendMessageToDoctor?patientUserID=${patientUserID}&&doctorUserID=${doctorUserID}`, {messageBody: message})
            .then((res) => {})
            .catch(error => console.error(error));
        }else {
            axios.post(`http://localhost:8000/doctor/sendMessageToPatient?patientUserID=${patientUserID}&&doctorUserID=${doctorUserID}`, {messageBody: message})
            .then((res) => {})
            .catch(error => console.error(error));
        }
        setMessage("");
    }

    return (
        <div>
            <Container>
                {allMessages.map((message) => (
                    <p key={i++}>{message.body}</p>
                ))}
            </Container>
            <div style={{
                position: 'sticky',
                bottom: 5,
                height: '10%',
                width: '50%',
                backgroundColor: '#f8f8f8',
                textAlign: 'center'
            }}>
                <Paper
                component="form"
                sx={{ p: '2px 4px', display: 'flex', alignItems: 'center', width: 400 }}
                >
                    <InputBase
                    sx={{ ml: 1, flex: 1 }}
                    placeholder="Write a Message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    multiline
                    />
                    <Divider sx={{ height: 28, m: 0.5 }} orientation="vertical" />
                    <IconButton onClick={handleFormSubmit} type='submit' color="primary" sx={{ p: '10px' }} aria-label="send message">
                        <Send/>
                    </IconButton>
                </Paper>
            </div>
            {/*TODO Chat Page*/}
        </div>
    );
};

export default ChatWithDoctor;