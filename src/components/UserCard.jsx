import React, { Component } from "react";

class UserCard extends Component {
  constructor(props) {
    super(props);
    this.state = {
      age: 22,
    };
  }

  componentDidMount() {
    console.log("UserCard Mounted");
  }

  componentDidUpdate(prevProps, prevState) {
    console.log("UserCard Updated");
  }

  componentWillUnmount() {
    console.log("UserCard Removed");
  }

  increaseAge = () => {
    this.setState((prev) => ({ age: prev.age + 1 }));
  };

  render() {
    return (
      <div className="card mb-3">
        <div className="card-body">
          <h5 className="card-title">{this.props.name}</h5>
          <p className="card-text">Age: <strong>{this.state.age}</strong></p>
         <button
  style={{
    backgroundColor: "#3F4E4F",
    color: "white",
    border: "none",
    padding: "8px 16px",
    borderRadius: "6px",
    cursor: "pointer"
  }}
  onClick={this.increaseAge}
>
  Increase Age
</button>

        </div>
      </div>
    );
  }
}

export default UserCard;
