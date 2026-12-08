import React from "react";
import "../styles/account-pages.css";

export default function SupportPage() {
  const faqs = [
    { q: "How long does shipping take?", a: "Most orders are delivered in 3-5 business days depending on your location." },
    { q: "Can I return an item?", a: "Yes. Unused items can be returned within 30 days in their original condition." },
    { q: "How can I track my order?", a: "Track it from your account dashboard or from the order tracking page." },
    { q: "What payment methods do you accept?", a: "We accept M-Pesa, Visa, Mastercard, PayPal, Apple Pay, and bank transfer." },
  ];

  const shipping = [
    { title: "Shipping Time", text: "Orders are usually packed and shipped within 24 hours and delivered in 3-5 working days." },
    { title: "Returns", text: "Returns are accepted within 30 days for eligible items with proof of purchase." },
    { title: "Refunds", text: "Refunds are processed back to your original payment method within 5-7 business days." },
  ];

  return (
    <div className="support-shell">
      <div className="support-container">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <div className="faq-list">
          {faqs.map((item) => (
            <div key={item.q} className="faq-item">
              <strong>{item.q}</strong>
              <span>{item.a}</span>
            </div>
          ))}
        </div>

        <h2 className="section-title" style={{ marginTop: 30 }}>Shipping &amp; Returns</h2>
        <div className="ship-list">
          {shipping.map((item) => (
            <div key={item.title} className="ship-item">
              <strong>{item.title}</strong>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
