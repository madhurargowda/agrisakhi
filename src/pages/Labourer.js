import React from "react";

export default function Labourer() {
  return (
    <div>

      {/* Header */}
      <div style={header}>
        <p style={{ margin: 0 }}>Welcome 👋</p>
        <h2 style={{ margin: 0 }}>Labourer</h2>
      </div>

      <div style={container}>

        {/* Available Jobs */}
        <h3>Available Jobs</h3>

        <div style={card}>
          <div>
            <h3>Harvesting Work</h3>
            <p style={sub}>₹500/day • 2 km away</p>
          </div>
          <button style={button}>Apply</button>
        </div>

        <div style={card}>
          <div>
            <h3>Weeding Work</h3>
            <p style={sub}>₹400/day • 3 km away</p>
          </div>
          <button style={button}>Apply</button>
        </div>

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

const container = {
  padding: 20
};

const card = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: 16,
  border: "2px solid #e0e0e0",
  borderRadius: 16,
  marginTop: 12,
  background: "white"
};

const sub = {
  fontSize: 14,
  color: "#666"
};

const button = {
  background: "#1b5e20",
  color: "white",
  border: "none",
  padding: "10px 16px",
  borderRadius: 10,
  cursor: "pointer"
};