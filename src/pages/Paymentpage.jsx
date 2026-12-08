import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/cartContext";
import "../styles/PaymentPage.css";

const paymentOptions = [
  { id: "mpesa", name: "M-Pesa", description: "Pay easily via M-Pesa", accent: "purple" },
  { id: "visa", name: "VISA", description: "Debit or Credit Card", accent: "neutral" },
  { id: "mastercard", name: "MasterCard", description: "Debit or Credit Card", accent: "neutral" },
  { id: "amex", name: "AMERICAN EXPRESS", description: "Pay with Amex Card", accent: "blue" },
  { id: "paypal", name: "PayPal", description: "Pay with your PayPal", accent: "blue" },
  { id: "airtel", name: "Airtel Money", description: "Pay using Airtel Money", accent: "red" },
  { id: "bank", name: "Bank Transfer", description: "Direct bank transfer", accent: "green" },
  { id: "applepay", name: "Pay", description: "Pay with Apple Pay", accent: "black" },
];

const fallbackCart = [
  { id: 1, name: "Classic Purse Handbag", price: 79.99, quantity: 1, color: "#c7a0c4" },
  { id: 2, name: "Elegant Summer Dress", price: 49.99, quantity: 1, color: "#9dd1ca" },
  { id: 3, name: "Air Jordan 1 Retro High", price: 149.99, quantity: 1, color: "#c7d4e9" },
  { id: 4, name: "Rose Gold Classic Watch", price: 129.99, quantity: 1, color: "#d7d7d7" },
];

export default function PaymentPage() {
  const navigate = useNavigate();
  const { cart } = useCart();
  const items = cart && cart.length > 0 ? cart : fallbackCart;
  const subtotal = items.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1), 0);
  const shipping = 0;
  const discount = 20;
  const total = Math.max(subtotal + shipping - discount, 0);
  const [selectedMethod, setSelectedMethod] = useState("mpesa");

  const handlePayment = (method) => {
    alert(`Processing ${method} payment of Ksh ${total.toFixed(2)}`);
  };

  return (
    <div className="checkout-page">
      <div className="checkout-shell">
        <main className="checkout-main">
          <section className="checkout-panel">
            <div className="checkout-header-row">
              <div className="checkout-title-block">
                <h1>Checkout</h1>
                <p>Complete your purchase</p>
              </div>
            </div>

            <div className="checkout-stepper">
              <div className="step-item completed">
                <span className="step-number">1</span>
                <span>Shipping Information</span>
              </div>
              <div className="step-item active">
                <span className="step-number">2</span>
                <span>Payment Method</span>
              </div>
              <div className="step-item">
                <span className="step-number">3</span>
                <span>Order Review</span>
              </div>
            </div>

            <div className="payment-method-box">
              <div className="payment-method-title">
                <span>Choose a payment method</span>
              </div>

              <div className="payment-grid">
                {paymentOptions.map((method) => (
                  <button
                    key={method.id}
                    type="button"
                    className={`payment-option ${selectedMethod === method.id ? "selected" : ""}`}
                    onClick={() => setSelectedMethod(method.id)}
                  >
                    <div className={`brand-mark brand-${method.accent}`}>
                      {method.name === "M-Pesa" && <span className="mark-icon">M</span>}
                      {method.name === "VISA" && <span className="mark-text">VISA</span>}
                      {method.name === "MasterCard" && <span className="mark-text small">mastercard</span>}
                      {method.name === "AMERICAN EXPRESS" && <span className="mark-text tiny">AMERICAN EXPRESS</span>}
                      {method.name === "PayPal" && <span className="mark-text">PayPal</span>}
                      {method.name === "Airtel Money" && <span className="mark-text">airtel money</span>}
                      {method.name === "Bank Transfer" && <span className="mark-icon">▣</span>}
                      {method.name === "Pay" && <span className="mark-icon"></span>}
                    </div>
                    <div className="option-body">
                      <span className="option-name">{method.name}</span>
                      <small>{method.description}</small>
                    </div>
                    <span className="option-radio" aria-hidden="true" />
                  </button>
                ))}
              </div>

              {selectedMethod === "mpesa" && (
                <div className="mpesa-instructions">
                  <div className="mpesa-phone-illustration">
                    <div className="phone-frame">
                      <div className="phone-screen" />
                    </div>
                  </div>
                  <div className="instruction-copy">
                    <h3>How to pay with M-Pesa</h3>
                    <ol>
                      <li>Click “Place Order” below</li>
                      <li>You will receive an STK push on your phone</li>
                      <li>Enter your M-Pesa PIN to complete the payment</li>
                      <li>You will receive a confirmation once payment is successful</li>
                    </ol>
                  </div>
                </div>
              )}
            </div>

            <div className="checkout-footer-row">
              <button className="back-link" type="button" onClick={() => navigate("/cart")}>
                ← Back to Cart
              </button>
              <button className="pay-button" type="button" onClick={() => handlePayment(selectedMethod)}>
                Pay KES {total.toFixed(2)} <span>→</span>
              </button>
            </div>

            <div className="secure-note">🔒 Your payment is secure and encrypted</div>
          </section>

          <aside className="summary-panel">
            <h2>Order Summary</h2>
            <div className="summary-count">{items.length} items</div>

            <div className="summary-items">
              {items.map((item) => (
                <div className="summary-item" key={item.id}>
                  <div className="item-visual" style={{ background: item.color || "#d9d9d9" }}>
                    <div className="item-shape" />
                  </div>
                  <div className="item-meta">
                    <span className="item-name">{item.name}</span>
                    <span className="item-qty">x{item.quantity}</span>
                  </div>
                  <span className="item-price">Ksh {Number(item.price || 0).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="summary-lines">
              <div className="summary-line">
                <span>Subtotal</span>
                <strong>Ksh {subtotal.toFixed(2)}</strong>
              </div>
              <div className="summary-line">
                <span>Shipping</span>
                <strong>{shipping === 0 ? "Free" : `Ksh ${shipping.toFixed(2)}`}</strong>
              </div>
              <div className="summary-line discount">
                <span>Discount (WELCOME20)</span>
                <strong>-Ksh 20.00</strong>
              </div>
            </div>

            <div className="grand-total">
              <span>Total</span>
              <strong>Ksh {total.toFixed(2)}</strong>
            </div>

            <div className="security-box">
              <span className="checkmark">✓</span>
              <span>We protect your payment information using industry-standard encryption.</span>
            </div>
          </aside>
        </main>

        <div className="benefits-strip">
          <div className="benefit-item">
            <span className="benefit-icon">✓</span>
            <div>
              <strong>Secure Payment</strong>
              <small>100% protected</small>
            </div>
          </div>
          <div className="benefit-item">
            <span className="benefit-icon">⚡</span>
            <div>
              <strong>Fast &amp; Easy Checkout</strong>
              <small>3-step checkout process</small>
            </div>
          </div>
          <div className="benefit-item">
            <span className="benefit-icon">↺</span>
            <div>
              <strong>Money Back Guarantee</strong>
              <small>30-day return policy</small>
            </div>
          </div>
          <div className="benefit-item">
            <span className="benefit-icon">☎</span>
            <div>
              <strong>24/7 Customer Support</strong>
              <small>We’re here to help</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}