import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { IconButton, Divider, InputBase, Paper, Container, AppBar, Toolbar, Button } from '@mui/material';
import { useParams, Link as RouterLink, useSearchParams } from 'react-router-dom';
import { ExitToApp, PersonSearch, Send } from '@mui/icons-material';
import { firestore } from '../Firebase';
import {addDoc, collection, getDocs, doc, getDoc, updateDoc} from 'firebase/firestore';

const ChatWithPharmacist = () => {
    const { doctorID, doctorUserID, pharmacistUserID, pharmacistID } = useParams();
    const [docID, setDocID] = useState("");
    const [firestoreData, setFirestoreData] = useState([]);
    const [allMessages, setAllMessages] = useState([]);
    const [message, setMessage] = useState("");
    let i = 0;
    const viewPharmacists = `/doctor-dashboard/${doctorID}/viewPharmacists`;

    window.onload = async () => {
        await getDocs(collection(firestore, "ChatRooms"))
        .then(async(querySnapshot) => {
            const data = querySnapshot.docs.map((doc) => ({...doc.data(), id: doc.id}));
            console.log(data);
            let present = false;
            let ChatRoom;
            for(let i = 0; i < data.length; i++){
                if(data[i].firstParticipantID == pharmacistID && data[i].secondParticipantID == doctorID){
                    present = true;
                    ChatRoom = data[i];
                    break;
                }
            }
            console.log(present);
            if(!present){
                const chatRoomDoc = {
                    firstParticipantID: pharmacistID,
                    secondParticipantID: doctorID,
                    messages: []
                };
                setFirestoreData([]);
                const document = await addDoc(collection(firestore, "ChatRooms"), chatRoomDoc);
                setDocID(document.id);
                console.log(docID);
            }else {
                setDocID(ChatRoom.id);
                setFirestoreData(ChatRoom);
                setAllMessages(ChatRoom.messages);
            }
        })
        .catch((error) => console.error(error));
    };

    useEffect(() => {
        if(doctorUserID && docID){
            const docRef = doc(firestore, "ChatRooms", docID);
            const docSnapshot = getDoc(docRef)
            .then((e) => {
                if(e.exists()){
                    setFirestoreData(e.data());
                    setAllMessages(e.data().messages);
                }
            })
            .catch(error => console.error(error));
        }
    });

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        console.log(`The Message Is: ${message}`);
        const docRef = doc(firestore, "ChatRooms", docID);
        firestoreData.messages.push({body: message, senderID: doctorUserID});
        await updateDoc(docRef, firestoreData);
        const chatContainer = document.getElementById('chat-container');
        chatContainer.scrollTop = chatContainer.scrollHeight;
        setMessage("");
    };
    return (
        <div>
            <Container id="chat-container" style={{  marginTop: '7%', backgroundColor: '#f7fcfe', padding: '3em', borderRadius: '15px', boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)', overflowY: 'auto', maxHeight: '70vh' }}>
                {allMessages.map((message) => (
                    <div style={{
                        backgroundColor: message.senderID === doctorUserID ? '#4073FF' : '#AF38EB',
                        border: '1px solid #ddd',
                        borderRadius: '10px',
                        padding: '10px',
                        margin: '10px',
                        width: 'fit-content',
                        marginLeft: message.senderID === doctorUserID ? 'auto' : '0', // Align to the left if patient's message
                        // textAlign: patientView ? 'right' : 'left', // Adjust text alignment based on patientView
                    }}>
                        <p key={i++}>{message.body}</p>
                    </div>
                ))}
                <div style={{
                position: 'sticky',
                bottom: 5,
                height: '10%',
                width: '50%',
                backgroundColor: '#f8f8f8',
                margin: 'auto',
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
            </Container>
        </div>
    );
};

export default ChatWithPharmacist;