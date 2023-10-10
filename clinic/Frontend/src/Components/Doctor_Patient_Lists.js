import React, { Component } from 'react';
import axios from 'axios';

import './Doctorlists.css'; // Import your CSS file for styling

class Doctorlists extends Component {
  constructor(props) {
    super(props);
    this.state = {
      data: [],
    };
  }

  componentDidMount() {
    axios.get('http://localhost:8000/ViewMyPatients')
      .then((response) => {
        console.log('Received data:', response.data);
        this.setState({ data: response.data });
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
        if (error.response) {
          console.error('Response data:', error.response.data);
        } else if (error.request) {
          console.error('No response received:', error.request);
        } else {
          console.error('Error:', error.message);
        }
      });
  }

  render() {
    const { data } = this.state;

    return (
      <div className="patient-info">
        <h1>Patient's Info Table</h1>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>ContactNo</th>
              <th>Medical History</th>
              <th>Purpose</th>
              <th>Date</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={index}>
                <td>{item.Name}</td>
                <td>{item['Email']}</td>
                <td>{item['Age']}</td>
                <td>{item['ContactInfo']}</td>
                <td>{item['Medical History']}</td>
                <td>{item['Purpose']}</td>
                <td>{item['Date']}</td>
                <td>{item['Time']}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}

export default Doctorlists;
