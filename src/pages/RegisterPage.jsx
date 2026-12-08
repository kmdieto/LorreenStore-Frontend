import React from "react";
import { Link } from "react-router-dom";
import "../styles/account-pages.css";

export default function RegisterPage() {
  return (
    <div className="auth-layout">
      <div className="auth-grid">
        <div className="auth-card subtle">
          <div style={{ fontSize: "2.3rem", marginBottom: "8px" }}>🎁</div>
          <h2>Create Your Account</h2>
          <p style={{ margin: 0, color: "rgba(255,255,255,0.84)" }}>Join LorreenStore today</p>
        </div>

        <div className="auth-card">
          <h2>Create Your Account</h2>
          <p style={{ margin: "0 0 18px", color: "rgba(54,57,79,0.7)" }}>Join LorreenStore today</p>

          <form className="auth-form">
            <div className="form-row">
              <label>Full Name</label>
              <input type="text" placeholder="Your name" />
            </div>
            <div className="form-row">
              <label>Email Address</label>
              <input type="email" placeholder="you@example.com" />
            </div>
            <div className="form-row">
              <label>Password</label>
              <input type="password" placeholder="••••••••••" />
            </div>
            <button type="submit" className="primary-btn">Create Account</button>
          </form>

          <div className="oauth-block">
            <div className="oauth-row">Google</div>
            <div className="oauth-row">Facebook</div>
          </div>

          <p style={{ marginTop: "18px", textAlign: "center", color: "rgba(54,57,79,0.7)" }}>
            Already have an account? <Link to="/login" className="auth-link">Login</Link>
          </p>
        </div>

        <div className="auth-card subtle">
          <h2 style={{ marginBottom: 18 }}>Why join us?</h2>
          <div className="mini-box">Exclusive offers</div>
          <div className="mini-box">Fast checkout</div>
          <div className="mini-box">Track orders</div>
        </div>
      </div>
    </div>
  );
}
