import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/LandingPage.css";

export default function LandingPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  const categoryCards = [
    {
      title: "Bags & Accessories",
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80",
      query: "accessories",
    },
    {
      title: "Women's Fashion",
      image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80",
      query: "fashion",
    },
    {
      title: "Footwear",
      image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80",
      query: "fashion",
    },
    {
      title: "Clothing",
      image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80",
      query: "fashion",
    },
    {
      title: "Electronics",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
      query: "electronics",
    },
    {
      title: "Watches & Jewelry",
      image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=80",
      query: "electronics",
    },
    {
      title: "Lifestyle Essentials",
      image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
      query: "electronics",
    },
  ];

  const features = [
    { icon: "🚚", title: "Free Delivery", note: "On orders over $50" },
    { icon: "🛡", title: "Secure Payment", note: "100% protected" },
    { icon: "↩", title: "Easy Returns", note: "30-day return" },
    { icon: "🎧", title: "24/7 Support", note: "We're here to help" },
  ];

  useEffect(() => {
    if (isHovering) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % categoryCards.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [categoryCards.length, isHovering]);

  return (
    <div className="landing-page">
      <section className="hero-section">
        <div className="curve1" aria-hidden="true"></div>
        <div className="curve2" aria-hidden="true"></div>
        <div className="curve3" aria-hidden="true"></div>

        <div className="hero-left">
          <p className="hero-eyebrow">FIND YOUR STYLE</p>
          <h1>
            Shop. Style.
            <br />
            <span>Shine.</span>
          </h1>
          <p className="hero-copy">
            Trendy picks, exclusive deals and everything you love - all in one place.
          </p>
          <Link to="/products" className="primary-cta">
            SHOP NOW <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="hero-right">
          <div className="shape-ring"></div>
          <img src="/images/lorreen-hero-muse.png" alt="Featured style" className="hero-model" />
          <div className="new-arrivals-badge">
            <span>☆</span>
            <p>
              New Arrivals
              <br />
              Every Week
            </p>
          </div>
        </div>

        <div className="feature-strip">
          {features.map((feature) => (
            <article key={feature.title} className="feature-item">
              <span className="feature-icon" aria-hidden="true">{feature.icon}</span>
              <div>
                <h3>{feature.title}</h3>
                <p>{feature.note}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="wave-divider" aria-hidden="true">
        <svg viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path
            fill="#EDF7F6"
            d="M0,198 C260,302 470,298 720,208 C980,112 1190,116 1440,216 L1440,320 L0,320 Z"
          />
        </svg>
      </div>

      <section className="category-section">
        <div className="section-head">
          <div>
            <p className="section-eyebrow">SHOP BY CATEGORY</p>
            <h2>Explore Our Top Picks</h2>
          </div>
          <Link to="/products" className="view-all-btn">
            VIEW ALL <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div
          className="category-carousel-shell"
          aria-label="Featured categories carousel"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <div
            className="category-carousel-track"
            style={{ "--active-index": activeIndex }}
          >
            {[...categoryCards, ...categoryCards.slice(0, 2)].map((category, index) => {
              const originalIndex = index % categoryCards.length;
              const isActive = originalIndex === activeIndex;

              return (
                <Link
                  key={`${category.title}-${index}`}
                  to={`/products?category=${category.query}`}
                  className={`category-card ${isActive ? "active" : ""}`}
                  aria-label={`View ${category.title}`}
                >
                  <img src={category.image} alt={category.title} />
                  <div className="category-overlay">
                    <h3>{category.title}</h3>
                    <span>Explore Now →</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="category-dots" aria-label="Category carousel navigation">
          {categoryCards.map((category, index) => (
            <button
              key={`${category.title}-dot`}
              type="button"
              className={index === activeIndex ? "dot active" : "dot"}
              aria-label={`Show ${category.title}`}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </section>

      <div className="wave-divider wave-divider-offer" aria-hidden="true">
        <svg viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path
            fill="#D8BFD2"
            d="M0,128 C320,24 720,260 1440,128 L1440,320 L0,320 Z"
          />
        </svg>
      </div>

      <section className="offer-strip">
        <div className="offer-copy">
          <h3>Special Offer!</h3>
          <p>Get 20% off on your first order</p>
          <small>Use code: LORREEN20</small>
        </div>
        <Link to="/products" className="offer-cta">
          SHOP NOW <span aria-hidden="true">→</span>
        </Link>
      </section>
    </div>
  );
}
