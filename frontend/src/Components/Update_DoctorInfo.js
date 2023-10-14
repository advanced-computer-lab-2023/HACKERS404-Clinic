import React, { Component } from 'react';
import axios from 'axios';

class UpdateDoctorInfoComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      userId: '', // Add userId state
      email: '',
      hourlyRate: '',
      affiliation: '',
      successMessage: '',
      errorMessage: '',
    };
  }

  // Function to handle form input changes
  handleInputChange = (e) => {
    const { name, value } = e.target;
    this.setState({ [name]: value });
  };

  // Function to handle form submission
  handleSubmit = async (e) => {
    e.preventDefault();

    // Extract userId from the state
    const { userId } = this.state;

    try {
      const response = await axios.put(`http://localhost:8000/updateUser/${userId}`, this.state);
      console.log('Updated user:', response.data);
      // Display a success message
      this.setState({ successMessage: 'User updated successfully', errorMessage: '' });
    } catch (error) {
      console.error('Error updating user:', error);
      // Display an error message
      this.setState({ successMessage: '', errorMessage: 'Failed to update user' });
    }
  };

  render() {
    return (
      <div>
        <h3>Update User Information</h3>
        <form onSubmit={this.handleSubmit}>
          <div className="form-group">
            <label>User ID:</label>
            <input
              type="text"
              name="userId"
              value={this.state.userId}
              onChange={this.handleInputChange}
            />
          </div>
          <div className="form-group">
            <label>Email:</label>
            <input
              type="text"
              name="email"
              value={this.state.email}
              onChange={this.handleInputChange}
            />
          </div>
          <div className="form-group">
            <label>Hourly Rate:</label>
            <input
              type="number"
              name="hourlyRate"
              value={this.state.hourlyRate}
              onChange={this.handleInputChange}
            />
          </div>
          <div className="form-group">
            <label>Affiliation:</label>
            <input
              type="text"
              name="affiliation"
              value={this.state.affiliation}
              onChange={this.handleInputChange}
            />
          </div>
          <div className="form-group">
            <button type="submit" className="btn btn-primary">
              Update
            </button>
          </div>
          {this.state.successMessage && <p className="success">{this.state.successMessage}</p>}
          {this.state.errorMessage && <p className="error">{this.state.errorMessage}</p>}
        </form>
      </div>
    );
  }
}

export default UpdateDoctorInfoComponent;
