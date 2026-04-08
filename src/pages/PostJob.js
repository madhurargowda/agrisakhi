import React from "react";

export default function PostJob() {
  return (
    <div>

      {/* Header */}
      <div style={header}>
        <h2 style={{ margin: 0 }}>Post a Job 🌾</h2>
      </div>

      <div className="container">

        <label>Job Title</label>
        <input
          type="text"
          placeholder="Eg: Harvesting Work"
          className="input"
        />

        <label style={{ marginTop: 16, display: "block" }}>
          Location
        </label>
        <input
          type="text"
          placeholder="Enter village / area"
          className="input"
        />

        <label style={{ marginTop: 16, display: "block" }}>
          Wage (₹)
        </label>
        <input
          type="number"
          placeholder="Enter amount"
          className="input"
        />

        <label style={{ marginTop: 16, display: "block" }}>
          Description
        </label>
        <textarea
          placeholder="Describe the job..."
          className="input"
          style={{ height: 100 }}
        />

        <button className="btn-primary">
          Submit Job
        </button>

      </div>

    </div>
  );
}

/* Styles */

const header = {
  background: "#1b5e20",
  color: "white",
  padding: 20,
  borderBottomLeftRadius: 20,
  borderBottomRightRadius: 20
};