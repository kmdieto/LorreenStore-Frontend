import React from "react";
import { Link } from "react-router-dom";
import "../styles/account-pages.css";

export default function NotFoundPage() {
  return (
    <div className="not-found-shell">
      <div className="not-found-card">
        <p className="not-found-number">404</p>
        <h2>Oops! Page not found</h2>
        <p>The page you’re looking for does not exist or has been moved.</p>
        <Link to="/" className="primary-btn" style={{ display: "inline-block", textDecoration: "none" }}>
          Back to Home
        </Link>
      </div>
    </div>
  );
}
