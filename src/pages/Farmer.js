import React from "react";
import { useNavigate } from "react-router-dom";

export default function Farmer() {
  const navigate = useNavigate();

  return (
    <div>

      {/* Header */}
      <div style={header}>
        <p style={{ margin: 0 }}>Good Morning 🌞</p>
        <h2 style={{ margin: 0 }}>Farmer</h2>
      </div>

      <div className="container">

        {/* Post Job Card */}
        <div style={postCard} onClick={() => navigate("/post-job")}>
          <div>
            <h3 style={{ color: "white" }}>Post a Job</h3>
            <p style={{ color: "#c8e6c9", fontSize: 14 }}>
              Find workers quickly
            </p>
          </div>

          <div style={plus}>+</div>
        </div>

        {/* Section */}
        <h3 style={{ marginTop: 20 }}>Nearby Workers</h3>

        {/* Worker Card */}
        <div className="card" style={workerCard}>
          <div style={avatar}>👨</div>

          <div style={{ flex: 1 }}>
            <h3>Ravi Kumar</h3>
            <p className="caption">Harvesting Expert</p>
          </div>

          <div style={distance}>2 km</div>
        </div>

        <div className="card" style={workerCard}>
          <div style={avatar}>👨</div>

          <div style={{ flex: 1 }}>
            <h3>Suresh</h3>
            <p className="caption">Spraying Specialist</p>
          </div>

          <div style={distance}>3.5 km</div>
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

const postCard = {
  background: "#2e7d32",
  borderRadius: 16,
  padding: 20,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  cursor: "pointer"
};

const plus = {
  width: 50,
  height: 50,
  background: "white",
  borderRadius: "50%",
  color: "#1b5e20",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 24
};

const workerCard = {
  display: "flex",
  alignItems: "center",
  gap: 15,
  marginTop: 12
};

const avatar = {
  width: 50,
  height: 50,
  borderRadius: "50%",
  background: "#e8f5e9",
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
};

const distance = {
  background: "#fff3e0",
  padding: "6px 10px",
  borderRadius: 10,
  fontSize: 12
};