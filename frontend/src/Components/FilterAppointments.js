import React, { Component } from "react";
import axios from "axios";

export default class FilterByDateAndTime extends Component {
  constructor(props) {
    super(props);

    this.onChangeDate = this.onChangeDate.bind(this);
    this.onChangeTime = this.onChangeTime.bind(this);

    this.state = {
      Date: "",
      Time: "",
      filteredData: [],
    };
  }

  onChangeDate(e) {
    this.setState({
      Date: e.target.value,
    });
  }

  onChangeTime(e) {
    this.setState({
      Time: e.target.value,
    });
  }

  filterByDateAndTime = async () => {
    const { Date, Time } = this.state;

    try {
      const response = await axios.post("http://localhost:8000/getAppointments", {
        date: Date,
        time: Time,
      });
      console.log("Filtered data:", response.data);

      this.setState({
        filteredData: response.data,
      });
    } catch (error) {
      console.error("Error:", error);
    }
  };

  render() {
    const { Date, Time, filteredData } = this.state;

    return (
      <div>
        <h3>Filter Data by Date and Time</h3>
        <form>
          <div className="form-group">
            <label>Date: </label>
            <input
              type="text"
              required
              className="form-control"
              value={Date}
              onChange={this.onChangeDate}
            />
          </div>

          <div className="form-group">
            <label>Time: </label>
            <input
              type="text"
              required
              className="form-control"
              value={Time}
              onChange={this.onChangeTime}
            />
          </div>

          <div className="form-group">
            <button
              type="button"
              className="btn btn-primary"
              onClick={this.filterByDateAndTime}
            >
              Filter
            </button>
          </div>
        </form>

        <h4>Filtered Data:</h4>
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
              {/* Add other table headers here */}
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item, index) => (
              <tr key={index}>
                <td>{item.Name}</td>
                <td>{item['Email']}</td>
                <td>{item['Age']}</td>
                <td>{item['ContactInfo']}</td>
                <td>{item['Medical History']}</td>
                <td>{item['Purpose']}</td>
                <td>{item['Date']}</td>
                <td>{item['Time']}</td>
                {/* Add other table data fields here */}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}
