import React from "react";
import "../styles/account-pages.css";

export default function MyAccountPage() {
  return (
    <div className="account-wrap">
      <div className="account-grid">
        <aside className="sidebar-box">
          <div className="profile-chip">
            <div className="avatar">KD</div>
            <div className="profile-meta">
              <h3>Kelvin D.</h3>
              <p>Member</p>
            </div>
          </div>

          <div className="nav-menu">
            <button className="active">My Orders</button>
            <button>Personal Details</button>
            <button>Address Book</button>
            <button>Payment Methods</button>
            <button>Saved Items</button>
            <button>Settings</button>
          </div>
        </aside>

        <main className="account-card">
          <div className="account-header">
            <h2>My Account</h2>
            <button type="button" className="ghost-btn">Edit Profile</button>
          </div>

          <div className="content-grid">
            <div className="info-card">
              <h3>Profile</h3>
              <ul className="info-list">
                <li><span>Full Name</span><strong>Kelvin D.</strong></li>
                <li><span>Email</span><strong>kelvin@gmail.com</strong></li>
                <li><span>Phone</span><strong>+254 712 345 678</strong></li>
              </ul>
            </div>

            <div className="info-card">
              <h3>Recent Orders</h3>
              <ul className="info-list">
                <li><span>Order #L284</span><strong>Shipped</strong></li>
                <li><span>Order #L189</span><strong>Delivered</strong></li>
                <li><span>Order #L102</span><strong>Completed</strong></li>
              </ul>
            </div>

            <div className="info-card">
              <h3>Address Book</h3>
              <ul className="info-list">
                <li><span>Home</span><strong>Nairobi, Kenya</strong></li>
                <li><span>Billing</span><strong>Same as home</strong></li>
              </ul>
            </div>

            <div className="info-card">
              <h3>Saved Items</h3>
              <ul className="info-list">
                <li><span>Classic Purse</span><strong>2 items</strong></li>
                <li><span>Leather Shoes</span><strong>1 item</strong></li>
              </ul>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
