import React from "react";
import { Link } from "react-router-dom";
import "../styles/account-pages.css";

export default function LoginPage() {
  return (
    <div className="auth-layout">
      <div className="auth-grid">
        <div className="auth-card subtle">
          <div className="mini-box">
            <div style={{ fontSize: "2rem", marginBottom: "8px" }}>🛍️</div>
            <h2 style={{ margin: 0 }}>Welcome Back!</h2>
          </div>
          <div className="mini-box" style={{ marginTop: "16px" }}>
            <div style={{ fontSize: "1.2rem", fontWeight: 700 }}>Login</div>
          </div>
        </div>

        <div className="auth-card">
          <h2>Welcome Back!</h2>
          <p style={{ margin: "0 0 18px", color: "rgba(54,57,79,0.7)" }}>Login to your account</p>

          <form className="auth-form">
            <div className="form-row">
              <label>Email Address</label>
              <input type="email" placeholder="hello@gmail.com" />
            </div>
            <div className="form-row">
              <label>Password</label>
              <input type="password" placeholder="•••••••••" />
            </div>
            <div className="inline-row">
              <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <input type="checkbox" />
                <span>Remember Me</span>
              </label>
              <a href="#">Forgot Password?</a>
            </div>
            <button type="submit" className="primary-btn">Login</button>
          </form>

          <div className="oauth-block">
            <div className="oauth-row">Google</div>
            <div className="oauth-row">Facebook</div>
          </div>

          <p style={{ marginTop: "18px", textAlign: "center", color: "rgba(54,57,79,0.7)" }}>
            Don’t have an account? <Link to="/register" className="auth-link">Sign Up</Link>
          </p>
        </div>

        <div className="auth-card subtle">
          <h2 style={{ marginBottom: 18 }}>Quick access</h2>
          <div className="mini-box">Fast & Easy Checkout</div>
          <div className="mini-box">Secure Payments</div>
          <div className="mini-box">Order Tracking</div>
        </div>
      </div>
    </div>
  );
}
