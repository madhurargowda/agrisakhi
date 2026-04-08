import React from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div style={container}>
      
      <h1>Welcome Back</h1>
      <p className="caption">Login to continue</p>

      <div style={{ marginTop: 30 }}>
        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          className="input"
        />

        <label style={{ marginTop: 16, display: "block" }}>
          Password
        </label>
        <input
          type="password"
          placeholder="Enter your password"
          className="input"
        />

        <button
          className="btn-primary"
          onClick={() => navigate("/register")}
        >
          Login
        </button>

        <p style={{ marginTop: 16, textAlign: "center" }}>
          Don’t have an account?{" "}
          <span
            style={{ color: "#1b5e20", cursor: "pointer", fontWeight: 600 }}
            onClick={() => navigate("/register")}
          >
            Sign Up
          </span>
        </p>
      </div>

    </div>
  );
}

const container = {
  padding: 24,
  maxWidth: 400,
  margin: "auto",
  marginTop: "20vh"
};