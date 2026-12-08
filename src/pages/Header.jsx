import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/cartContext";
import "../styles/Header.css";

export default function Header() {
  const { cart } = useCart();
  const { pathname } = useLocation();
  const navItems = [
    { label: "Home", path: "/" },
    { label: "Shop", path: "/products" },
    { label: "Categories", path: "/categories" },
    { label: "New Arrivals", path: "/products" },
    { label: "Support", path: "/support" },
    { label: "About Us", path: "/about" },
  ];

  return (
    <header className="header">
      <div className="brand-wrap">
        <span className="brand-icon" aria-hidden="true">
          <svg viewBox="0 0 48 48"><path d="M14 17h20l3 22H11l3-22z"/><path d="M18 18c0-5.2 2.9-8 6-8s6 2.8 6 8" fill="none"/><path d="M20 24v9h8" fill="none"/></svg>
        </span>
        <h1 className="logo">LORREENSTORE</h1>
      </div>

      <nav className="nav-links">
        {navItems.map((item) => (
          <Link
            key={item.label}
            to={item.path}
            className={
              (item.path === "/" && pathname === "/") ||
              (item.path === "/products" && pathname.startsWith("/products")) ||
              (item.path === "/categories" && pathname === "/categories")
                ? "active"
                : ""
            }
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="header-actions" aria-label="Quick actions">
        <Link to="/search?q=earphones" className="icon-btn" aria-label="Search">⌕</Link>
        <Link to="/account" className="icon-btn" aria-label="Account">♙</Link>
        <Link to="/admin/products/new" className="icon-btn" aria-label="Create product">＋</Link>
        <button type="button" className="icon-btn" aria-label="Wishlist">♡</button>
        <Link to="/cart" className="icon-btn cart-btn" aria-label="Cart">
          🛒{cart.length > 0 && <span className="cart-badge">{cart.length}</span>}
        </Link>
      </div>
    </header>
  );
}
