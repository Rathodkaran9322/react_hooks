import React, { useState } from "react";

function StringExample() {
  const [name, setName] = useState("Pratik");
  const [city, setCity] = useState("Pune");

  return (
    <div className="container">
      <div className="row g-3">
        <div className="col-md-4">
          <h2>Change Name</h2>
          <h4>Hello {name}</h4>

          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setName((prev) => (prev === "karan" ? "vaibhav" : "karan"))}
          >
            Change Name
          </button>

          <hr />

          <h2>Change City</h2>
          <h4>City: {city}</h4>

          <button
            type="button"
            className="btn btn-success"
            onClick={() => setCity((prev) => (prev === "Pune" ? "Mumbai" : "Pune"))}
          >
            Change City
          </button>
        </div>
      </div>
    </div>
  );
}

export default StringExample;