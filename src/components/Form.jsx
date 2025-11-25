import React, { useRef, useState } from "react";

const Form = () => {
  const [username, setUsername] = useState("");
  const emailRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Username:", username);
    console.log("Email:", emailRef.current?.value);
    // Optional: show a simple bootstrap alert (no custom CSS)
    alert(`Submitted:\nUsername: ${username}\nEmail: ${emailRef.current?.value}`);
  };

  return (
    <div className="card mb-3">
      <div className="card-body">
        <h6 className="card-subtitle mb-3 text-muted">User Form</h6>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Username (Controlled)</label>
            <input
              type="text"
              className="form-control"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email (Uncontrolled)</label>
            <input
              type="email"
              className="form-control"
              ref={emailRef}
              placeholder="Enter email"
            />
          </div>

         <button
  type="submit"
  className="btn"
  style={{
    backgroundColor: "#3F4E4F",
    color: "white",
    border: "none"
  }}
>
  Submit
</button>

        </form>
      </div>
    </div>
  );
};

export default Form;
