import React from "react";
import "../styles/account-pages.css";

export default function OrderTrackingPage() {
  return (
    <div className="order-tracking-shell">
      <div className="tracking-card">
        <h2 className="section-title">Track Your Order</h2>

        <div className="order-box">
          <div className="order-summary-box">
            <div style={{ color: "#5e5973", fontWeight: 700 }}>Order Number</div>
            <h3 style={{ margin: "8px 0 0" }}>#LS789456123</h3>
            <div className="status-badge">In Transit</div>

            <div style={{ display: "grid", gap: 10, marginTop: 18 }}>
              <div><strong>Delivery Address:</strong> 12 Westland, Nairobi</div>
              <div><strong>Estimated Arrival:</strong> 3-5 business days</div>
              <div><strong>Courier:</strong> Lorreen Express</div>
            </div>
          </div>

          <div className="timeline-box">
            <h3 style={{ marginTop: 0 }}>Progress</h3>
            <div className="timeline">
              <div className="timeline-step active">
                <span className="timeline-dot" />
                <div>
                  <strong>Order Placed</strong>
                  <div>Today</div>
                </div>
              </div>
              <div className="timeline-step active">
                <span className="timeline-dot" />
                <div>
                  <strong>Processing</strong>
                  <div>In progress</div>
                </div>
              </div>
              <div className="timeline-step">
                <span className="timeline-dot" />
                <div>
                  <strong>Shipped</strong>
                  <div>Pending</div>
                </div>
              </div>
              <div className="timeline-step">
                <span className="timeline-dot" />
                <div>
                  <strong>Delivered</strong>
                  <div>Pending</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
