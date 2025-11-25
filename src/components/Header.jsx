import React from "react";


const Header = ({ name }) => {
  return (
    <header className="mb-4">
      <div
        className="p-4 text-white rounded"
        style={{ backgroundColor: "#40534C" }}   // <-- yahan color set hota hai
      >
        <h1 className="display-6">Welcome, {name}!</h1>
        <p className="mb-0">User Profile DASHBOARD</p>
      </div>
    </header>
  );
};

export default Header;
