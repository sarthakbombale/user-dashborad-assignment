import React from "react";

const FeatureList = () => {
  const features = [
    "Component-based Architecture",
    "Virtual DOM",
    "JSX",
    "Props and State",
    "Lifecycle Methods",
    "Fragments",
    "Hooks (useState, useEffect)"
  ];

  return (
    <div className="card mb-3">
      <div className="card-body">
        <h6 className="card-subtitle mb-2 text-muted">React Features</h6>
        <ul className="list-group list-group-flush">
          {features.map((item, idx) => (
            <li className="list-group-item" key={idx}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default FeatureList;
