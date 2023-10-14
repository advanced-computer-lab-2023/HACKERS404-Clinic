import React, { Component } from "react";
import axios from "axios";

export default class SearchByName extends Component {
  constructor(props) {
    super(props);

    this.onChangeName = this.onChangeName.bind(this);

    this.state = {
      Name: "",
      filteredData: [],
    };
  }

  onChangeName(e) {
    this.setState({
      Name: e.target.value,
    });
  }

  filterByName = async () => {
    const { Name } = this.state;

    try {
      const response = await axios.post("http://localhost:8000/namefilter", {
        Name: Name,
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
    const { Name, filteredData } = this.state;

    return (
      <div>
        <h3>Filter Data by Name</h3>
        <form>
          <div className="form-group">
            <label>Name: </label>
            <input
              type="text"
              required
              className="form-control"
              value={Name}
              onChange={this.onChangeName}
            />
          </div>

          <div className="form-group">
            <button
              type="button"
              className="btn btn-primary"
              onClick={this.filterByName}
            >
              Search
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
                <td>{item.Email}</td>
                <td>{item.Age}</td>
                <td>{item.ContactInfo}</td>
                <td>{item['Medical History']}</td>
                <td>{item.Purpose}</td>
                <td>{item.Date}</td>
                <td>{item.Time}</td>
                {/* Add other table data fields here */}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}
