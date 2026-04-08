import React from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  return (
    <div style={container}>
      
      <h1 style={title}>Select Your Role</h1>
      <p style={subtitle}>ನಿಮ್ಮ ಪಾತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ</p>

      {/* Farmer */}
      <div style={card} onClick={() => navigate("/farmer")}>
        <div style={left}>
          <div style={iconBox}>👨‍🌾</div>
          <div>
            <h2 style={roleText}>Farmer</h2>
            <p style={kannada}>ರೈತ</p>
          </div>
        </div>
        <div style={arrow}>→</div>
      </div>

      {/* Labourer */}
      <div style={card} onClick={() => navigate("/labourer")}>
        <div style={left}>
          <div style={iconBox}>💪</div>
          <div>
            <h2 style={roleText}>Labourer</h2>
            <p style={kannada}>ಕೂಲಿ ಕಾರ್ಮಿಕ</p>
          </div>
        </div>
        <div style={arrow}>→</div>
      </div>

      {/* Service */}
      <div style={card} onClick={() => navigate("/service")}>
        <div style={left}>
          <div style={iconBox}>🚜</div>
          <div>
            <h2 style={roleText}>Service Provider</h2>
            <p style={kannada}>ಸೇವಾ ಪೂರೈಕೆದಾರ</p>
          </div>
        </div>
        <div style={arrow}>→</div>
      </div>

    </div>
  );
}

/* Styles */

const container = {
  padding: 24
};

const title = {
  fontSize: 32,
  fontWeight: "800",
  color: "#1b5e20",
  marginBottom: 8
};

const subtitle = {
  fontSize: 16,
  marginBottom: 24
};

/* ✅ THIS IS THE MAIN BOX YOU WANTED */
const card = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: 20,
  border: "2px solid #e0e0e0",
  borderRadius: 16,
  marginBottom: 20,
  background: "white",
  cursor: "pointer"
};

const left = {
  display: "flex",
  alignItems: "center",
  gap: 16
};

const iconBox = {
  width: 70,
  height: 70,
  background: "#dfeee4",
  borderRadius: 20,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 30
};

const roleText = {
  margin: 0,
  fontSize: 20,
  fontWeight: "700"
};

const kannada = {
  marginTop: 4,
  fontSize: 14
};

const arrow = {
  fontSize: 22,
  color: "#1b5e20"
};