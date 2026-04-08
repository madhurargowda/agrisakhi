import React from "react";

export default function Service() {
  return (
    <div>

      {/* Header */}
      <div style={header}>
        <p style={{ margin: 0 }}>Welcome 👋</p>
        <h2 style={{ margin: 0 }}>Service Provider</h2>
      </div>

      <div style={container}>

        {/* Services */}
        <h3>Your Services</h3>

        <div style={card}>
          <div>
            <h3>Tractor Service 🚜</h3>
            <p style={sub}>Available in nearby villages</p>
          </div>
          <button style={button}>View</button>
        </div>

        <div style={card}>
          <div>
            <h3>Spraying Service 💧</h3>
            <p style={sub}>Pesticide spraying available</p>
          </div>
          <button style={button}>View</button>
        </div>

        {/* Add Service Button */}
        <button style={addBtn}>
          + Add New Service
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

const addBtn = {
  marginTop: 20,
  width: "100%",
  padding: 14,
  borderRadius: 12,
  border: "2px dashed #1b5e20",
  background: "transparent",
  color: "#1b5e20",
  fontWeight: "700",
  cursor: "pointer"
};