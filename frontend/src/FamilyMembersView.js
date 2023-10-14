import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, TableHead, TableBody, TableRow, TableCell } from '@mui/material';
import { useParams } from 'react-router-dom';

function FamilyMembersView() {
    const [familyMemberData, setFamilyMemberData] = useState([]);
    const {patientID} = useParams();

    useEffect(() => {
        axios.get(`http://localhost:8000/patient/viewRegisteredFamilyMembers/${patientID}`)
            .then(response => {
                setFamilyMemberData(response.data);
            })
            .catch(error => {
                console.error('Error fetching doctor data:', error);
            });
    }, []);

    return (
        <div>
            <div style={{ overflowX: 'auto' }}>
                <h1>Registered Family Members</h1>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell><b>Member ID</b></TableCell>
                            <TableCell><b>Name</b></TableCell>
                            <TableCell><b>National ID</b></TableCell>
                            <TableCell><b>Age</b></TableCell>
                            <TableCell><b>Gender</b></TableCell>
                            <TableCell><b>Relation</b></TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {familyMemberData.map(familyMember => (
                            <TableRow key={familyMember._id}>
                                <TableCell>{familyMember._id}</TableCell>
                                <TableCell>{familyMember.name}</TableCell>
                                <TableCell>{familyMember.nationalID}</TableCell>
                                <TableCell>{familyMember.age}</TableCell>
                                <TableCell>{familyMember.gender}</TableCell>
                                <TableCell>{familyMember.relation}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}

export default FamilyMembersView;