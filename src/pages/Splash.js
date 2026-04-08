import React from "react";
import { useNavigate } from "react-router-dom";

export default function Splash() {
  const navigate = useNavigate();

  setTimeout(() => {
    navigate("/login");
  }, 2000);

  return (
    <div style={container}>

      {/* Logo Box */}
      <div style={box}>
        <div style={circle}>🌾</div>
      </div>

      {/* Title */}
      <h1 style={title}>AgriSakhi</h1>

      {/* Subtitle */}
      <p style={tagline}>Your Farming Companion</p>

      {/* Kannada */}
      <p style={kannada}>ನಿಮ್ಮ ಕೃಷಿ ಸಂಗಾತಿ</p>

    </div>
  );
}

/* Styles */

const container = {
  height: "100vh",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg, #e8f5e9, #c8e6c9)"
};

const box = {
  width: 140,
  height: 140,
  background: "white",
  borderRadius: 30,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxShadow: "0 10px 40px rgba(27,94,32,0.2)",
  marginBottom: 30
};

const circle = {
  width: 80,
  height: 80,
  background: "#1b5e20",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 36,
  color: "white"
};

const title = {
  fontSize: 34,
  fontWeight: 800,
  color: "#1b5e20"   // ✅ exact dark green
};

const tagline = {
  fontSize: 16,
  color: "#2e7d32",
  marginTop: 8
};

const kannada = {
  fontSize: 14,
  color: "#558b2f",
  marginTop: 4
};