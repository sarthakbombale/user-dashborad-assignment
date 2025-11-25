import React from "react";
import Header from "./components/Header";
import UserCard from "./components/UserCard";
import ProfileDetails from "./components/ProfileDetails";
import FeatureList from "./components/FeatureList";
import Form from "./components/Form";
import VirtualDOMNote from "./components/VirtualDOMNote";

const App = () => {
  return (
    <div className="container my-4">
      <Header name="Spydu Gaikwad" />
      <div className="row">
        <div className="col-lg-6">
          <UserCard name="Spydu Gaikwad" />
          <ProfileDetails />  
        </div>
        <div className="col-lg-6">
          <FeatureList />
          <Form />
        </div>
      </div>

      <div className="row mt-4">
        <div className="col-12">
          <VirtualDOMNote />
        </div>
      </div>
    </div>
  );
};

export default App;